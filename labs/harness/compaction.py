#!/usr/bin/env python3
"""Lab: three documented compaction policies replayed on one synthetic session.

Tier: laptop CPU. Standard library only. No network, no downloads. Deterministic (fixed seed).
Run from the repository root:  python3 labs/harness/compaction.py

The trigger rules and constants are taken from the three projects' own documentation, as quoted in
research/harness.md (S15 pi, S19 DeepSeek Harness, S20 Hermes Agent):

  pi        compact when  context > W - 16384 ; keep about the newest 20000 tokens ; never cut at a tool result
  dsh       compact when  context > floor(min(0.8 W, W - O - 65536)) ; first trim tool results over
            8192 characters to their first 4096 + last 1024 ; summarise only if that was not enough ;
            keep the newest 16% of (W - O)
  hermes    compact when  context > 0.5 W ; first replace old tool results over 200 characters by a
            one-line stub ; then summarise the middle ; keep a tail of 0.2 x threshold tokens ;
            summary budget = 20% of the summarised content, at least 2000, at most min(0.05 W, 12000)

W is the model's context window in tokens, O the output cap of a request.

What is NOT real: the session (random message sizes from a seeded generator), the summaries (a
block of the stated size; a real harness asks a model to write it), the token counts (characters / 4)
and the cache price (CACHED_PRICE is a parameter, not a provider's price list). The code is written
from scratch from the documented rules and has not been compared with the projects' implementations.
Read the output as "how these rules behave", not as a benchmark of the three harnesses.
"""
import math, random

W = 200_000              # context window (the size Hermes' docs use in their worked example)
O = 16_000               # output cap per request (matters only for the dsh rule)
TURNS = 400              # one turn = an assistant tool call + its tool result
SUMMARY_DEFAULT = 2_000  # assumed size of a pi / dsh summary (their docs fix no number)
CACHED_PRICE = 0.1       # assumed price of a cached input token relative to a fresh one
N_FACTS = 20             # exact identifiers planted in tool results, to see which ones survive
SEED = 7


# ---------------------------------------------------------------- triggers, straight from the docs
def pi_trigger(w):            return w - 16_384
def dsh_trigger(w, o):        return math.floor(min(w * 0.8, w - o - 65_536))
def hermes_trigger(w):        return int(w * 0.5)


