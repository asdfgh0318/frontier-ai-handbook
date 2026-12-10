#!/usr/bin/env python3
"""Lab: three ways to measure what quantization did to a language model: perplexity, KL divergence, top-1 agreement.

Tier: laptop CPU. Runtime: about 10 seconds. Downloads nothing.

Needs numpy:   python3 -m venv .venv && .venv/bin/pip install numpy
Run from the repository root:   .venv/bin/python labs/compression/kl-and-perplexity.py

The "language" is synthetic: a random Markov chain over 256 tokens whose next-token probabilities follow a
Zipf-like law. The "model" is a real, small next-token predictor: an embedding matrix E (256 x 24) and an
output matrix U (24 x 256), logits = E[token] @ U, fitted here by gradient descent on cross-entropy. It is
then quantized with round-to-nearest (one scale per row of E and per column group of 32 in U) at several
bit widths, and each quantized copy is scored on held-out text three ways:

  perplexity        exp(mean of -log p(true next token)); needs the text, not the original model
  mean KL           mean over positions of KL(original || quantized), in nats; 0 only if nothing changed
  top-1 agreement   how often both models rank the same token first ("Same top p" in llama.cpp's report)

Everything printed is computed by this script. It is a toy: the numbers say nothing about any real model;
the ORDER in which the three metrics notice the damage is the point.
"""
import numpy as np

V, D, GROUP = 256, 24, 32
rng = np.random.default_rng(4)


def make_chain():
    """Each token has its own ranking of successors; probabilities fall off as 1/rank^1.3."""
    base = 1.0 / np.arange(1, V + 1) ** 1.3
    P = np.empty((V, V))
    for t in range(V):
        P[t, rng.permutation(V)] = base
    return P / P.sum(axis=1, keepdims=True)


def sample(P, n, seed):
    r = np.random.default_rng(seed)
    cdf = np.cumsum(P, axis=1)
    out = np.empty(n, dtype=np.int64)
    t = 0
    u = r.random(n)
    for i in range(n):
        t = int(np.searchsorted(cdf[t], u[i]))
        t = min(t, V - 1)
        out[i] = t
    return out


def log_softmax(z):
    z = z - z.max(axis=1, keepdims=True)
    return z - np.log(np.exp(z).sum(axis=1, keepdims=True))


def fit(train, steps=400, lr=0.05):
    """Full-batch Adam on cross-entropy, using bigram counts (so each step is one small matrix product)."""
    C = np.zeros((V, V))
    np.add.at(C, (train[:-1], train[1:]), 1.0)
    n = C.sum()
    E = 0.1 * rng.standard_normal((V, D))
    U = 0.1 * rng.standard_normal((D, V))
    mE, vE, mU, vU = np.zeros_like(E), np.zeros_like(E), np.zeros_like(U), np.zeros_like(U)
    for t in range(1, steps + 1):
        G = (np.exp(log_softmax(E @ U)) * C.sum(axis=1, keepdims=True) - C) / n      # dLoss/dlogits
        gE, gU = G @ U.T, E.T @ G
        for x, g, m, v in ((E, gE, mE, vE), (U, gU, mU, vU)):
            m *= 0.9
            m += 0.1 * g
            v *= 0.999
            v += 0.001 * g * g
            x -= lr * (m / (1 - 0.9 ** t)) / (np.sqrt(v / (1 - 0.999 ** t)) + 1e-9)
    return E, U


def rtn(w, bits, group):
    rows, cols = w.shape
    wg = w.reshape(rows, cols // group, group)
    half = 2 ** (bits - 1)
    s = np.abs(wg).max(axis=2, keepdims=True) / (half - 1)
    return (np.clip(np.round(wg / s), -half, half - 1) * s).reshape(rows, cols)


def score(E, U, text, ref_logp=None):
    logp = log_softmax(E @ U)                         # (V, V): one row per previous token
    prev, nxt = text[:-1], text[1:]
    ppl = float(np.exp(-logp[prev, nxt].mean()))
    if ref_logp is None:
        return ppl, logp
    kl_rows = (np.exp(ref_logp) * (ref_logp - logp)).sum(axis=1)        # KL(original || quantized) per context
    kl = float(kl_rows[prev].mean())
    same = float((ref_logp.argmax(axis=1) == logp.argmax(axis=1))[prev].mean())
    dp = np.exp(logp[prev, nxt]) - np.exp(ref_logp[prev, nxt])           # change in the true token's probability
    return ppl, kl, same, np.percentile(dp, [1, 50, 99])


P = make_chain()
train, test = sample(P, 300_000, 1), sample(P, 100_000, 2)
ideal = float(np.exp(-np.log(P[test[:-1], test[1:]]).mean()))
E, U = fit(train)
ppl0, ref = score(E, U, test)
print('synthetic language: %d tokens; the source itself has perplexity %.3f on the held-out text' % (V, ideal))
print('model: logits = E[token] @ U with E %dx%d and U %dx%d (%s weights); held-out perplexity %.3f'
      % (V, D, D, V, format(E.size + U.size, ','), ppl0))
print('\n%5s %8s | %10s %9s | %10s | %12s | %s' % ('bits', 'bpw', 'perplexity', 'change', 'mean KL', 'top-1 agree', 'change in p(true token): 1% / median / 99%'))
for bits in (8, 7, 6, 5, 4, 3, 2):
    Eq, Uq = rtn(E, bits, D), rtn(U, bits, GROUP)
    ppl, kl, same, pct = score(Eq, Uq, test, ref)
    bpw = (bits * (E.size + U.size) + 16 * (V + D * V // GROUP)) / (E.size + U.size)
    print('%5d %8.3f | %10.3f %+8.2f%% | %10.5f | %11.2f%% | %+.4f / %+.4f / %+.4f'
          % (bits, bpw, ppl, 100 * (ppl / ppl0 - 1), kl, 100 * same, pct[0], pct[1], pct[2]))

print('\nSeed check: perplexity on five different held-out texts of 5,000 tokens, original vs 6-bit')
E6, U6 = rtn(E, 6, D), rtn(U, 6, GROUP)
for seed in range(10, 15):
    t = sample(P, 5_000, seed)
    a, _ = score(E, U, t)
    b, kl, same, _ = score(E6, U6, t, ref)
    print('  text %d: original %.3f   6-bit %.3f   difference %+.3f   mean KL %.5f' % (seed, a, b, b - a, kl))
print('The texts differ from each other by far more than the 6-bit model differs from the original on any one of them.')
