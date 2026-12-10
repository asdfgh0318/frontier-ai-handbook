#!/usr/bin/env python3
"""Lab: round-to-nearest on a uniform grid. Codes, scale, error, and where to put the ends of the grid.

Tier: laptop CPU. Runtime: about 5 seconds. Downloads nothing.

Needs numpy:   python3 -m venv .venv && .venv/bin/pip install numpy
Run from the repository root:   .venv/bin/python labs/compression/grid-and-clip.py

Part 1 quantizes eight weights by hand to 3 bits and prints every intermediate number.
Part 2 measures the rounding error of a million Gaussian weights at 2 to 8 bits and compares it with the
        rule "error power = step^2 / 12" (the variance of a number spread evenly over one step).
Part 3 moves the ends of the grid inwards (clipping) and finds the range with the smallest total error.
Part 4 compares, at 2 bits, a grid that contains zero {-2,-1,0,1} with one that straddles it {-1.5,-0.5,0.5,1.5}.
Everything is computed here; nothing is taken from a paper.
"""
import numpy as np

rng = np.random.default_rng(0)


def quant(w, scale, lo, hi):
    """Symmetric uniform quantizer: code = clamp(round(w / scale), lo, hi), value = scale * code."""
    return np.clip(np.round(w / scale), lo, hi)


print('Part 1. Eight weights to 3 bits by hand (codes are integers from -4 to 3)')
w = np.array([0.31, -0.07, 0.52, -0.90, 0.11, 0.68, -0.44, 0.02])
scale = np.abs(w).max() / 4          # the largest magnitude lands on the end of the grid
q = quant(w, scale, -4, 3)
back = scale * q
print('  scale = max|w| / 4 = %.3f' % scale)
print('  weight  ' + ' '.join('%7.3f' % v for v in w))
print('  w/scale ' + ' '.join('%7.3f' % v for v in w / scale))
print('  code    ' + ' '.join('%7d' % v for v in q))
print('  rebuilt ' + ' '.join('%7.3f' % v for v in back))
print('  error   ' + ' '.join('%7.3f' % v for v in back - w))
print('  largest |error| = %.4f; half a step = %.4f; stored: 8 x 3 bits + one 16-bit scale = %d bits instead of %d'
      % (np.abs(back - w).max(), scale / 2, 8 * 3 + 16, 8 * 16))

print('\nPart 2. A million Gaussian weights (standard deviation 1), grid stretched to the largest weight')
x = rng.standard_normal(1_000_000)
top = np.abs(x).max()
print('  largest |weight| = %.2f' % top)
print('  %4s %9s %12s %12s %9s' % ('bits', 'step', 'error power', 'step^2/12', 'SNR dB'))
for bits in (8, 7, 6, 5, 4, 3, 2):
    half = 2 ** (bits - 1)
    s = top / half
    e = np.mean((s * quant(x, s, -half, half - 1) - x) ** 2)
    print('  %4d %9.5f %12.6f %12.6f %9.2f' % (bits, s, e, s * s / 12, 10 * np.log10(1.0 / e)))
print('  each bit removed doubles the step, so the error power grows 4x: about 6 dB per bit')

print('\nPart 3. Clipping: end the grid at c standard deviations instead of at the largest weight')
print('  %4s | %12s | %8s %12s %10s' % ('bits', 'err, no clip', 'best c', 'err, best c', 'x smaller'))
best_c = {}
for bits in (8, 6, 4, 3, 2):
    half = 2 ** (bits - 1)
    s0 = top / half
    e0 = np.mean((s0 * quant(x, s0, -half, half - 1) - x) ** 2)
    best = (np.inf, None)
    for c in np.arange(0.8, 5.01, 0.05):
        s = c / half
        e = np.mean((s * quant(x, s, -half, half - 1) - x) ** 2)
        if e < best[0]:
            best = (e, c)
    best_c[bits] = best[1]
    print('  %4d | %12.6f | %8.2f %12.6f %10.2f' % (bits, e0, best[1], best[0], e0 / best[0]))
s2 = best_c[2] / 2
r2 = np.round(x / s2)
print('  at 2 bits the best scale is %.2f: the grid is {%.2f, %.2f, 0, %.2f} and %.1f%% of the weights fall beyond its ends'
      % (s2, -2 * s2, -s2, s2, 100 * np.mean((r2 < -2) | (r2 > 1))))

print('\nPart 4. Two bits, two grids, each with its best scale')
for name, levels in (('{-2,-1,0,1}  (zero is on the grid)', np.array([-2.0, -1.0, 0.0, 1.0])),
                     ('{-1.5,-0.5,0.5,1.5}  (zero is between two points)', np.array([-1.5, -0.5, 0.5, 1.5]))):
    best = (np.inf, None)
    for s in np.arange(0.3, 2.0, 0.01):
        g = s * levels
        idx = np.abs(x[:200_000, None] - g[None, :]).argmin(axis=1)
        e = np.mean((g[idx] - x[:200_000]) ** 2)
        if e < best[0]:
            best = (e, s)
    print('  %-52s best scale %.2f  error power %.4f  SNR %.2f dB'
          % (name, best[1], best[0], 10 * np.log10(1 / best[0])))