# ---------------------------------------------------------------- a synthetic session
def make_session():
    rng = random.Random(SEED)
    msgs = [{"role": "system", "tok": 1_500}, {"role": "user", "tok": 300}]
    fact_turns = set(range(10, TURNS, TURNS // N_FACTS))          # every 20th turn carries an identifier
    for t in range(TURNS):
        msgs.append({"role": "assistant", "tok": rng.randint(40, 250)})
        size = int(min(30_000, rng.lognormvariate(6.6, 1.0)))      # most results small, a few huge
        m = {"role": "tool", "tok": max(20, size)}
        if t in fact_turns:
            m["fact"] = "F%02d" % len([x for x in msgs if "fact" in x])
            m["fact_pos"] = rng.random()                           # where in the output the identifier sits
        msgs.append(m)
    return msgs


def total(ctx):
    return sum(m["tok"] for m in ctx)


def cut_for_tail(ctx, keep_tokens, first=0):
    """Index where the kept tail starts: walk back from the newest message until keep_tokens are
    collected, then move forward so the tail never starts with a tool result (pi's rule: a cut at a
    tool result would separate it from the call that produced it)."""
    acc, cut = 0, first
    for i in range(len(ctx) - 1, first - 1, -1):
        acc += ctx[i]["tok"]
        if acc >= keep_tokens:
            cut = i
            break
    while cut < len(ctx) and ctx[cut]["role"] == "tool":
        cut += 1
    return cut


def summary(tok, old):
    return {"role": "summary", "tok": tok, "facts_lost": [m["fact"] for m in old if "fact" in m]}


# ---------------------------------------------------------------- the three policies
def compact_pi(ctx):
    cut = cut_for_tail(ctx, 20_000, first=1)
    return [ctx[0], summary(SUMMARY_DEFAULT, ctx[1:cut])] + ctx[cut:], "summary"


def compact_dsh(ctx):
    trimmed = []
    for m in ctx:
        if m["role"] == "tool" and m["tok"] * 4 > 8_192 and not m.get("trimmed"):
            n = dict(m, tok=(4_096 + 1_024) // 4 + 10, trimmed=True)
            # the identifier survives only if it sat in the kept head or tail of the output
            if "fact" in m and not (m["fact_pos"] < 4_096 / (m["tok"] * 4) or m["fact_pos"] > 1 - 1_024 / (m["tok"] * 4)):
                del n["fact"]
            trimmed.append(n)
        else:
            trimmed.append(m)
    if total(trimmed) <= dsh_trigger(W, O):
        return trimmed, "trim only"
    cut = cut_for_tail(trimmed, int(0.16 * (W - O)), first=1)
    return [trimmed[0], summary(SUMMARY_DEFAULT, trimmed[1:cut])] + trimmed[cut:], "trim+summary"


def compact_hermes(ctx):
    threshold = hermes_trigger(W)
    tail_at = cut_for_tail(ctx, int(threshold * 0.20), first=3)
    pruned = []
    for i, m in enumerate(ctx):
        if m["role"] == "tool" and i < tail_at and m["tok"] * 4 > 200:
            n = dict(m, tok=12)                                   # "[Old tool output cleared to save context space]"
            n.pop("fact", None)
            pruned.append(n)
        else:
            pruned.append(m)
    budget = min(max(int(total(ctx[3:tail_at]) * 0.20), 2_000), min(int(W * 0.05), 12_000))
    return pruned[:3] + [summary(budget, ctx[3:tail_at])] + pruned[tail_at:], "prune+summary"


POLICIES = {
    "none":   (lambda: W + 1, None),
    "pi":     (lambda: pi_trigger(W), compact_pi),
    "dsh":    (lambda: dsh_trigger(W, O), compact_dsh),
    "hermes": (lambda: hermes_trigger(W), compact_hermes),
}


def replay(name):
    trigger, compact = POLICIES[name]
    session = make_session()
    ctx, prev = session[:2], []
    events, cost, fresh_total, requests, failed_at, ctx_sum = [], 0.0, 0, 0, None, 0
    for m in session[2:]:
        ctx.append(m)
        if m["role"] != "tool":
            continue
        size = total(ctx)                                          # a model request follows every tool result
        if compact and size > trigger():
            before = size
            ctx, kind = compact(ctx)
            size = total(ctx)
            events.append((requests + 1, kind, before, size))
        if size > W:
            failed_at = requests + 1
            break
        same = 0                                                   # provider cache: the unchanged prefix is cheap
        for a, b in zip(prev, ctx):
            if a is not b:
                break
            same += a["tok"]
        cost += same * CACHED_PRICE + (size - same)
        fresh_total += size - same
        prev = list(ctx)
        requests += 1
        ctx_sum += size
    kept = sorted(m["fact"] for m in ctx if "fact" in m)
    return {"events": events, "cost": cost, "requests": requests, "failed_at": failed_at,
            "mean_ctx": ctx_sum / max(1, requests), "facts": kept, "fresh": fresh_total}


def main():
    print("1. When does each rule fire? (tokens)")
    print("%-22s %10s %10s %10s" % ("window W, output cap O", "pi", "dsh", "hermes"))
    for w, o in ((128_000, 8_000), (200_000, 16_000), (400_000, 32_000), (1_000_000, 32_000)):
        print("%-22s %10d %10d %10d" % ("%d, %d" % (w, o), pi_trigger(w), dsh_trigger(w, o), hermes_trigger(w)))

    s = make_session()
    print("\n2. One session replayed under each rule: W = %d, O = %d, %d turns, %d tokens if nothing is ever removed"
          % (W, O, TURNS, total(s)))
    print("%-7s %9s %12s %10s %14s %16s %s" % ("policy", "requests", "compactions", "mean ctx", "fresh tokens", "cost (cache-aware)", "identifiers still in context"))
    for name in POLICIES:
        r = replay(name)
        note = "FAILED at request %d: context > window" % r["failed_at"] if r["failed_at"] else "%d of %d" % (len(r["facts"]), N_FACTS)
        print("%-7s %9d %12d %10d %14d %16.0f   %s" % (name, r["requests"], len(r["events"]), r["mean_ctx"], r["fresh"], r["cost"], note))

    print("\n3. The first three compactions of each policy (request, what happened, tokens before -> after)")
    for name in ("pi", "dsh", "hermes"):
        for req, kind, before, after in replay(name)["events"][:3]:
            print("  %-7s request %3d  %-13s %7d -> %7d" % (name, req, kind, before, after))

    print("\n'fresh tokens' are input tokens that could not come from the provider's prefix cache.")
    print("'cost' counts a cached token as %.1f and a fresh one as 1.0 (an assumed ratio)." % CACHED_PRICE)
    # Exercise 1 (complete): add a policy "anchor" = pi, but the summary also lists every identifier
    # from the messages it replaces (cost: 15 tokens each). How many identifiers survive, at what cost?
    # Exercise 2 (write): set W = 1_000_000 and TURNS = 2000. Which policy compacts first, and why
    # is it a different one than at W = 128_000? (Part 1 of the output already tells you.)


if __name__ == "__main__":
    main()
