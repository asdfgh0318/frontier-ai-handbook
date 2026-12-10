"""Why batching is almost free: time one "layer" of decode on your own CPU.

A decode step multiplies a big weight matrix W by the current token's vector.
Every weight is read from RAM once per step. If you multiply W by B vectors at
once (B requests in one batch), the weights are still read once.

This script measures it.

Needs numpy:   python3 -m venv .venv && .venv/bin/pip install numpy
Run:           .venv/bin/python labs/inference/decode_bandwidth.py
Downloads nothing. Allocates one 4096 x 4096 float32 matrix (64 MiB) and a few
small ones. Takes about 20 seconds on an 8-thread laptop.
"""
import sys
import time

try:
    import numpy as np
except ImportError:
    sys.exit("This lab needs numpy: python3 -m venv .venv && .venv/bin/pip install numpy")

N = 4096                      # width of the weight matrix
rng = np.random.default_rng(0)
W = rng.standard_normal((N, N), dtype=np.float32)
bytes_W = W.nbytes


def best_time(fn, repeats=15):
    """Smallest wall time of `repeats` runs, in seconds (the least noisy estimate)."""
    best = float("inf")
    for _ in range(repeats):
        t0 = time.perf_counter()
        fn()
        best = min(best, time.perf_counter() - t0)
    return best


# 1. Read bandwidth: sum a big array. Every byte is read once, nothing else is done.
big = rng.standard_normal(64 * 1024 * 1024 // 4, dtype=np.float32)   # 64 MiB, larger than the L3 cache
t_read = best_time(lambda: big.sum())
read_bw = big.nbytes / t_read
print(f"Streaming read of {big.nbytes / 2**20:.0f} MiB: {t_read * 1e3:.1f} ms  ->  {read_bw / 1e9:.1f} GB/s")
print("(numpy sums on one thread, so this is a rough reference for RAM read speed, not a hardware maximum)\n")

# 1b. Peak arithmetic speed: a big square matrix product keeps the cores busy and reuses every number many times.
M = 2048
A = rng.standard_normal((M, M), dtype=np.float32)
Bm = rng.standard_normal((M, M), dtype=np.float32)
t_mm = best_time(lambda: A @ Bm, repeats=5)
peak = 2 * M**3 / t_mm
print(f"Square matrix product {M} x {M}: {t_mm * 1e3:.0f} ms  ->  {peak / 1e9:.0f} GFLOP/s")
print(f"Ratio compute : bandwidth = {peak / read_bw:.1f} FLOP per byte read. A matrix-vector product does about 0.5 FLOP per byte (float32),")
print(f"so it is limited by memory long before it is limited by arithmetic; the ridge sits near batch {peak / read_bw * 4 / 2:.0f}.\n")

# 2. One decode step for a batch of B tokens: Y = W @ X, X has shape (N, B).
print(f"Weight matrix: {N} x {N} float32 = {bytes_W / 2**20:.0f} MiB, read once per step")
print(f"{'batch B':>8} {'ms per step':>12} {'ms per token':>13} {'tokens/s':>10} {'speed-up vs B=1':>16}")
base = None
for B in (1, 2, 4, 8, 16, 32, 64):
    X = rng.standard_normal((N, B), dtype=np.float32)
    t = best_time(lambda: W @ X)
    tok_s = B / t
    base = base or tok_s
    print(f"{B:>8} {t * 1e3:>12.2f} {t * 1e3 / B:>13.3f} {tok_s:>10.0f} {tok_s / base:>15.1f}x")

# 3. The bound from chapter 1: steps/s <= bandwidth / bytes read per step (at B = 1).
bound = read_bw / bytes_W
print(f"\nBound at B=1 from the streaming read: {read_bw / 1e9:.1f} GB/s / {bytes_W / 1e9:.3f} GB = {bound:.0f} steps/s")
print("Compare with the B=1 row above. A step cannot be faster than the time the hardware needs to read the weights;")
print("the tokens/s column grows with B because each extra token reuses weights that were already read.")
