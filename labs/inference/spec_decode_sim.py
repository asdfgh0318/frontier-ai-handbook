"""Speculative decoding on a toy language model, checked against the paper.

Two "models" give a probability for each of 6 tokens: the target p (slow, correct)
and the draft q (fast, approximate). The rule from Leviathan et al. (Sec. 2.3):
  draw x from q; keep it with probability min(1, p(x)/q(x));
  if rejected, draw x again from norm(max(0, p - q)).
We check two claims by running it many times:
  1. the tokens it emits are distributed exactly like p (the output is unchanged)
  2. a round that drafts GAMMA tokens yields (1 - a^(GAMMA+1)) / (1 - a) tokens on
     average, where a is the average acceptance rate (the paper's Equation 1,
     which assumes acceptances are independent)

Both toy models ignore the context (the same p and q at every position); a real
model's p and q change with the text, so a real a varies from token to token.

Standard library only.   Run: python3 labs/inference/spec_decode_sim.py
"""
import random
from collections import Counter

random.seed(3)
TOKENS = list(range(6))
p = [0.40, 0.25, 0.15, 0.10, 0.07, 0.03]       # target distribution
q = [0.30, 0.30, 0.20, 0.10, 0.05, 0.05]       # draft distribution (close, not equal)
GAMMA = 4


def draw(dist):
    return random.choices(TOKENS, weights=dist)[0]


def adjusted():
    r = [max(0.0, pi - qi) for pi, qi in zip(p, q)]
    s = sum(r)
    return [x / s for x in r]


ADJ = adjusted()


def one_round():
    """Draft GAMMA tokens, verify them, return the tokens that are kept (1 .. GAMMA+1)."""
    drafts = [draw(q) for _ in range(GAMMA)]
    out = []
    for x in drafts:
        if random.random() < min(1.0, p[x] / q[x]):
            out.append(x)                       # accepted
        else:
            out.append(draw(ADJ))               # rejected: replace, stop
            return out, len(out) - 1
    out.append(draw(p))                         # all accepted: one bonus token from the target
    return out, GAMMA


R = 200_000
counts = Counter()
emitted = 0
accepted_total = 0
first = Counter()
for _ in range(R):
    toks, acc = one_round()
    emitted += len(toks)
    accepted_total += acc
    first[toks[0]] += 1
    counts.update(toks[:1])

alpha = sum(min(pi, qi) for pi, qi in zip(p, q))        # expected acceptance rate: sum of min(p, q)
print(f"alpha = sum of min(p, q) = {alpha:.3f}   (probability that one draft token is accepted)")
print(f"\nFirst emitted token over {R:,} rounds vs the target distribution p:")
print(f"{'token':>6} {'p':>8} {'observed':>9} {'draft q':>9}")
for t in TOKENS:
    print(f"{t:>6} {p[t]:>8.3f} {first[t] / R:>9.3f} {q[t]:>9.3f}")

mean_tokens = emitted / R
formula = (1 - alpha ** (GAMMA + 1)) / (1 - alpha)
print(f"\nGAMMA = {GAMMA} drafted tokens per round")
print(f"tokens per round, simulated:        {mean_tokens:.3f}")
print(f"tokens per round, Equation (1):     {formula:.3f}")
print("Plain decoding gives 1.000 token per target pass. Each round here costs one target pass (checking all drafts at once)")
print("plus GAMMA cheap draft passes.")
