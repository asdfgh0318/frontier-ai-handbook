"""What kernel boundaries cost, in arithmetic you can check by hand.

All inputs are published numbers; the script only divides and multiplies them.
  [nb]  Hazy Research, "Look Ma, No Bubbles!" (2025-05-27)
  [ada] Dong et al., Ada-MK, arXiv 2605.11581
  [fmk] Li et al., ForgeMegakernel, arXiv 2609.12379

Standard library only.   Run: python3 labs/inference/kernel_boundaries.py
"""
import math

# 1. Stragglers: thread blocks are placed on SMs in waves; the next kernel waits for the last wave.
print("1. Waves of thread blocks on streaming multiprocessors (SMs)")
print(f"{'blocks':>7} {'SMs':>5} {'waves':>6} {'blocks in last wave':>20} {'SMs idle in last wave':>22}")
for blocks, sms in ((512, 148), (148, 148), (149, 148), (296, 148), (512, 100)):
    waves = math.ceil(blocks / sms)
    last = blocks - (waves - 1) * sms
    print(f"{blocks:>7} {sms:>5} {waves:>6} {last:>20} {sms - last:>22}")
print("   [nb]: a 512-block kernel on a B200's 148 SMs ends with 80 empty SMs. Row 1 reproduces it.\n")

# 2. The bound and what stalls do to it.
BW, WEIGHTS = 3.35e12, 2.48e9         # [nb]: H100 bytes/s, Llama-1B bytes at 16 bit
floor = WEIGHTS / BW
print("2. Llama-1B on an H100: forward passes per second")
print(f"   memory bound: {WEIGHTS / 1e9:.2f} GB / {BW / 1e12:.2f} TB/s -> {floor * 1e6:.0f} us per pass -> {1 / floor:.0f} passes/s")
print(f"{'kernels per pass':>17} {'stall per kernel':>17} {'lost per pass':>14} {'passes/s':>9} {'of the bound':>13}")
for kernels, stall_us in ((0, 0.0), (112, 1.3), (112, 2.1), (112, 5.0), (280, 2.0), (448, 2.0)):
    lost = kernels * stall_us * 1e-6
    rate = 1 / (floor + lost)
    print(f"{kernels:>17} {stall_us:>14.1f} us {lost * 1e6:>11.0f} us {rate:>9.0f} {rate * floor:>12.0%}")
print("   112 = 7 kernels x 16 layers and the 5 us stall are [nb]'s example; 1.3 and 2.1 us are [nb]'s measured")
print("   launch costs alone (CUDA graph, CUDA stream). 280 and 448 launches per token are [fmk]'s counts for")
print("   another setup, paired here with an assumed 2 us: an illustration, not a result from that paper.\n")

# 3. One more published pair of numbers, divided.
launches, seconds = 1_655_550, 3.3     # [ada]: Qwen2.5-1.5B under TensorRT-LLM, Nsight Systems profile
print("3. Launch cost per kernel in a profile of a small model [ada]")
print(f"   {launches:,} launches took about {seconds} s -> {seconds / launches * 1e6:.1f} us per launch")
