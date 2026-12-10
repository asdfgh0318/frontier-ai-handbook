"""Cost per million tokens: what a rented GPU node has to earn.

Seller's arithmetic (derived on the page, not taken from a source):

    tokens per hour      = tokens per second (summed over all requests) x 3600 x busy fraction
    cost per million     = node price per hour / tokens per hour x 1,000,000

The defaults are two published numbers from different sources, combined by this handbook:
  - throughput: Llama-70B on 8 H100s, SGLang, 65,536 ShareGPT prompts: 19,170 total tokens/s,
    of which 7,387 output tokens/s (Hazy Research, 2025-09-28, Table 4)
  - price: H100 SXM 80 GB at $4.39 per GPU-hour (RunPod pricing page, list price read 2026-12-10)
The result is a FLOOR: an offline run with a full queue and no latency target.

For scale, an API price sheet read the same day (a different model, so not a like-for-like
comparison): MiniMax-M3.1-Flash $0.15 input / $0.60 output per million tokens.

Standard library only.
Run:          python3 labs/inference/cost_per_million.py
Your numbers: python3 labs/inference/cost_per_million.py --gpus 1 --gpu-usd-hour 2.69 --tok-s 2500 --out-tok-s 900
"""
import argparse

ap = argparse.ArgumentParser()
ap.add_argument("--gpus", type=int, default=8)
ap.add_argument("--gpu-usd-hour", type=float, default=4.39, help="price per GPU per hour")
ap.add_argument("--tok-s", type=float, default=19170.0, help="total tokens per second (input + output), all requests")
ap.add_argument("--out-tok-s", type=float, default=7387.0, help="output tokens per second, all requests")
ap.add_argument("--api-out-usd", type=float, default=0.60, help="an API output price per million tokens, for scale")
a = ap.parse_args()

node = a.gpus * a.gpu_usd_hour
print(f"node: {a.gpus} GPUs x ${a.gpu_usd_hour:.2f} = ${node:.2f} per hour")
print(f"throughput when busy: {a.tok_s:,.0f} total tokens/s, {a.out_tok_s:,.0f} output tokens/s\n")
print(f"{'busy':>5} {'M tokens/hour':>14} {'$ per M total':>14} {'$ per M output':>15}")
for busy in (1.0, 0.75, 0.5, 0.25, 0.1):
    total = a.tok_s * 3600 * busy / 1e6
    out = a.out_tok_s * 3600 * busy / 1e6
    print(f"{busy:>5.0%} {total:>14.1f} {node / total:>14.2f} {node / out:>15.2f}")

breakeven = node / (a.out_tok_s * 3600 / 1e6) / a.api_out_usd
print(f"\nIf input were free and output sold at ${a.api_out_usd:.2f} per million, the node would have to be busy")
print(f"{breakeven:.0%} of the time just to pay its rent." if breakeven <= 1 else
      f"more than all of the time ({breakeven:.0%}): at that price this node cannot pay its rent.")
