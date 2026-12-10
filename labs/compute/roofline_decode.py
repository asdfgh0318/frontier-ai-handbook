"""Lab: how fast can a chip decode, and does the model fit?  (laptop CPU, pure Python)

Run from the repository root:   python3 labs/compute/roofline_decode.py

No packages, no downloads. The hardware numbers are peak figures copied from the
sources listed in chapters/compute/02-memory-and-bandwidth.html. They are
specifications, not measurements.

The model: to produce one token a decoder reads every weight from device memory once,
so   time per token >= weight bytes / memory bandwidth.
"""

# name: (memory in bytes, bandwidth in bytes per second, where the numbers come from)
CHIPS = {
    "G4 (RTX PRO 6000)": (96e9, 1.597e12, "Compute Engine G4 row: 96 GB GDDR7, 1.597 TBps"),
    "H100":              (80e9, 3.35e12,  "Compute Engine H100 row: 80 GB HBM3, 3.35 TBps"),
    # v6e: 31.25 GiB is the user-allocatable HBM that tpu-info and JAX report (of 32 GiB physical)
    "TPU v6e (1 chip)":  (31.25 * 2**30, 1638e9, "Cloud TPU v6e: 31.25 GiB usable, 1638 GBps"),
}

BYTES_PER_WEIGHT = {"bf16": 2.0, "int8": 1.0, "4-bit": 0.5}

MODELS = [("1B", 1e9), ("8B", 8e9), ("32B", 32e9), ("70B", 70e9)]

print("Scaling Book worked example: 200e9 bf16 parameters over 32 chips, 1.6e12 B/s each")
per_chip = 2 * 200e9 / 32
print(f"  {per_chip/1e9:.1f} GB per chip -> at least {per_chip / 1.6e12 * 1e3:.1f} ms per sampling step\n")

for fmt, b in BYTES_PER_WEIGHT.items():
    print(f"=== weights stored as {fmt} ({b} bytes each) ===")
    print(f"{'model':>6} {'weights':>9} | " + " | ".join(f"{n:^26}" for n in CHIPS))
    for mname, params in MODELS:
        size = params * b
        cells = []
        for name, (mem, bw, _) in CHIPS.items():
            if size > mem:
                cells.append(f"{'does not fit':^26}")
            else:
                ms = size / bw * 1e3
                cells.append(f"{ms:7.2f} ms  {1e3 / ms:7.0f} tok/s")
        print(f"{mname:>6} {size / 1e9:7.1f} GB | " + " | ".join(cells))
    print()

print("Caveats: 'fits' ignores the KV cache, activations and the runtime (all need memory too);")
print("tok/s is an upper bound for one sequence at batch size 1, not a measurement.")
