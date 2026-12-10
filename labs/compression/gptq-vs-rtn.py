#!/usr/bin/env python3
"""Lab: why calibration data helps. RTN vs GPTQ vs an AWQ-style channel scaling on one synthetic layer.

Tier: laptop CPU. Runtime: about a minute. Downloads nothing.

Needs numpy:   python3 -m venv .venv && .venv/bin/pip install numpy
Run from the repository root:   .venv/bin/python labs/compression/gptq-vs-rtn.py

The layer is y = W x with W of shape (64, 128) and inputs x that are correlated and have a few
loud channels. All three methods quantize W to 3 bits with groups of 32 input channels (symmetric
grid, one scale per group) and are judged by the OUTPUT error ||(W - Wq) X||^2 / ||W X||^2 on
held-out inputs, not by the weight error.

  RTN   round each weight to the nearest grid point.
  GPTQ  Algorithm 1 of Frantar et al. (arXiv 2210.17323), written out below: quantize one input
        column at a time and push the rounding error onto the columns not yet quantized, using
        the inverse Hessian H^-1 = (2 X X^T + lambda I)^-1 and its Cholesky factor. This version
        has no lazy block updates (a speed trick that does not change the result).
  AWQ   an AWQ-style scaling: multiply input channel c of W by s_c = mean|x_c|^alpha, quantize,
        divide back. Salient (loud) channels get a finer effective grid. alpha is searched on the
        calibration data. This is the idea of the AWQ paper, not its implementation.
Everything here is written from the papers' descriptions; see chapter 5 for what is and is not claimed.
"""
import numpy as np

BITS, GROUP = 3, 32
D_OUT, D_IN = 64, 128
rng = np.random.default_rng(1)


def make_inputs(n, loud, seed):
    """Correlated inputs: x = A z + noise, then a few channels multiplied by 'loud'."""
    r = np.random.default_rng(seed)
    z = r.standard_normal((n, 16))
    x = z @ A + 0.3 * r.standard_normal((n, D_IN))
    x[:, LOUD_CHANNELS] *= loud
    return x.T  # (d_in, n), the X of the paper


A = np.random.default_rng(7).standard_normal((16, D_IN)) / 4.0
LOUD_CHANNELS = rng.choice(D_IN, size=3, replace=False)
W = rng.standard_normal((D_OUT, D_IN)) * 0.5


def grid_scale(cols):
    """Symmetric grid: scale per row for this group of columns. q in [-2^(b-1), 2^(b-1)-1]."""
    qmax = 2 ** (BITS - 1) - 1
    s = np.abs(cols).max(axis=1, keepdims=True) / qmax
    return np.where(s == 0, 1.0, s)


def quant(col, s):
    qmax = 2 ** (BITS - 1) - 1
    return np.clip(np.round(col / s), -qmax - 1, qmax) * s


def rtn(w):
    out = np.empty_like(w)
    for g in range(0, D_IN, GROUP):
        blk = w[:, g:g + GROUP]
        s = grid_scale(blk)
        out[:, g:g + GROUP] = quant(blk, s)
    return out


def gptq(w, X, damp=0.01):
    """Algorithm 1 (without lazy batching). X is (d_in, n). 'damp' is my choice of the dampening lambda:
    1% of the mean diagonal of H, as a fraction; the paper only says 'mild dampening'."""
    w = w.copy()
    H = 2 * X @ X.T
    H += damp * np.mean(np.diag(H)) * np.eye(D_IN)
    Hinv = np.linalg.inv(H)
    U = np.linalg.cholesky(Hinv).T          # upper triangular: Hinv = U^T U
    Q = np.zeros_like(w)
    s = None
    for j in range(D_IN):
        if j % GROUP == 0:
            s = grid_scale(w[:, j:j + GROUP])   # group scale from the weights as updated so far
        Q[:, j] = quant(w[:, j], s[:, 0])
        err = (w[:, j] - Q[:, j]) / U[j, j]
        w[:, j:] -= np.outer(err, U[j, j:])    # update this column's group and everything to the right
    return Q


def awq_like(w, X, alphas=np.linspace(0, 1, 21)):
    act = np.abs(X).mean(axis=1)                      # mean |x_c| per input channel
    best, best_err = None, np.inf
    for a in alphas:
        s = act ** a
        s = s / np.sqrt(s.max() * s.min())            # keep the scales centred
        wq = rtn(w * s) / s
        e = out_err(w, wq, X)
        if e < best_err:
            best, best_err, best_a = wq, e, a
    return best, best_a


def out_err(w, wq, X):
    d = (w - wq) @ X
    return float(np.sum(d ** 2) / np.sum((w @ X) ** 2))


def report(name, wq, Xs):
    cells = "  ".join(f"{out_err(W, wq, X):9.4f}" for X in Xs.values())
    print(f"{name:<24} weight err {np.sum((W - wq) ** 2) / np.sum(W ** 2):7.4f}   output err: {cells}")


X_cal = make_inputs(2048, loud=8.0, seed=10)       # what the quantizer sees
Xs = {"same": make_inputs(2048, loud=8.0, seed=11),                    # fresh samples, same kind
      "shifted": make_inputs(2048, loud=1.0, seed=12)}                 # loud channels are quiet now
print(f"layer {D_OUT}x{D_IN}, {BITS}-bit, groups of {GROUP}; loud input channels: {sorted(LOUD_CHANNELS.tolist())}")
print(f"{'':<24} {'':<24}  held-out inputs:  " + "  ".join(f"{k:>9}" for k in Xs))
report("RTN", rtn(W), Xs)
awq, a = awq_like(W, X_cal)
report(f"AWQ-style (alpha={a:.2f})", awq, Xs)
report("GPTQ, calibrated here", gptq(W, X_cal), Xs)
# Calibration mismatch: GPTQ calibrated on the quiet distribution, evaluated on the loud one.
X_quiet = make_inputs(2048, loud=1.0, seed=13)
report("GPTQ, calibrated quiet", gptq(W, X_quiet), Xs)
