"""Two autoscaling signals against the same traffic: request count vs token backlog.

One replica can read prompts (prefill) at PEAK tokens per second. Requests
arrive at a constant 12 per second for three minutes. In the middle minute a
quarter of them carry a long prompt (8,192 tokens instead of 512).

  signal A  requests arriving per second, the thing a generic autoscaler counts
  signal B  tokens waiting / PEAK = seconds of queue, compared with a share of the TTFT target
            (the rule the llm-d autoscaling docs describe)

PEAK, the arrival rate and the target are free parameters of this toy; no source
gives them. What is real is the ratio: an 8,192-token prompt is 16x the prefill
work of a 512-token one.

Standard library only.   Run: python3 labs/inference/autoscale_toy.py
"""
PEAK = 20_000          # prompt tokens one replica can prefill per second (free parameter)
RATE = 12              # requests per second, constant
SHORT, LONG = 512, 8192
TTFT_BUDGET_S = 2.0    # seconds of queue we tolerate before adding a replica


def tokens_arriving(second):
    """Prompt tokens arriving during this second. Every 4th request is long in the middle minute."""
    long_share = 0.25 if 60 <= second < 120 else 0.0
    n_long = int(RATE * long_share)
    return n_long * LONG + (RATE - n_long) * SHORT, n_long


print(f"one replica prefills {PEAK:,} tokens/s; {RATE} requests/s arrive throughout")
print(f"work per request: short {SHORT} tokens, long {LONG} tokens ({LONG // SHORT}x)\n")
for label, share in (("all short", 0.0), ("a quarter long", 0.25)):
    n_long = int(RATE * share)
    work = n_long * LONG + (RATE - n_long) * SHORT
    print(f"{label:>15}: {RATE} requests/s = {work:>6,} prompt tokens/s = {work / PEAK:.2f} replicas of prefill work")

print(f"\nOne replica, no scaling. Queue at the end of every 10th second:")
print(f"{'second':>7} {'requests/s (A)':>15} {'tokens waiting':>15} {'queue seconds (B)':>18}  note")
backlog = 0
first_breach = None
for s in range(180):
    arriving, _ = tokens_arriving(s)
    backlog = max(0, backlog + arriving - PEAK)
    wait = backlog / PEAK
    if wait > TTFT_BUDGET_S and first_breach is None:
        first_breach = s + 1
    if (s + 1) % 10 == 0:
        note = "over the TTFT budget" if wait > TTFT_BUDGET_S else ""
        print(f"{s + 1:>7} {RATE:>15} {backlog:>15,} {wait:>18.1f}  {note}")
print(f"\nSignal A never moved. Signal B crossed {TTFT_BUDGET_S:.0f} s of queue at second {first_breach}.")
print("After the long prompts stop (second 120) the queue drains at PEAK minus the short-prompt load.")
