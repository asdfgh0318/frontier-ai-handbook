"""Lab: every new shape is a new compilation; padding to buckets is the cure.  (laptop CPU)

Run from the repository root:
    python3 -m venv .venv && .venv/bin/pip install jax        # once; about 100 MB with numpy and scipy
    .venv/bin/python labs/compute/jax_shapes.py

Packages: jax (CPU build).  Downloads: only the pip packages.  Writes nothing.

The workload is 200 "requests" whose lengths are drawn once with a fixed seed (the same on every
machine). The model is a toy: a few matmuls over a [length, 256] array. Compilation counts and
padding percentages are exact and reproducible; times are your machine's.
"""
import time

import jax
import jax.numpy as jnp
import numpy as np

print("jax", jax.__version__, "| devices:", jax.devices())

D = 256
rng = np.random.default_rng(0)
W = jnp.asarray(rng.standard_normal((D, D)) / 16, dtype=jnp.float32)
# 200 request lengths between 1 and 512 tokens, most of them short (seeded: always the same list)
LENGTHS = np.clip(rng.gamma(shape=2.0, scale=60.0, size=200).astype(int) + 1, 1, 512)
print(f"\n200 request lengths: min {LENGTHS.min()}, median {int(np.median(LENGTHS))}, max {LENGTHS.max()}, "
      f"{len(set(LENGTHS.tolist()))} distinct values, {LENGTHS.sum():,} tokens in total")


def make_model():
    """A fresh jitted function (empty cache) and the list of shapes it was compiled for."""
    compiled_for = []

    @jax.jit
    def model(x, w):
        compiled_for.append(x.shape[0])          # runs only while tracing: one entry per compilation
        for _ in range(4):
            x = jnp.tanh(x @ w)
        return x.sum(axis=1)                     # one number per token position

    return model, compiled_for


def run(bucket):
    """Serve all requests, padding each length up to a multiple of `bucket`."""
    model, compiled_for = make_model()
    padded_total = 0
    t = time.perf_counter()
    for n in LENGTHS:
        n = int(n)
        padded = -(-n // bucket) * bucket        # round up
        x = np.zeros((padded, D), dtype=np.float32)   # build the padded input on the host, in numpy
        x[:n] = 1.0
        np.asarray(model(x, W))[:n]              # fetch the answer (this waits for it) and slice the padding off
        padded_total += padded
    seconds = time.perf_counter() - t
    return len(compiled_for), padded_total, seconds


print("\n1. One request at a time, padded up to a multiple of the bucket size")
print(f"   {'bucket':>6} {'compilations':>13} {'tokens computed':>16} {'padding':>9} {'wall time':>11}")
total = int(LENGTHS.sum())
for bucket in (1, 8, 32, 128, 512):
    compiles, padded_total, seconds = run(bucket)
    print(f"   {bucket:>6} {compiles:>13} {padded_total:>16,} {100 * (padded_total - total) / padded_total:>8.1f}% {seconds:>9.2f} s")

print("\n2. static_argnums: a Python value that is part of the program")
compiled_for = []


def repeat(x, times):
    compiled_for.append(times)
    for _ in range(times):                       # a Python loop over a static value: unrolled at trace time
        x = x * 2
    return x


repeat_jit = jax.jit(repeat, static_argnums=1)
for times in (2, 2, 3, 2):
    repeat_jit(jnp.ones(8), times).block_until_ready()
print("   values passed: 2, 2, 3, 2  ->  compiled for:", compiled_for)

print("\n3. An output whose length depends on the data has no static shape")
v = jnp.array([1.0, jnp.nan, 3.0, jnp.nan])
try:
    jax.jit(lambda a: a[~jnp.isnan(a)].sum())(v)
except Exception as e:
    print("   a[~isnan(a)].sum() inside jit    ->", type(e).__name__)
print("   where(isnan(a), 0, a).sum()      ->", float(jax.jit(lambda a: jnp.where(jnp.isnan(a), 0.0, a).sum())(v)))

print("\n4. The tile rule on a TPU, as arithmetic: one dimension is padded to a multiple of 8, another to 128")


def padded_elements(rows, cols):
    """Elements stored if the compiler picks the cheaper of the two ways to tile [rows, cols] into 128 x 8 chunks."""
    up = lambda n, m: -(-n // m) * m
    return min(up(rows, 8) * up(cols, 128), up(rows, 128) * up(cols, 8))


for rows, cols in ((144, 256), (128, 256), (100, 100), (1, 4096), (130, 130)):
    used, stored = rows * cols, padded_elements(rows, cols)
    print(f"   [{rows:>4}, {cols:>4}]  {used:>7,} elements  ->  stored as {stored:>7,}  ({100 * (stored - used) / stored:4.1f}% padding)")
