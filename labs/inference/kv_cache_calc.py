"""KV cache calculator: how many bytes does one token of context cost?

The formula is the one worked in Kwon et al. (PagedAttention, Sec. 3):
    bytes per token = 2 (key and value) x kv_width x layers x bytes per number
For OPT-13B the paper gives 2 x 5120 x 40 x 2 bytes = 800 KB per token.

Standard library only.   Run: python3 labs/inference/kv_cache_calc.py
Custom model:  python3 labs/inference/kv_cache_calc.py --hidden 4096 --layers 32 --bytes 2 --context 8192 --users 16
Take hidden size and layers from a model's config.json. If the model stores
fewer key/value numbers per token than the hidden size (some designs share
keys and values across heads), pass that width as --kv-width.
"""
import argparse


def per_token_bytes(kv_width, layers, bytes_per_number):
    return 2 * kv_width * layers * bytes_per_number


def fmt_bytes(n):
    for unit, size in (("GiB", 2**30), ("MiB", 2**20), ("KiB", 2**10)):
        if n >= size:
            return f"{n / size:.2f} {unit}"
    return f"{n:.0f} B"


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--hidden", type=int, default=5120, help="hidden size (default: OPT-13B)")
    ap.add_argument("--layers", type=int, default=40)
    ap.add_argument("--bytes", type=float, default=2, help="bytes per number: 2 = float16, 1 = int8, 0.5 = 4-bit")
    ap.add_argument("--kv-width", type=int, default=None, help="key/value numbers per token per layer (default: hidden)")
    ap.add_argument("--context", type=int, default=2048, help="tokens per request")
    ap.add_argument("--users", type=int, default=1, help="concurrent requests")
    ap.add_argument("--vram-gib", type=float, default=None, help="memory left for the cache, to see how many requests fit")
    a = ap.parse_args()

    kv_width = a.kv_width or a.hidden
    tok = per_token_bytes(kv_width, a.layers, a.bytes)
    print(f"bytes per token = 2 x {kv_width} x {a.layers} x {a.bytes:g} = {tok:,.0f} B ({tok / 1024:.0f} KiB)")
    req = tok * a.context
    print(f"one request of {a.context} tokens: {fmt_bytes(req)}")
    print(f"{a.users} concurrent requests: {fmt_bytes(req * a.users)}")
    if a.vram_gib:
        fit = int(a.vram_gib * 2**30 // req)
        print(f"with {a.vram_gib} GiB for the cache: {fit} requests of {a.context} tokens fit")

    # Check against the paper's worked example (default arguments).
    if (a.hidden, a.layers, a.bytes, a.context) == (5120, 40, 2, 2048) and a.kv_width is None:
        assert tok == 819200, tok     # the paper writes "800 KB"; 819,200 B / 1024 = 800
        print("\nmatches the paper: 800 KiB per token (819,200 B / 1024) and about 1.6 GB per 2048-token request")

    print("\ncontext length -> cache size for one request")
    for ctx in (512, 2048, 8192, 32768, 131072):
        print(f"  {ctx:>7} tokens: {fmt_bytes(tok * ctx):>10}")


if __name__ == "__main__":
    main()
