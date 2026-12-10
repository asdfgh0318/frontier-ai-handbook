"""Lab: what jax.jit costs, what a new shape costs, and what static_argnums does.  (laptop CPU)

Run from the repository root:
    python3 -m venv .venv && .venv/bin/pip install jax numpy     # once; jax is about 100 MB
    .venv/bin/python labs/compute/jit_compile_cost.py

Packages: jax, numpy.  Downloads: only the pip packages. No GPU needed; the same file runs
unchanged on a Colab TPU runtime, where jax.devices() shows the TPU.

Everything printed here is measured on the machine you run it on. Timings differ per machine;
the pattern (first call slow, repeat call fast, new shape slow again) is the point.
"""
import time

import jax
import jax.numpy as jnp
import numpy as np

print("jax", jax.__version__, "| devices:", jax.devices())

TRACES = []          # filled while Python runs the function body: one entry per compilation


@jax.jit
def layer(x, w):
    TRACES.append(tuple(x.shape))       # side effect: only runs while tracing
    return jnp.tanh(x @ w)


def timed(label, fn):
    t = time.perf_counter()
    out = fn()
    out.block_until_ready()             # JAX is asynchronous: wait for the result before stopping the clock
    ms = (time.perf_counter() - t) * 1e3
    print(f"  {label:<44} {ms:9.2f} ms   (traces so far: {len(TRACES)})")
    return ms


rng = np.random.default_rng(0)
w = jnp.asarray(rng.standard_normal((512, 512)), dtype=jnp.float32)
x64 = jnp.asarray(rng.standard_normal((64, 512)), dtype=jnp.float32)
x65 = jnp.asarray(rng.standard_normal((65, 512)), dtype=jnp.float32)

print("\n1. First call compiles, later calls reuse the cached code")
timed("call 1, batch 64 (trace + compile + run)", lambda: layer(x64, w))
for i in range(2, 5):
    timed(f"call {i}, batch 64 (cached)", lambda: layer(x64, w))

print("\n2. A new shape is a new compilation")
timed("batch 65 (new shape, compiles again)", lambda: layer(x65, w))
timed("batch 65 again (cached)", lambda: layer(x65, w))
timed("batch 64 again (still cached)", lambda: layer(x64, w))

def fresh_layer():
    """A new jitted function with an empty cache, and its own trace counter."""
    traces = []

    @jax.jit
    def f(x, w):
        traces.append(tuple(x.shape))
        return jnp.tanh(x @ w)
    return f, traces


print("\n3. A varying length costs one compile per distinct length")
layer_a, traces_a = fresh_layer()
for n in range(10, 20):
    layer_a(jnp.ones((n, 512), dtype=jnp.float32), w).block_until_ready()
print(f"  10 different batch sizes (10..19) -> {len(traces_a)} compilations")

print("\n4. Bucketing: pad to the next multiple of 8 and slice the answer")
layer_b, traces_b = fresh_layer()
for n in range(10, 20):
    padded = ((n + 7) // 8) * 8
    xs = jnp.zeros((padded, 512), dtype=jnp.float32).at[:n].set(1.0)
    layer_b(xs, w)[:n].block_until_ready()
print(f"  the same 10 batch sizes -> {len(traces_b)} compilations, for shapes {sorted(set(traces_b))}")

print("\n5. static_argnums: a Python value that is part of the program")
STATIC_TRACES = []


def scale(x, factor):
    STATIC_TRACES.append(factor)
    return x * factor


scale_jit = jax.jit(scale, static_argnums=1)
x = jnp.ones(8)
for factor in (2, 2, 3, 2):
    scale_jit(x, factor).block_until_ready()
print("  factors passed: 2, 2, 3, 2 -> compiled for:", STATIC_TRACES)

print("\n6. Boolean masks have no static shape; where() does")
v = jnp.array([1.0, jnp.nan, 3.0, jnp.nan])
try:
    jax.jit(lambda a: a[~jnp.isnan(a)].sum())(v)
except Exception as e:                      # the exact exception class differs between JAX versions
    print("  mask inside jit  ->", type(e).__name__)
print("  jnp.where inside jit ->", float(jax.jit(lambda a: jnp.where(jnp.isnan(a), 0.0, a).sum())(v)))
