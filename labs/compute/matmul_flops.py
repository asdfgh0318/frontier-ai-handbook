"""Lab: how many floating-point operations per second does this machine do?  (laptop CPU)

Run from the repository root:
    python3 -m venv .venv && .venv/bin/pip install numpy      # once
    .venv/bin/python labs/compute/matmul_flops.py

Packages: numpy.  Downloads: none.  Writes nothing.

One multiply or one add of two floating-point numbers is one FLOP. Multiplying an
(m x k) matrix by a (k x n) matrix takes m*k*n multiplications and about as many
additions: 2*m*k*n FLOPs. This script counts the FLOPs of a matrix product, times it
three ways, and reports FLOPs per second. The counts are exact and the same on every
machine; the timings are whatever your machine does.
"""
import time

import numpy as np

V6E_PEAK = 918e12     # peak bf16 FLOPs/s of one TPU v6e chip (Cloud TPU v6e page; a specification)


def flops(m, k, n):
    return 2 * m * k * n


def best_of(fn, repeats):
    best = float("inf")
    for _ in range(repeats):
        t = time.perf_counter()
        fn()
        best = min(best, time.perf_counter() - t)
    return best


def python_matmul(a, b):
    m, k, n = len(a), len(b), len(b[0])
    out = [[0.0] * n for _ in range(m)]
    for i in range(m):
        ai, oi = a[i], out[i]
        for p in range(k):
            aip, bp = ai[p], b[p]
            for j in range(n):
                oi[j] += aip * bp[j]
    return out


rng = np.random.default_rng(0)

print("1. Counting")
for shape in ((64, 64, 64), (1024, 1024, 1024), (1, 4096, 4096), (256, 4096, 4096)):
    print(f"   ({shape[0]:>4} x {shape[1]}) @ ({shape[1]} x {shape[2]})   {flops(*shape):>16,} FLOPs")

print("\n2. Pure Python, 64 x 64 (one core, one number at a time)")
n = 64
a = rng.standard_normal((n, n))
b = rng.standard_normal((n, n))
t = best_of(lambda: python_matmul(a.tolist(), b.tolist()), 3)
py_rate = flops(n, n, n) / t
print(f"   {t * 1e3:8.1f} ms   ->  {py_rate / 1e6:10.1f} million FLOPs/s")

print("\n3. numpy float32, 1024 x 1024 (compiled, vectorised, all cores)")
n = 1024
a32 = rng.standard_normal((n, n)).astype(np.float32)
b32 = rng.standard_normal((n, n)).astype(np.float32)
t = best_of(lambda: a32 @ b32, 7)
np_rate = flops(n, n, n) / t
print(f"   {t * 1e3:8.1f} ms   ->  {np_rate / 1e9:10.1f} billion FLOPs/s")

print("\n4. numpy float64, 1024 x 1024 (same work, numbers twice as wide)")
a64, b64 = a32.astype(np.float64), b32.astype(np.float64)
t = best_of(lambda: a64 @ b64, 7)
print(f"   {t * 1e3:8.1f} ms   ->  {flops(n, n, n) / t / 1e9:10.1f} billion FLOPs/s")

print("\n5. Against one TPU v6e chip at its peak (918e12 bf16 FLOPs/s, a specification)")
print(f"   numpy float32 is {np_rate / py_rate:,.0f}x faster than the Python loop")
print(f"   one second of v6e peak = {V6E_PEAK / np_rate:,.0f} s of this machine's numpy "
      f"({V6E_PEAK / np_rate / 3600:.1f} hours)")
print(f"                          = {V6E_PEAK / py_rate / 86400 / 365:,.1f} years of the Python loop")
