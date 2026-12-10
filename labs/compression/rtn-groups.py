#!/usr/bin/env python3
"""Lab: round-to-nearest (RTN) quantization, group size, outliers and true bits per weight.

Tier: laptop CPU. Runtime: a few seconds. Downloads nothing.

Needs numpy:   python3 -m venv .venv && .venv/bin/pip install numpy
Run from the repository root:   .venv/bin/python labs/compression/rtn-groups.py

What it does
  1. Builds a fake weight matrix (Gaussian, fixed seed) and quantizes it with RTN at several
     bit widths and group sizes, symmetric (scale only) and asymmetric (scale + zero point).
  2. Reports the reconstruction error as a signal-to-noise ratio, and the TRUE bits per weight
     once the per-group constants (one fp16 scale, plus one fp16 zero point if asymmetric)
     are counted.
  3. Repeats with a handful of outlier weights to show why groups exist.
"""
import numpy as np

rng = np.random.default_rng(0)
ROWS, COLS = 256, 4096


def quant_sym(w, bits, group):
    """Symmetric RTN: w ~ scale * q, q an integer in [-2^(b-1), 2^(b-1)-1], one scale per group."""
    rows, cols = w.shape
    g = cols if group == 0 else group
    wg = w.reshape(rows, cols // g, g)
    qmax = 2 ** (bits - 1) - 1
    scale = np.abs(wg).max(axis=2, keepdims=True) / qmax
    scale = np.where(scale == 0, 1.0, scale)
    q = np.clip(np.round(wg / scale), -qmax - 1, qmax)
    return (q * scale).reshape(rows, cols)


def quant_asym(w, bits, group):
    """Asymmetric RTN: w ~ scale * (q - zero), q in [0, 2^b - 1], scale and zero from the group's min and max."""
    rows, cols = w.shape
    g = cols if group == 0 else group
    wg = w.reshape(rows, cols // g, g)
    lo = wg.min(axis=2, keepdims=True)
    hi = wg.max(axis=2, keepdims=True)
    levels = 2 ** bits - 1
    scale = (hi - lo) / levels
    scale = np.where(scale == 0, 1.0, scale)
    zero = np.round(-lo / scale)
    q = np.clip(np.round(wg / scale) + zero, 0, levels)
    return (scale * (q - zero)).reshape(rows, cols)


def snr_db(w, wq):
    return 10 * np.log10(np.sum(w ** 2) / np.sum((w - wq) ** 2))


def true_bpw(bits, group, cols, asym):
    """Bits per weight including the per-group constants (fp16 scale, and fp16 zero point if asymmetric)."""
    g = cols if group == 0 else group
    return bits + (16 * (2 if asym else 1)) / g


def sweep(w, title):
    print(f"\n{title}")
    print(f"{'bits':>4} {'group':>7} | {'sym SNR dB':>10} {'sym bpw':>8} | {'asym SNR dB':>11} {'asym bpw':>9}")
    for bits in (8, 4, 3, 2):
        for group in (0, 128, 32):
            s = quant_sym(w, bits, group)
            a = quant_asym(w, bits, group)
            gl = "row" if group == 0 else str(group)
            print(f"{bits:>4} {gl:>7} | {snr_db(w, s):>10.2f} {true_bpw(bits, group, COLS, False):>8.3f} | "
                  f"{snr_db(w, a):>11.2f} {true_bpw(bits, group, COLS, True):>9.3f}")


w = rng.standard_normal((ROWS, COLS)).astype(np.float64)
sweep(w, "A. Gaussian weights, no outliers")

w_out = w.copy()
idx = rng.choice(w_out.size, size=ROWS, replace=False)          # one outlier per row on average
w_out.flat[idx] = rng.choice([-1.0, 1.0], size=ROWS) * 30.0     # 30 standard deviations
sweep(w_out, "B. The same weights with 256 outliers of magnitude 30 (0.024% of all weights)")

# Sanity check of the dequantization formula quoted from the RCO README:
#   W_q = scales[:, group_idx] * (qweight - zeros[:, group_idx]),  group_idx[c] = c // group_size
g = 128
a = quant_asym(w[:4], 4, g)
print("\nSanity: each group of 128 weights holds at most 16 distinct values at 4 bits:",
      max(len(np.unique(a[0, i * g:(i + 1) * g])) for i in range(COLS // g)))
