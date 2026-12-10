#!/usr/bin/env python3
"""Lab: at 2 bits per weight, what do a bent grid and a codebook buy over a uniform grid?

Tier: laptop CPU. Runtime: about a minute and a half. Downloads nothing.

Needs numpy:   python3 -m venv .venv && .venv/bin/pip install numpy
Run from the repository root:   .venv/bin/python labs/compression/codebook-vs-grid.py

All quantizers below spend exactly 2 bits per weight on the codes. They differ in WHAT a code names:
  uniform scalar      a code names one of 4 evenly spaced values           (2 bits -> 1 weight)
  non-uniform scalar  a code names one of 4 values placed by Lloyd's algorithm (2 bits -> 1 weight)
  codebook, dim 2     a code names one of 16 points in the plane           (4 bits -> 2 weights)
  codebook, dim 4     a code names one of 256 points in 4-D space          (8 bits -> 4 weights)
  codebook, dim 6     a code names one of 4096 points in 6-D space         (12 bits -> 6 weights)
The codebooks are fitted with k-means (Lloyd's algorithm in several dimensions) on a training sample and
scored on a fresh sample. Scores are error power (mean squared error; the weights have variance 1) and SNR.

The last column is the floor for ANY quantizer of independent Gaussian values at 2 bits: error power
2^(-2*2) = 0.0625 (the Gaussian rate-distortion bound, textbook information theory, not derived here).
This is a toy on synthetic weights. llama.cpp's IQ types do not fit a codebook with k-means: they use a
fixed codebook of lattice points (chapter text, with sources).
"""
import numpy as np

BITS = 2


def kmeans(train, k, iters, seed):
    r = np.random.default_rng(seed)
    cb = train[r.choice(len(train), size=k, replace=False)].copy()
    for _ in range(iters):
        idx = assign(train, cb)
        for d in range(train.shape[1]):
            sums = np.bincount(idx, weights=train[:, d], minlength=k)
            cnt = np.bincount(idx, minlength=k)
            cb[:, d] = np.where(cnt > 0, sums / np.maximum(cnt, 1), cb[:, d])
    return cb


def assign(x, cb):
    """Index of the nearest codebook entry for every row of x (chunked to keep memory small)."""
    out = np.empty(len(x), dtype=np.int64)
    c2 = (cb ** 2).sum(axis=1)
    for i in range(0, len(x), 8192):
        blk = x[i:i + 8192]
        out[i:i + 8192] = (c2[None, :] - 2 * blk @ cb.T).argmin(axis=1)
    return out


def mse(x, cb):
    return float(np.mean((cb[assign(x, cb)] - x) ** 2))


def uniform_best(train, test):
    """4 evenly spaced levels centred on zero, spacing chosen to minimise the error on the training sample."""
    best = (np.inf, None)
    for s in np.arange(0.2, 3.0, 0.01):
        cb = (s * np.array([-1.5, -0.5, 0.5, 1.5]))[:, None]
        e = mse(train[:100000], cb)
        if e < best[0]:
            best = (e, cb)
    return mse(test, best[1]), best[1][:, 0]


def run(name, draw):
    train, test = draw(600_000, 1).astype(np.float32), draw(300_000, 2).astype(np.float32)
    print('\n%s' % name)
    print('  %-22s %12s %8s   %s' % ('quantizer', 'error power', 'SNR dB', 'note'))
    e_u, levels = uniform_best(train[:, None], test[:, None])
    print('  %-22s %12.4f %8.2f   levels %s' % ('uniform scalar', e_u, -10 * np.log10(e_u), [round(float(v), 2) for v in levels]))
    cb = kmeans(train[:200000, None], 4, 60, 0)
    e = mse(test[:, None], cb)
    print('  %-22s %12.4f %8.2f   levels %s' % ('non-uniform scalar', e, -10 * np.log10(e), [round(float(v), 2) for v in np.sort(cb[:, 0])]))
    for dim, iters in ((2, 30), (4, 20), (6, 12)):
        k = 2 ** (BITS * dim)
        tr = train[:len(train) // dim * dim].reshape(-1, dim)[:100000]
        te = test[:len(test) // dim * dim].reshape(-1, dim)
        cb = kmeans(tr, k, iters, 0)
        e = mse(te, cb)
        print('  %-22s %12.4f %8.2f   %d entries x %d numbers = table of %d values; %.1f%% less error than uniform'
              % ('codebook, dim %d' % dim, e, -10 * np.log10(e), k, dim, k * dim, 100 * (1 - e / e_u)))
    return e_u


def gauss(n, seed):
    return np.random.default_rng(seed).standard_normal(n)


def heavy(n, seed):
    """Heavier tails than a Gaussian: Student-t with 4 degrees of freedom, rescaled to variance 1."""
    r = np.random.default_rng(seed)
    return r.standard_t(4, n) / np.sqrt(2.0)


run('A. Gaussian weights (variance 1)', gauss)
print('  floor for any 2-bit quantizer of independent Gaussian values: 0.0625 (12.04 dB)')
run('B. Heavy-tailed weights (Student-t, 4 degrees of freedom, variance 1)', heavy)
print('\nCodebook size at 2 bits per weight: dim 2 -> 16 entries, dim 4 -> 256, dim 6 -> 4,096, dim 8 -> 65,536.')
print('A fitted table for 16 weights at a time would need 4,294,967,296 entries: the table grows as 2^(bits x dim).')
