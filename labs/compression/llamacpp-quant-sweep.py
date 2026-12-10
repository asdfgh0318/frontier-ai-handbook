#!/usr/bin/env python3
"""Lab: quantize one GGUF to several types with llama.cpp and measure size and KL divergence to the original.

Tier: laptop CPU. UNTESTED: this driver was written from the llama.cpp READMEs (tools/quantize and
tools/perplexity) and has not been run, because llama.cpp is not built on the machine it was written on.
Standard library only. It runs llama.cpp programs YOU built; it downloads nothing itself.

You need, before running it:
  1. A llama.cpp build (see the llama.cpp README) giving llama-quantize and llama-perplexity.
  2. A small model as a BF16 or F16 GGUF. The quantize README converts one with
       python convert_hf_to_gguf.py --outfile model-bf16.gguf --outtype bf16 --remote <small-hf-model>
     Pick a model of well under 1 billion parameters so that everything fits and runs in minutes on 8 threads.
  3. A plain-text evaluation file. llama.cpp's convention is the Wikitext-2 test set
     (scripts/get-wikitext-2.sh in the llama.cpp repository). Use a short prefix of it on a CPU.

    python3 labs/compression/llamacpp-quant-sweep.py --bin ~/llama.cpp/build/bin \\
        --model model-bf16.gguf --text wiki.test.raw --types Q8_0 Q4_K_M Q3_K_M Q2_K IQ3_XXS

What it runs (documented in the READMEs):
  llama-quantize <in.gguf> <out.gguf> <TYPE> <threads>
  llama-perplexity -m <model> -f <text> --kl-divergence-base base.kld          (once, on the original)
  llama-perplexity -m <quantized> -f <text> --kl-divergence-base base.kld --kl-divergence
The flags -m and -f, and the program name llama-perplexity, are not quoted in the READMEs retrieved for this
handbook: check 'llama-perplexity --help' on your build and edit PERPLEXITY below if it differs.
The .kld logit file is large (the README says 11 GiB for LLaMA 2 on the full Wikitext-2 test set): with a small
model and a short text it is small, so keep the text short.
Pass --dry-run to print the commands without running them.
IQ types at low bit widths may need an importance matrix; see 'llama-quantize --help' and the quantize README.
"""
import argparse
import os
import re
import subprocess
import sys

PERPLEXITY = 'llama-perplexity'
QUANTIZE = 'llama-quantize'


def run(cmd, dry):
    print('$', ' '.join(cmd), flush=True)
    if dry:
        return ''
    p = subprocess.run(cmd, capture_output=True, text=True)
    out = p.stdout + p.stderr
    if p.returncode != 0:
        print(out[-2000:])
        sys.exit(f'command failed with exit code {p.returncode}')
    return out


def grab(out, label):
    """Find a 'label ... number' line in the --kl-divergence report; return the first number on it, or None."""
    for line in out.splitlines():
        if label.lower() in line.lower():
            m = re.search(r'(-?\d+\.\d+)', line)
            if m:
                return float(m.group(1))
    return None


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--bin', required=True, help='directory with llama-quantize and llama-perplexity')
    ap.add_argument('--model', required=True, help='BF16 or F16 GGUF to start from')
    ap.add_argument('--text', required=True, help='plain-text file for perplexity (a short prefix of wiki.test.raw)')
    ap.add_argument('--types', nargs='+', default=['Q8_0', 'Q4_K_M', 'Q3_K_M', 'Q2_K'])
    ap.add_argument('--threads', default='8')
    ap.add_argument('--outdir', default=os.path.join(os.path.dirname(os.path.abspath(__file__)), 'out'))
    ap.add_argument('--dry-run', action='store_true')
    a = ap.parse_args()
    os.makedirs(a.outdir, exist_ok=True)
    quant, ppl = os.path.join(a.bin, QUANTIZE), os.path.join(a.bin, PERPLEXITY)
    base_kld = os.path.join(a.outdir, 'base.kld')
    run([ppl, '-m', a.model, '-f', a.text, '--kl-divergence-base', base_kld], a.dry_run)
    rows = []
    base_size = os.path.getsize(a.model) if os.path.exists(a.model) else 0
    for t in a.types:
        outp = os.path.join(a.outdir, f'model-{t}.gguf')
        run([quant, a.model, outp, t, a.threads], a.dry_run)
        rep = run([ppl, '-m', outp, '-f', a.text, '--kl-divergence-base', base_kld, '--kl-divergence'], a.dry_run)
        size = os.path.getsize(outp) if os.path.exists(outp) else 0
        rows.append((t, size, grab(rep, 'Mean    KLD') or grab(rep, 'KLD'), grab(rep, 'Same top p')))
    print(f"\n{'type':<10} {'size MB':>9} {'x smaller':>10} {'mean KLD':>10} {'same top-1 %':>13}")
    for t, size, kld, top in rows:
        ratio = f'{base_size / size:.2f}' if size and base_size else '-'
        print(f"{t:<10} {size / 1e6:>9.1f} {ratio:>10} {kld if kld is not None else '-':>10} {top if top is not None else '-':>13}")
    print('\nParsing of the report is a best effort: if a column shows "-", read the full output above.')


if __name__ == '__main__':
    main()
