#!/usr/bin/env python3
"""Lab: a toy GSQ. Learn which grid point each weight goes to, by gradient descent on the layer's output error.

Tier: laptop CPU. Runtime: a few seconds. Downloads nothing.

Needs numpy:   python3 -m venv .venv && .venv/bin/pip install numpy
Run from the repository root:   .venv/bin/python labs/compression/toy-gsq.py

One linear layer y = W x, W of shape (32, 64), quantized to 2 bits per weight on the grid
G2 = {-2, -1, 0, 1} times a scale, one scale per group of 32 weights in a row (symmetric, no zero
point: the quantizer shape of the GSQ paper, arXiv 2604.18556, Section 3.2 and 4.1, at toy size).

Written from the paper's description, not from its code:
  * every weight gets 4 trainable logits, one per grid point (Section 3.2, "The 2-bit case");
  * forward pass: p = softmax((kappa * logits + Gumbel noise) / tau), soft weight = scale * sum_k p_k G_k
    (Section 3, the relaxation that Algorithm 1 uses);
  * loss: the output reconstruction error ||(W_soft - W) X||^2 on calibration inputs X (Eq. 1);
  * logits start from a Gaussian-like prior centred on an initial assignment (Appendix A):
    logit_k = -alpha * (G_k - initial code)^2 / 2;
  * tau is annealed linearly from 2 to 0.05 (the schedule in the paper's Table 8) and kappa rises;
  * at the end the noise is removed and each weight takes the grid point with the largest logit.
What is NOT the paper: the sizes, the optimizer (plain Adam here; the paper uses Lion), the values of
alpha, kappa and the learning rates (chosen by me for this toy), one layer instead of whole blocks, and
the gradients, which are written out by hand below instead of using autograd.
"""
import numpy as np

D_OUT, D_IN, GROUP = 32, 64, 32
GRID = np.array([-2.0, -1.0, 0.0, 1.0])
STEPS = 800
rng = np.random.default_rng(5)


def make_inputs(n, seed):
    """Correlated inputs with a few loud channels: x = z A + noise."""
    r = np.random.default_rng(seed)
    x = r.standard_normal((n, 12)) @ A + 0.3 * r.standard_normal((n, D_IN))
    x[:, LOUD] *= 6.0
    return x.T                                      # (d_in, n)


A = np.random.default_rng(11).standard_normal((12, D_IN)) / 3.0
LOUD = rng.choice(D_IN, size=3, replace=False)
W = rng.standard_normal((D_OUT, D_IN)) * 0.5
X_cal, X_test = make_inputs(2048, 21), make_inputs(2048, 22)
H = X_cal @ X_cal.T                                 # (d_in, d_in): everything the loss needs from the data
Z = np.sum((W @ X_cal) ** 2)


def out_err(wq, X):
    return float(np.sum(((wq - W) @ X) ** 2) / np.sum((W @ X) ** 2))


def expand(s):
    """(d_out, n_groups) scales -> (d_out, d_in)."""
    return np.repeat(s, GROUP, axis=1)


