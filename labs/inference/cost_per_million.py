"""Cost per million output tokens: renting a GPU vs paying an API.

Seller side:   cost per million tokens = (GPU price per hour / tokens served per hour) x 1,000,000
where "tokens served per hour" is tokens per second ACROSS ALL REQUESTS at the batch size
you actually run, times 3600, times the fraction of the hour the GPU is busy.
This formula is plain arithmetic, not taken from a source.

Buyer side: MiniMax's pay-as-you-go page lists, per million tokens, MiniMax-M4 at $0.80 input,
$3.10 output, $0.05 cache read (platform.minimax.io/docs/guides/pricing-paygo, read 2026-12-10).

YOU supply the GPU price and the measured speed: no GPU price was retrieved for this handbook.
The default numbers below are placeholders to show the arithmetic. They are not a quote and not
a measurement.

Standard library only.
Run: python3 labs/inference/cost_per_million.py
Real inputs: python3 labs/inference/cost_per_million.py --gpu-usd-hour 1.50 --tok-s 900 --busy 0.5
"""
import argparse

ap = argparse.ArgumentParser()
ap.add_argument("--gpu-usd-hour", type=float, default=2.00, help="what you pay per hour for the GPU (placeholder default)")
ap.add_argument("--tok-s", type=float, default=1000.0, help="output tokens per second summed over all requests (placeholder default)")
ap.add_argument("--busy", type=float, default=0.6, help="fraction of the hour the GPU is serving requests")
ap.add_argument("--api-usd-per-m", type=float, default=3.10, help="API price per million output tokens to compare with (default: MiniMax-M4 output)")
a = ap.parse_args()

tokens_per_hour = a.tok_s * 3600 * a.busy
own = a.gpu_usd_hour / tokens_per_hour * 1e6
print(f"GPU ${a.gpu_usd_hour:.2f}/h, {a.tok_s:.0f} tokens/s across requests, busy {a.busy:.0%}")
print(f"tokens served per hour: {tokens_per_hour:,.0f}")
print(f"your cost: ${own:.2f} per million output tokens")
print(f"API price: ${a.api_usd_per_m:.2f} per million output tokens")
print()
for busy in (0.1, 0.25, 0.5, 0.75, 1.0):
    c = a.gpu_usd_hour / (a.tok_s * 3600 * busy) * 1e6
    print(f"  busy {busy:>4.0%}: ${c:>7.2f} per million  ({'cheaper' if c < a.api_usd_per_m else 'dearer'} than the API)")
breakeven = a.gpu_usd_hour / (a.tok_s * 3600 * a.api_usd_per_m / 1e6)
print(f"\nBreak-even: at these inputs the GPU must be busy {breakeven:.0%} of the time to match the API price"
      if breakeven <= 1 else "\nAt these inputs the GPU cannot match the API price even when fully busy")
