"""A token-budget scheduler in 60 lines: why one knob trades first-token time against smoothness.

vLLM's scheduler (docs/design/arch_overview.md) fills a budget of
`max_num_batched_tokens` at every step. Decodes are served first, one token
each; whatever is left of the budget goes to prompts that are still being read
(prefill), in chunks. This script implements exactly that rule.

The TIME MODEL is a toy, chosen only to make the trade visible:
    one step takes  FIXED_MS + PER_TOKEN_MS x (tokens processed in the step)
FIXED_MS stands for reading the weights once; PER_TOKEN_MS for the arithmetic
of each prompt or output token. The milliseconds it prints are not a
prediction for any real server.

Workload: 4 requests are already generating. At time 0 a request with a
6,000-token prompt arrives. We report, for several budgets:
    TTFT  time until the new request has read its whole prompt and emits its first token
    ITL   the longest gap between two tokens that the 4 running requests see meanwhile

Standard library only.   Run: python3 labs/inference/token_budget_sim.py
"""
FIXED_MS = 20.0
PER_TOKEN_MS = 0.02
RUNNING = 4            # requests in the decode phase
PROMPT = 6000          # prompt tokens of the request that arrives


def simulate(budget):
    clock = 0.0
    left = PROMPT                     # prompt tokens not yet computed
    worst_gap = 0.0
    steps = 0
    while left > 0:
        decode_tokens = RUNNING                      # decodes first: one token each
        chunk = min(left, budget - decode_tokens)    # the rest of the budget is one prefill chunk
        step_ms = FIXED_MS + PER_TOKEN_MS * (decode_tokens + chunk)
        clock += step_ms
        worst_gap = max(worst_gap, step_ms)          # each running request got one token this step
        left -= chunk
        steps += 1
    return steps, clock, worst_gap


print(f"{RUNNING} requests decoding, one new request with a {PROMPT}-token prompt")
print(f"toy time model: step = {FIXED_MS:.0f} ms + {PER_TOKEN_MS} ms per token in the step\n")
print(f"{'budget':>7} {'prefill steps':>14} {'TTFT of new request':>20} {'worst ITL of the others':>24}")
for budget in (256, 1024, 2048, 8192):
    steps, ttft, gap = simulate(budget)
    print(f"{budget:>7} {steps:>14} {ttft:>17.0f} ms {gap:>21.0f} ms")
idle_gap = FIXED_MS + PER_TOKEN_MS * RUNNING
print(f"\nWith no prompt in the queue a step takes {idle_gap:.2f} ms, so that is the ITL the four requests had before.")
print("A small budget keeps their gaps short and makes the newcomer wait; a large budget does the opposite.")
