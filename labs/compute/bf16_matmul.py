"""Lab: what a TPU matrix unit does to your numbers: bfloat16 in, float32 accumulation.  (laptop CPU)

Run from the repository root:
    python3 -m venv .venv && .venv/bin/pip install numpy ml_dtypes   # once (ml_dtypes also comes with jax)
    .venv/bin/python labs/compute/bf16_matmul.py

Packages: numpy, ml_dtypes (the numpy bfloat16 type).  Downloads: none.  Writes nothing.

This emulates the arithmetic on the CPU. It is not a TPU and says nothing about speed.
A bfloat16 keeps float32's sign bit and 8 exponent bits and only the top 7 of its 23
mantissa bits. The script rounds the inputs of a matrix product to bfloat16, multiplies and
sums in float32 (which is what the TPU documentation describes), and compares the result
with the same product on unrounded float32 inputs. Fixed seed: the numbers are the same on
every machine.
"""
import numpy as np
from ml_dtypes import bfloat16


def to_bf16(a):
    """Round float32 values to the nearest bfloat16 and return them as float32 again."""
    return np.asarray(a, dtype=np.float32).astype(bfloat16).astype(np.float32)


print("1. One number at a time: float32 -> bfloat16")
print(f"   {'value':>16} {'as bfloat16':>16} {'relative error':>16}")
for v in (1.0, 0.1, 1 / 3, 3.14159265, 1.004, 257.0, 1000.3, 16_777_217.0):
    r = float(to_bf16(v))
    print(f"   {v:>16.7f} {r:>16.7f} {abs(r - np.float32(v)) / abs(v):>15.3%}")
print("   neighbours of 1.0 in bfloat16:", float(np.nextafter(bfloat16(1.0), bfloat16(2.0)).astype(np.float32)),
      "| in float32:", float(np.nextafter(np.float32(1.0), np.float32(2.0))))

rng = np.random.default_rng(0)
x = rng.standard_normal((8, 1024)).astype(np.float32)             # a batch of 8 activations
w = (rng.standard_normal((1024, 16)) / 32).astype(np.float32)     # a weight matrix

exact = x.astype(np.float64) @ w.astype(np.float64)               # reference
f32 = x @ w                                                       # float32 inputs, float32 sums
bf = to_bf16(x) @ to_bf16(w)                                      # bfloat16 inputs, float32 sums
bf_out = to_bf16(bf)                                              # ... and the result stored as bfloat16

print("\n2. A matrix product, [8, 1024] @ [1024, 16], against a float64 reference")
print(f"   typical size of an output element: {np.abs(exact).mean():.3f}")
for label, got in (("float32 in, float32 sums", f32),
                   ("bfloat16 in, float32 sums", bf),
                   ("bfloat16 in, float32 sums, bfloat16 out", bf_out)):
    err = np.abs(got - exact)
    i, j = np.unravel_index(err.argmax(), err.shape)
    print(f"   {label:<42} greatest absolute difference {err.max():.6f} at index ({i}, {j})")

print("\n3. Would a parity test pass?")
for label, got in (("float32 vs float32 reference", f32), ("bfloat16 path vs float32 reference", bf)):
    ok = np.allclose(got, exact, rtol=1.3e-6, atol=1e-5)
    print(f"   {label:<38} allclose(rtol=1.3e-6, atol=1e-5): {ok}")
both = to_bf16(x).astype(np.float64) @ to_bf16(w).astype(np.float64)
print(f"   {'bfloat16 path vs bfloat16 reference':<38} allclose(rtol=1.3e-6, atol=1e-5): "
      f"{np.allclose(bf, both, rtol=1.3e-6, atol=1e-5)}")

print("\n4. Why sums are kept in float32: the same product summed in bfloat16")
acc = np.zeros((8, 16), dtype=bfloat16)
xb, wb = to_bf16(x).astype(bfloat16), to_bf16(w).astype(bfloat16)
for k in range(1024):
    acc = (acc.astype(np.float32) + np.outer(xb[:, k], wb[k]).astype(np.float32)).astype(bfloat16)
err = np.abs(acc.astype(np.float64) - exact)
print(f"   bfloat16 in, bfloat16 running sums         greatest absolute difference {err.max():.6f}")
