"""Lab: the three budgets of an accelerator, on paper.  (laptop CPU, pure Python)

Run from the repository root:
    python3 labs/compute/roofline_decode.py

No packages, no downloads, writes nothing. Every hardware number is a published peak
specification (sources in chapters/compute/02-three-budgets.html). Nothing here is a
measurement: the output is a set of bounds that a real system cannot beat.

Model of one matrix multiply in a transformer layer, for a batch of B tokens and a
weight matrix of D x F numbers stored in `wbytes` bytes each:
    FLOPs          = 2 * B * D * F
    bytes to load  = wbytes * D * F          (the weights; the activations are small next to them)
    time          >= max(FLOPs / peak FLOPs per second, bytes / memory bandwidth)
"""

# name: (device memory in bytes, memory bandwidth in bytes/s, peak bf16 FLOPs/s)
CHIPS = {
    # Colab release note 2026-03-25: 96 GB, 960 BF16 TFLOPs; NVIDIA spec table: 1597 GB/s
    "G4": (96e9, 1.597e12, 960e12),
    # NVIDIA spec table: 80 GB, 3.35 TB/s; Scaling Book: 990e12 dense bf16 FLOPs/s
    "H100": (80e9, 3.35e12, 990e12),
    # Cloud TPU v6e page: 31.25 GiB usable of 32, 1638 GBps, 918 TFLOPs
    "v6e-1": (31.25 * 2**30, 1.638e12, 918e12),
}

print("1. Scaling Book worked example: 200e9 bf16 parameters on 32 chips at 1.6e12 bytes/s each")
per_chip = 2 * 200e9 / 32
print(f"   {per_chip / 1e9:.1f} GB per chip, so one sampling step takes at least {per_chip / 1.6e12 * 1e3:.1f} ms\n")

print("2. Critical intensity = peak FLOPs/s divided by bandwidth (FLOPs the chip can do per byte it can load)")
for name, (_, bw, fl) in CHIPS.items():
    print(f"   {name:>6}: {fl:.3g} / {bw:.4g} = {fl / bw:5.0f} FLOPs per byte")

print("\n3. One step of a model with 8e9 weights, as the batch of tokens grows (weights in bf16, 2 bytes each)")
PARAMS = 8e9
print(f"   {'batch':>6} | " + " | ".join(f"{n + ': ms/step  bound':^28}" for n in CHIPS))
for B in (1, 16, 128, 295, 512, 601, 1024, 4096):
    cells = []
    for name, (_, bw, fl) in CHIPS.items():
        t_math = 2 * B * PARAMS / fl
        t_comms = 2 * PARAMS / bw
        bound = "compute" if t_math > t_comms else "bandwidth"
        cells.append(f"{max(t_math, t_comms) * 1e3:10.2f}  {bound:<10}      ")
    print(f"   {B:>6} | " + " | ".join(cells))

print("\n4. Tokens per second per step = batch / time: what batching buys (same model)")
print(f"   {'batch':>6} | " + " | ".join(f"{n:^12}" for n in CHIPS))
for B in (1, 16, 128, 512, 1024, 4096):
    row = []
    for name, (_, bw, fl) in CHIPS.items():
        t = max(2 * B * PARAMS / fl, 2 * PARAMS / bw)
        row.append(f"{B / t:12,.0f}")
    print(f"   {B:>6} | " + " | ".join(row))

print("\n5. Does it fit, and the floor on one-stream decode time (batch 1): weight bytes / bandwidth")
MODELS = [("70 GB (the thread's model)", 70e9), ("35 GB", 35e9), ("14 GB (after compression)", 14e9), ("4 GB", 4e9)]
print(f"   {'weights':<28} | " + " | ".join(f"{n:^24}" for n in CHIPS))
for label, size in MODELS:
    cells = []
    for name, (mem, bw, _) in CHIPS.items():
        if size > mem:
            cells.append(f"{'does not fit':^24}")
        else:
            ms = size / bw * 1e3
            cells.append(f"{ms:7.2f} ms {1e3 / ms:6.0f} tok/s  ")
    print(f"   {label:<28} | " + " | ".join(cells))

print("\n   'Fits' compares weight bytes with device memory only. The KV cache, the activations and")
print("   the runtime need memory too, so a model that just fits here does not fit in practice.")
