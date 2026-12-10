#!/usr/bin/env python3
"""Lab: what 16 bits can hold, and the byte budget of a 35B-A3B model.

Tier: laptop CPU. Runtime: under a second. Standard library only. Downloads nothing.
Run from the repository root:   python3 labs/compression/bits-and-bytes.py

Part 1 stores the same numbers in the two 16-bit float formats and prints what comes back.
    FP16  (IEEE half):  1 sign bit, 5 exponent bits, 10 fraction bits
    BF16  (bfloat16):   1 sign bit, 8 exponent bits,  7 fraction bits  (= the top 16 bits of a float32)
Part 2 redoes the size arithmetic of the Qwen4-35B-A3B release from its published counts:
    parameters x bits per weight / 8 = bytes.
Part 3 computes the average bits per weight of a file that mixes storage types.

The parameter counts in part 2 are copied from the sources named next to them (model card, Hugging Face
API record, the GGUF card); the arithmetic is done here.
"""
import struct


def to_fp16(x):
    """Round a Python float to IEEE half precision and back. Overflow becomes infinity."""
    try:
        return struct.unpack('<e', struct.pack('<e', x))[0]
    except OverflowError:
        return float('inf') if x > 0 else float('-inf')


def to_bf16(x):
    """Round a Python float to bfloat16 and back: take the float32 bits, keep the top 16,
    rounding to nearest (ties to even) on the 16 bits that are dropped."""
    (u,) = struct.unpack('<I', struct.pack('<f', x))
    low = u & 0xFFFF
    u >>= 16
    if low > 0x8000 or (low == 0x8000 and (u & 1)):
        u += 1
    return struct.unpack('<f', struct.pack('<I', (u << 16) & 0xFFFFFFFF))[0]


def bits16(x, fmt):
    if fmt == 'fp16':
        (u,) = struct.unpack('<H', struct.pack('<e', x))
        return '%d %s %s' % (u >> 15, format((u >> 10) & 0x1F, '05b'), format(u & 0x3FF, '010b'))
    (u,) = struct.unpack('<I', struct.pack('<f', to_bf16(x)))
    u >>= 16
    return '%d %s %s' % (u >> 15, format((u >> 7) & 0xFF, '08b'), format(u & 0x7F, '07b'))


print('Part 1. The same number stored in two 16-bit formats')
print('%14s | %14s %9s | %14s %9s' % ('value', 'FP16 gives', 'rel.err', 'BF16 gives', 'rel.err'))
for x in (1.0, 0.1, 0.0123, 1.001, 3.14159265, 1000.5, 65504.0, 100000.0, 1e-5, 1e-8, 1e-30):
    a, b = to_fp16(x), to_bf16(x)
    ea = '%8.3f%%' % (100 * abs(a - x) / x) if a != float('inf') else ' overflow'
    eb = '%8.3f%%' % (100 * abs(b - x) / x)
    print('%14.9g | %14.9g %s | %14.9g %s' % (x, a, ea, b, eb))
print('bit patterns of 0.1 (sign, exponent, fraction):')
print('  FP16  ' + bits16(0.1, 'fp16'))
print('  BF16  ' + bits16(0.1, 'bf16'))
print('spacing of representable numbers just above 1.0:  FP16 1/1024 = %.6f   BF16 1/128 = %.6f' % (1 / 1024, 1 / 128))

GB = 1e9
print('\nPart 2. Qwen4-35B-A3B: parameters x bits / 8')
whole = 56_823_261_808          # BF16 parameters in the base checkpoint (Hugging Face API record)
counted = 34_529_047_680        # everything except the token embedding and the MTP block (from the IQ3_XXS tensor table)
experts = 32_212_254_720        # routed experts: 3 matrices x 40 layers x 256 experts x 2048 x 512
embed = 248_320 * 2048          # token embedding (GGUF card: 248,320 x 2048)
ngram = 160_003_584 * 128       # n-gram table (GGUF card: 160,003,584 x 128)
print('  whole checkpoint at BF16        %15s weights x 16 bit = %7.2f GB' % (format(whole, ','), whole * 16 / 8 / GB))
print('  n-gram table at BF16            %15s weights x 16 bit = %7.2f GB   (stays on disk)' % (format(ngram, ','), ngram * 16 / 8 / GB))
print('  token embedding at BF16         %15s weights x 16 bit = %7.2f GB   (stays in system RAM)' % (format(embed, ','), embed * 16 / 8 / GB))
print('  the weights the card counts     %15s weights x 16 bit = %7.2f GB   ("about 70 GB")' % (format(counted, ','), counted * 16 / 8 / GB))
for bpw in (2.75, 3.00, 3.25, 3.50):
    print('    the same weights at %.2f bits per weight                  = %7.2f GB' % (bpw, counted * bpw / 8 / GB))
print('  routed experts: %s of the %s counted weights = %.1f%%'
      % (format(experts, ','), format(counted, ','), 100 * experts / counted))
per_layer_expert = 3 * 2048 * 512
print('  one routed expert = 3 matrices of 2048 x 512 = %s weights; 256 per layer, 8 of them used per token'
      % format(per_layer_expert, ','))
used = 8 * per_layer_expert * 40
rest = counted - experts
print('    routed-expert weights one token passes through: 8 x %s x 40 layers = %.2f billion of %.1f billion'
      % (format(per_layer_expert, ','), used / 1e9, experts / 1e9))
print('    everything else in the counted weights (attention, shared experts, head, ...): %.2f billion' % (rest / 1e9))
print('    so about %.1f billion of the %.1f billion counted weights take part in one token (my arithmetic)'
      % ((used + rest) / 1e9, counted / 1e9))

print('\nPart 3. Average bits per weight of a mixed file (an illustrative mix, not a real build)')
mix = [('experts at IQ2_S', 32.2e9, 2.5625), ('attention at Q5_K', 1.3e9, 5.5), ('small tensors at Q8_0', 1.0e9, 8.5)]
tw = sum(w for _, w, _ in mix)
tb = sum(w * b for _, w, b in mix)
for name, w, b in mix:
    print('  %-24s %5.1fB weights x %6.4f bits = %6.2f GB' % (name, w / 1e9, b, w * b / 8 / GB))
print('  average = total bits / total weights = %.4f bits per weight (%.2f GB)' % (tb / tw, tb / 8 / GB))
print('  the 2.3B non-expert weights sit at 5.5 to 8.5 bits and move the average by only %.3f bits' % (tb / tw - 2.5625))
