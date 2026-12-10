"""Lab: what jax.jit does to a Python function: trace, compile, cache, run.  (laptop CPU)

Run from the repository root:
    python3 -m venv .venv && .venv/bin/pip install jax        # once; about 100 MB with numpy and scipy
    .venv/bin/python labs/compute/jax_trace_and_time.py

Packages: jax (CPU build).  Downloads: only the pip packages.  Writes nothing.
The same file runs unchanged on a Colab TPU or GPU runtime; there jax.devices() names the accelerator.

Counts and error names are the same on every machine. Timings are whatever your machine does:
the pattern (first call slow, later calls fast, an unblocked timer lies) is the point.
"""
import time

import jax
import jax.numpy as jnp
import numpy as np

print("jax", jax.__version__, "| devices:", jax.devices())

rng = np.random.default_rng(0)
W = jnp.asarray(rng.standard_normal((256, 256)) / 16, dtype=jnp.float32)
X = jnp.asarray(rng.standard_normal((32, 256)), dtype=jnp.float32)


def ms(fn, block=True):
    t = time.perf_counter()
    out = fn()
    if block:
        out.block_until_ready()       # wait until the device has really finished
    return (time.perf_counter() - t) * 1e3


# ---------------------------------------------------------------------------------------------
print("\n1. The Python body runs once, while tracing. After that only the compiled program runs.")
BODY_RUNS = []


def layers(x, w):
    BODY_RUNS.append(1)               # a side effect: happens only when Python executes this body
    for _ in range(8):                # eight layers: matmul, tanh, a residual mix
        x = 0.5 * x + 0.5 * jnp.tanh(x @ w)
    return x


layers_jit = jax.jit(layers)
for call in range(1, 6):
    layers_jit(X, W).block_until_ready()
print(f"   5 calls of the jitted function  ->  Python body executed {len(BODY_RUNS)} time(s)")
print("   what the tracer saw instead of numbers:")
jax.jit(lambda x: print("     x =", x) or x * 2)(jnp.ones(3))

# ---------------------------------------------------------------------------------------------
print("\n2. First call pays for tracing and compiling; later calls reuse the compiled program")
fresh = jax.jit(lambda x, w: layers(x, w))
first = ms(lambda: fresh(X, W))
later = min(ms(lambda: fresh(X, W)) for _ in range(20))
nojit = min(ms(lambda: layers(X, W)) for _ in range(20))
print(f"   jitted, call 1 (trace + compile + run) {first:9.2f} ms")
print(f"   jitted, later calls (best of 20)       {later:9.2f} ms")
print(f"   not jitted, op by op (best of 20)      {nojit:9.2f} ms")
if nojit > later:
    print(f"   compiling pays for itself after about {first / (nojit - later):.0f} calls")

# ---------------------------------------------------------------------------------------------
print("\n3. An accelerator call returns before the work is done: stop the clock only after blocking")
big = jnp.asarray(rng.standard_normal((2000, 2000)), dtype=jnp.float32)
mm = jax.jit(lambda a: a @ a)
mm(big).block_until_ready()          # warm-up: compile outside the timed region
unblocked = min(ms(lambda: mm(big), block=False) for _ in range(5))
time.sleep(0.5)                       # let the queued work drain
blocked = min(ms(lambda: mm(big), block=True) for _ in range(5))
print(f"   2000 x 2000 matmul, clock stopped on return        {unblocked:9.3f} ms   (dispatch only)")
print(f"   2000 x 2000 matmul, clock stopped after blocking   {blocked:9.3f} ms   (the real time)")

# ---------------------------------------------------------------------------------------------
print("\n4. A Python `if` on a traced value cannot be compiled; a select can")


def relu_if(x):
    if x > 0:                         # needs a real True/False while tracing: the tracer has none
        return x
    return 0.0


try:
    jax.jit(relu_if)(jnp.float32(3.0))
except Exception as e:
    print("   if x > 0:        ->", type(e).__name__)
print("   jnp.where(...)   ->", float(jax.jit(lambda x: jnp.where(x > 0, x, 0.0))(jnp.float32(3.0))),
      "and", float(jax.jit(lambda x: jnp.where(x > 0, x, 0.0))(jnp.float32(-3.0))))

# ---------------------------------------------------------------------------------------------
print("\n5. An impure function: a global is read once, at trace time, and frozen into the program")
scale = 2.0


@jax.jit
def times_scale(x):
    return x * scale                  # `scale` is not an argument: the tracer bakes in its value


before = float(times_scale(jnp.float32(10.0)))
scale = 100.0
after = float(times_scale(jnp.float32(10.0)))
print(f"   scale = 2.0   -> {before}")
print(f"   scale = 100.0 -> {after}    (still the old program)")
