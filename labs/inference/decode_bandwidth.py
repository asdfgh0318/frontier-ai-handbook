"""Why a decode step is limited by memory, and why batching is almost free.

A decode step multiplies big weight matrices by the current token's vector.
Every weight is read from memory once per step. If you multiply the same
matrix by B vectors at once (B requests in one batch), the weights are still
read once.

Part 0 is arithmetic with published numbers and prints the same thing on every
machine. Parts 1 to 3 are measurements on YOUR machine: the numbers quoted in
the chapter are from the handbook's reference laptop and yours will differ.

Needs numpy:   python3 -m venv .venv && .venv/bin/pip install numpy
Run:           .venv/bin/python labs/inference/decode_bandwidth.py
Downloads nothing. Allocates one 4096 x 4096 float32 matrix (64 MiB) and a few
smaller arrays. Takes about 20 seconds on an 8-thread laptop.
"""
import sys
import time

try:
    import numpy as np
except ImportError:
    sys.exit("This lab needs numpy: python3 -m venv .venv && .venv/bin/pip install numpy")

# ---------------------------------------------------------------------------
# Part 0. The bound, with published numbers (deterministic).
#   Hazy Research, "Look Ma, No Bubbles!" (2025-05-27): Llama-1B in 16-bit is
#   2.48 GB, an H100 reads 3.35 TB/s, and a kernel-per-operator engine launches
#   7 kernels per layer for 16 layers, each stalling an (optimistic) 5 microseconds.
# ---------------------------------------------------------------------------
H100_BW = 3.35e12             # bytes per second
LLAMA_1B = 2.48e9             # bytes read per forward pass
floor = LLAMA_1B / H100_BW    # seconds per forward pass if the GPU never stops loading weights
stall = 7 * 16 * 5e-6         # seconds per forward pass lost at kernel boundaries
print("Part 0: the bound on an H100, from published numbers")
print(f"  weights / bandwidth = {LLAMA_1B / 1e9:.2f} GB / {H100_BW / 1e12:.2f} TB/s = {floor * 1e6:.0f} microseconds per forward pass")
print(f"  bound: {1 / floor:.0f} forward passes per second")
print(f"  with 7 x 16 = {7 * 16} kernel launches stalling 5 microseconds each: {1 / (floor + stall):.0f} forward passes per second")
print()

N = 4096                      # width of the weight matrix
rng = np.random.default_rng(0)
W = rng.standard_normal((N, N), dtype=np.float32)


def best_time(fn, repeats=15):
    """Smallest wall time of `repeats` runs, in seconds (the least noisy estimate)."""
    best = float("inf")
    for _ in range(repeats):
        t0 = time.perf_counter()
        fn()
        best = min(best, time.perf_counter() - t0)
    return best


# ---------------------------------------------------------------------------
# Part 1. One decode step for one request: y = W @ x. Every weight is read once.
# ---------------------------------------------------------------------------
x = rng.standard_normal(N, dtype=np.float32)
t1 = best_time(lambda: W @ x)
rate = W.nbytes / t1
print("Part 1: one step for one request (measured)")
print(f"  W is {N} x {N} float32 = {W.nbytes / 2**20:.0f} MiB")
print(f"  y = W @ x takes {t1 * 1e3:.2f} ms  ->  the weights went through the CPU at {rate / 1e9:.1f} GB/s")
print(f"  arithmetic done: {2 * N * N / t1 / 1e9:.1f} GFLOP/s (one multiply and one add per weight)")
print()

# ---------------------------------------------------------------------------
# Part 2. What the same CPU can do when it does NOT have to fetch new numbers
# all the time: a square matrix product reuses every number 2048 times.
# ---------------------------------------------------------------------------
M = 2048
A = rng.standard_normal((M, M), dtype=np.float32)
Bm = rng.standard_normal((M, M), dtype=np.float32)
t_mm = best_time(lambda: A @ Bm, repeats=5)
peak = 2 * M**3 / t_mm
print("Part 2: peak arithmetic speed of the same CPU (measured)")
print(f"  {M} x {M} matrix product: {t_mm * 1e3:.0f} ms  ->  {peak / 1e9:.0f} GFLOP/s")
print(f"  that is {peak / (2 * N * N / t1):.0f}x the arithmetic rate of Part 1: in a decode step the cores mostly wait for memory")
print()

# ---------------------------------------------------------------------------
# Part 3. B requests: B single steps one after another, or one batched step.
# ---------------------------------------------------------------------------
print("Part 3: B requests, one at a time vs in one batch (measured)")
print(f"{'B':>4} {'B single steps, ms':>19} {'one batched step, ms':>21} {'tokens/s batched':>17} {'gain from batching':>19}")
for B in (1, 2, 4, 8, 16, 32, 64):
    X = rng.standard_normal((N, B), dtype=np.float32)
    tb = best_time(lambda: W @ X)
    print(f"{B:>4} {B * t1 * 1e3:>19.1f} {tb * 1e3:>21.2f} {B / tb:>17.0f} {B * t1 / tb:>18.1f}x")
print()
print("Read the third column: the batch grows 64x and the step time grows far less, because the 64 MiB of")
print("weights are read once per step whatever B is. (numpy handles a single column and a batch with")
print("different routines, so small batches can be slower than single steps here; look at the trend from 4 up.)")
