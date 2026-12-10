"""Lab: how a number is stored, and what fewer bits cost.

Tier: laptop CPU. Standard library only. No downloads. Run from the repository root:
    python3 labs/foundations/numbers_in_memory.py

What it shows
  1. The 32 bits of a float32, split into sign, exponent and fraction.
  2. float16 and bfloat16 (here made by keeping the top 16 bits of a float32): the same value
     rounded to different grids, and the largest number each can hold.
  3. Rounding a list of weights to 8-bit integers with one scale factor, and the error that
     leaves behind.
"""
import math
import random
import struct


def f32_bits(x):
    return format(struct.unpack(">I", struct.pack(">f", x))[0], "032b")


def to_bfloat16(x):
    """Keep the top 16 bits of the float32 pattern (sign, 8 exponent bits, 7 fraction bits), with rounding."""
    (u,) = struct.unpack(">I", struct.pack(">f", x))
    u = (u + 0x7FFF + ((u >> 16) & 1)) & 0xFFFF0000      # round to nearest even
    return struct.unpack(">f", struct.pack(">I", u))[0]


def to_float16(x):
    try:
        return struct.unpack(">e", struct.pack(">e", x))[0]
    except OverflowError:
        return math.inf


def main():
    print("1. float32 bit pattern of some numbers  (sign | 8 exponent bits | 23 fraction bits)")
    for x in (1.0, 0.1, -2.5, 65504.0):
        b = f32_bits(x)
        print("   %10s  %s | %s | %s" % (x, b[0], b[1:9], b[9:]))

    print("\n2. the same value on three grids")
    for x in (0.1, 1 / 3, 1000.3, 70000.0):
        print("   %12.7f   float32 %.7f   float16 %.7f   bfloat16 %.7f"
              % (x, struct.unpack(">f", struct.pack(">f", x))[0], to_float16(x), to_bfloat16(x)))
    print("   float16 holds at most %.0f; 70000.0 above became %s. bfloat16 keeps float32's 8 exponent bits, so 70000.0 survives as %.0f."
          % (65504.0, to_float16(70000.0), to_bfloat16(70000.0)))

    print("\n3. 8-bit integer storage with one scale for the whole list")
    rng = random.Random(0)
    w = [rng.gauss(0, 0.02) for _ in range(10000)]       # weights of a layer are small numbers around zero
    scale = max(abs(v) for v in w) / 127
    q = [round(v / scale) for v in w]                    # integers in -127..127: one byte each
    back = [qi * scale for qi in q]
    err = [abs(a - b) for a, b in zip(w, back)]
    rms_w = math.sqrt(sum(v * v for v in w) / len(w))
    rms_e = math.sqrt(sum(e * e for e in err) / len(err))
    print("   10000 weights: 40000 bytes as float32, 10000 bytes as int8 (plus one float scale)")
    print("   scale %.6f   largest error %.6f   rms weight %.4f   rms error %.6f (%.2f%% of rms weight)"
          % (scale, max(err), rms_w, rms_e, 100 * rms_e / rms_w))
    print("   first three: ", ["%.5f -> %d -> %.5f" % (a, qi, b) for a, qi, b in zip(w[:3], q[:3], back[:3])])


if __name__ == "__main__":
    main()