def best_scales(w):
    """Per group, the scale that minimises the squared weight error of round-to-nearest (grid search)."""
    wg = w.reshape(D_OUT, D_IN // GROUP, GROUP)
    top = np.abs(wg).max(axis=2)
    best_s, best_e = top / 2, np.full(top.shape, np.inf)
    for frac in np.linspace(0.2, 1.0, 41):
        s = top * frac / 2                          # the grid reaches from -2s to +1s
        q = np.clip(np.round(wg / s[..., None]), -2, 1)
        e = ((q * s[..., None] - wg) ** 2).sum(axis=2)
        better = e < best_e
        best_s, best_e = np.where(better, s, best_s), np.where(better, e, best_e)
    return best_s


def rtn_codes(w, s):
    return np.clip(np.round(w / expand(s)), -2, 1)


def gptq_codes(w, s, damp=0.01):
    """GPTQ (Frantar et al., arXiv 2210.17323, Algorithm 1 without lazy batching) on the fixed grid s * G2."""
    w = w.copy()
    Hd = 2 * H + damp * np.mean(np.diag(2 * H)) * np.eye(D_IN)
    U = np.linalg.cholesky(np.linalg.inv(Hd)).T
    S, Q = expand(s), np.zeros_like(w)
    for j in range(D_IN):
        Q[:, j] = np.clip(np.round(w[:, j] / S[:, j]), -2, 1)
        err = (w[:, j] - Q[:, j] * S[:, j]) / U[j, j]
        w[:, j:] -= np.outer(err, U[j, j:])
    return Q


def gsq(codes0, s0, seed, alpha=2.0, lr_logit=0.05, lr_scale=0.002, log=False):
    """Learn logits (d_out, d_in, 4) and group scales. Returns final hard codes and scales."""
    r = np.random.default_rng(seed)
    logits = -alpha * (GRID[None, None, :] - codes0[:, :, None]) ** 2 / 2
    logits -= logits.mean(axis=2, keepdims=True)
    logits += 0.01 * r.standard_normal(logits.shape)
    s = s0.copy()
    m1, v1 = np.zeros_like(logits), np.zeros_like(logits)
    m2, v2 = np.zeros_like(s), np.zeros_like(s)
    for t in range(1, STEPS + 1):
        f = (t - 1) / (STEPS - 1)
        tau = 2.0 + (0.05 - 2.0) * f                # linear 2 -> 0.05
        kappa = 1.0 + 4.0 * f                       # linear 1 -> 5 (toy values)
        g = -np.log(-np.log(r.uniform(1e-12, 1.0, logits.shape)))       # Gumbel(0, 1) noise
        a = (kappa * logits + g) / tau
        a -= a.max(axis=2, keepdims=True)
        p = np.exp(a)
        p /= p.sum(axis=2, keepdims=True)
        m = p @ GRID                                # soft code, a mix of grid points
        S = expand(s)
        Gw = 2 * ((S * m - W) @ H) / Z              # dL/dW_soft
        g_logit = (Gw * S)[:, :, None] * (kappa / tau) * p * (GRID[None, None, :] - m[:, :, None])
        g_scale = (Gw * m).reshape(D_OUT, D_IN // GROUP, GROUP).sum(axis=2)
        for x, gr, m_, v_, lr in ((logits, g_logit, m1, v1, lr_logit), (s, g_scale, m2, v2, lr_scale)):
            m_ *= 0.9
            m_ += 0.1 * gr
            v_ *= 0.999
            v_ += 0.001 * gr * gr
            x -= lr * (m_ / (1 - 0.9 ** t)) / (np.sqrt(v_ / (1 - 0.999 ** t)) + 1e-12)
        if log and (t in (1, 100, 200, 400, 600, 700) or t == STEPS):
            hard = GRID[np.argmax(logits, axis=2)]
            print('    step %3d  tau %.2f  kappa %.1f | soft loss %.4f | hard loss %.4f | most likely code has p > 0.9 for %5.1f%% of weights'
                  % (t, tau, kappa, float(np.sum(((S * m - W) @ X_cal) ** 2) / Z), out_err(expand(s) * hard, X_cal),
                     100 * np.mean(np.exp(kappa * logits - np.log(np.exp(kappa * logits).sum(axis=2, keepdims=True))).max(axis=2) > 0.9)))
    return GRID[np.argmax(logits, axis=2)], s


def row(name, codes, s, base=None):
    wq = expand(s) * codes
    moved = '' if base is None else '   %4.1f%% of codes differ from its starting point' % (100 * np.mean(codes != base))
    print('%-34s weight err %.4f | output err: calibration %.4f  held-out %.4f%s'
          % (name, float(np.sum((wq - W) ** 2) / np.sum(W ** 2)), out_err(wq, X_cal), out_err(wq, X_test), moved))


print('layer %dx%d, 2 bits per weight on the grid s*{-2,-1,0,1}, one scale per %d weights; %d logits, %d scales to learn'
      % (D_OUT, D_IN, GROUP, D_OUT * D_IN * 4, D_OUT * D_IN // GROUP))
s_max = np.abs(W.reshape(D_OUT, D_IN // GROUP, GROUP)).max(axis=2) / 2
s_fit = best_scales(W)
rtn_max = rtn_codes(W, s_max)
rtn = rtn_codes(W, s_fit)
gp = gptq_codes(W, s_fit)
print('\nBaselines (no learning)')
row('RTN, scale = max|w| / 2', rtn_max, s_max)
row('RTN, best scale per group', rtn, s_fit)
row('GPTQ, same scales', gp, s_fit)

print('\nGSQ-style refinement, started from RTN:')
c1, s1 = gsq(rtn, s_fit, seed=1, log=True)
c2, s2 = gsq(gp, s_fit, seed=1)
rand = np.random.default_rng(9).integers(-2, 2, size=W.shape).astype(float)
c3, s3 = gsq(rand, s_fit, seed=1)
print('\nAfter %d steps (noise removed, each weight takes its largest logit)' % STEPS)
row('GSQ-style from RTN', c1, s1, rtn)
row('GSQ-style from GPTQ', c2, s2, gp)
row('GSQ-style from random codes', c3, s3, rand)
jump = np.abs(c1 - rtn)
print('\nHow far did codes move from RTN? stayed %.1f%%, moved 1 grid step %.1f%%, 2 steps %.1f%%, 3 steps %.1f%%'
      % tuple(100 * np.mean(jump == k) for k in (0, 1, 2, 3)))
print('The learned weights are still 2-bit codes times one scale per group: the storage format did not change.')
