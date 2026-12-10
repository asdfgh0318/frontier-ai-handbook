"""Prefill speed, decode speed and thread count with llama.cpp's own benchmark.

This is a driver around `llama-bench`, a program YOU build from llama.cpp. It
runs the benchmark for several thread counts and prints prompt-processing (pp)
and text-generation (tg) speed side by side.

UNTESTED against a real llama-bench: llama.cpp is not built on the machine this
was written on, and model files are larger than the handbook's download limit.
What was run is the parser, against the sample table in llama.cpp's
tools/llama-bench/README.md:

    python3 labs/inference/llamacpp_bench.py --selftest

To run it for real:
  1. Build llama.cpp (docs/build.md):   cmake -B build && cmake --build build --config Release
  2. Get a small GGUF model file. The README's quick start uses ggml-org/Qwen3.5-0.8B-GGUF;
     browse hf.co/models?library=gguf for others. Check the file size before you download.
  3. python3 labs/inference/llamacpp_bench.py --bench ~/llama.cpp/build/bin/llama-bench --model model.gguf

Standard library only. It downloads nothing and writes nothing.
"""
import argparse
import re
import subprocess
import sys

ROW = re.compile(r"\|\s*(pp|tg)\s+(\d+)\s*\|\s*([0-9.]+)\s*±")

SAMPLE = """
| model                          |       size |     params | backend    | ngl | test       |              t/s |
| ------------------------------ | ---------: | ---------: | ---------- | --: | ---------- | ---------------: |
| llama 7B mostly Q4_0           |   3.56 GiB |     6.74 B | CUDA       |  -1 | tg 128     |    132.19 ± 0.55 |
| llama 7B mostly Q4_0           |   3.56 GiB |     6.74 B | CUDA       |  -1 |       1024 | pp 1024    |   2498.61 ± 13.58 |
"""


def parse(text):
    """Return {'pp': tokens/s, 'tg': tokens/s} from llama-bench's markdown table."""
    out = {}
    for kind, _n, speed in ROW.findall(text):
        out[kind] = float(speed)
    return out


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--bench", help="path to the llama-bench program")
    ap.add_argument("--model", help="path to a .gguf file")
    ap.add_argument("--threads", default="1,2,4,8", help="thread counts to try")
    ap.add_argument("--selftest", action="store_true", help="parse the README's sample rows and exit")
    a = ap.parse_args()

    if a.selftest:
        got = parse(SAMPLE)
        assert got == {"tg": 132.19, "pp": 2498.61}, got
        print("parser ok on the README sample (a 7B model on a CUDA GPU, not this laptop):")
        print(f"  prompt processing {got['pp']:.0f} tokens/s, generation {got['tg']:.0f} tokens/s, ratio {got['pp'] / got['tg']:.0f}x")
        return
    if not (a.bench and a.model):
        sys.exit("give --bench and --model, or --selftest (see the top of this file)")

    print(f"{'threads':>8} {'pp 512, tokens/s':>18} {'tg 64, tokens/s':>17} {'pp / tg':>8}")
    for t in a.threads.split(","):
        r = subprocess.run([a.bench, "-m", a.model, "-p", "512", "-n", "64", "-t", t],
                           capture_output=True, text=True)
        got = parse(r.stdout)
        if "pp" not in got or "tg" not in got:
            sys.exit("could not read llama-bench's table; its output was:\n" + r.stdout + r.stderr)
        print(f"{t:>8} {got['pp']:>18.1f} {got['tg']:>17.1f} {got['pp'] / got['tg']:>7.1f}x")
    print("\nllama.cpp's performance notes say to set threads to the number of PHYSICAL cores.")
    print("`lscpu` shows them as 'Core(s) per socket'; more threads than that can be slower.")


if __name__ == "__main__":
    main()
