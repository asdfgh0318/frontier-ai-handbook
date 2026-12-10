"""Why training in 16 bits needs a 32-bit copy of the weights.

Tier: laptop CPU. Runs in under a second. Downloads nothing.
Needs numpy:  pip install numpy   (use a virtual environment)

    python3 labs/training/lost_updates.py

One weight starts at 1.0 and receives the same small update 1000 times. In exact
arithmetic it ends at 1.0 + 1000 * update. The script performs the additions in four ways:

  float32            the usual 32-bit float (24 significant bits)
  float16            IEEE half precision (11 significant bits)
  bfloat16           16 bits with float32's exponent range and 8 significant bits;
                     numpy has no bfloat16, so it is imitated by rounding a float32
                     to its top 16 bits after every addition (round to nearest even)
  bf16 + fp32 master the weight is accumulated in float32 and only a rounded bfloat16
                     copy is handed to the "model"

A float with p significant bits cannot tell 1.0 apart from anything closer than half
of 2**-(p-1). An update smaller than that is added, rounded away, and lost. Every time.
"""
import numpy as np


def to_bf16(x):
    """Round a float32 to bfloat16 precision (round to nearest even); return a float32."""
    bits = np.array([x], dtype=np.float32).view(np.uint32)
    rounded = (bits + np.uint32(0x7FFF) + ((bits >> np.uint32(16)) & np.uint32(1))) & np.uint32(0xFFFF0000)
    return rounded.view(np.float32)[0]


def run(update, steps=1000):
    w32 = np.float32(1.0)
    w16 = np.float16(1.0)
    wbf = np.float32(1.0)
    master = np.float32(1.0)
    u32, u16 = np.float32(update), np.float16(update)
    for _ in range(steps):
        w32 = np.float32(w32 + u32)
        w16 = np.float16(w16 + u16)
        wbf = to_bf16(np.float32(wbf + u32))
        master = np.float32(master + u32)
    return float(w32), float(w16), float(wbf), float(to_bf16(master))


if __name__ == "__main__":
    print("spacing between neighbouring floats just above 1.0:")
    print(f"  float32   2**-23 = {2.0 ** -23:.3g}")
    print(f"  float16   2**-10 = {2.0 ** -10:.3g}")
    print(f"  bfloat16  2**-7  = {2.0 ** -7:.3g}   (an update below half of this, {2.0 ** -8:.3g}, is rounded away)\n")
    print("weight after 1000 additions of the same update, starting from 1.0")
    print(f"{'update':>9s} {'exact':>8s} {'float32':>9s} {'float16':>9s} {'bfloat16':>9s} {'bf16 + fp32 master':>19s}")
    for update in (0.01, 0.005, 0.003, 0.001, 0.0003):
        w32, w16, wbf, wm = run(update)
        print(f"{update:9.4f} {1 + 1000 * update:8.3f} {w32:9.4f} {w16:9.4f} {wbf:9.4f} {wm:19.4f}")
