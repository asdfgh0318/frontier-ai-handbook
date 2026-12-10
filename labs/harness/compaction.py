#!/usr/bin/env python3
"""Lab: context compaction from scratch, and what it does to the prompt cache.

Tier: laptop CPU. Standard library only. No network, no downloads. Deterministic (fixed seed).
Run from the repository root:  python3 labs/harness/compaction.py

The trigger and the cut-point rule follow pi's coding agent (research/harness-src/pi/packages/
coding-agent/src/core/compaction/compaction.ts: shouldCompact, findCutPoint). The "prune old tool
results first, with no model call" step follows the description in Hermes Agent's docs
(research/harness-src/hermes/agent/AGENTS.md). The code is written from scratch.

NOT real: the transcript (generated from a seeded random number generator) and the summary (a fixed
size stub; a real harness asks a model to write it). The cache price ratio is a parameter you can
change; it is not any provider's price. Treat the numbers as a demonstration of mechanism.
"""
import random

WINDOW = 60_000          # a small window, so compaction happens within a short run
RESERVE = 16_384         # pi default: compact when context > window - reserve
KEEP_RECENT = 20_000     # pi default: keep about this many recent tokens verbatim
SUMMARY_TOKENS = 1_500   # stub: size of the summary the model would write
CACHED_PRICE = 0.1       # price of a cached input token relative to an uncached one (assumption)
TURNS = 90


def make_transcript(seed=7):
    """A coding session: each turn is assistant (tool call) + tool result (big and variable)."""
    rng = random.Random(seed)
    msgs = [{"role": "user", "tokens": 400, "kind": "task"}]
    for t in range(TURNS):
        msgs.append({"role": "assistant", "tokens": rng.randint(60, 300), "kind": "call"})
        msgs.append({"role": "toolResult", "tokens": int(rng.lognormvariate(7.0, 0.9)), "kind": "result", "turn": t})
        if t % 30 == 29:
            msgs.append({"role": "user", "tokens": 120, "kind": "followup"})
    return msgs


def should_compact(context_tokens, window=WINDOW, reserve=RESERVE):
    return context_tokens > window - reserve


def find_cut_point(msgs, keep_recent=KEEP_RECENT):
    """Walk back from the newest message adding sizes until keep_recent is reached; cut there,
    but never at a tool result (its tool call would be left behind)."""
    acc = 0
    cut = 0
    for i in range(len(msgs) - 1, -1, -1):
        acc += msgs[i]["tokens"]
        if acc >= keep_recent:
            cut = i
            break
    while cut < len(msgs) and msgs[cut]["role"] == "toolResult":
        cut += 1                      # move forward to the next valid cut point
    return cut


def prune_tool_results(msgs, protect_last=8, stub_tokens=30):
    """Hermes-style first pass: replace the bodies of old tool results by a stub. No model call."""
    out = []
    n = len(msgs)
    for i, m in enumerate(msgs):
        if m["role"] == "toolResult" and i < n - protect_last and m["tokens"] > stub_tokens:
            out.append({**m, "tokens": stub_tokens, "kind": "pruned"})
        else:
            out.append(m)
    return out


def total(msgs):
    return sum(m["tokens"] for m in msgs)


def run(policy):
    """Replay the session turn by turn. Returns the event log and the cost counters."""
    full = make_transcript()
    ctx = [full[0]]
    prev_sent = []                      # what the previous request contained (for prefix-cache accounting)
    events, uncached_cost, requests, overflow = [], 0.0, 0, None
    for m in full[1:]:
        ctx.append(m)
        if m["role"] == "toolResult":   # the request after a tool result is a model call
            size = total(ctx)
            if policy != "none" and should_compact(size):
                before = size
                if policy == "prune-then-summarise":
                    ctx = prune_tool_results(ctx)
                    if should_compact(total(ctx)):
                        kind = "prune+summary"
                    else:
                        kind = "prune only"
                else:
                    kind = "summary"
                if kind != "prune only":
                    cut = find_cut_point(ctx)
                    ctx = [{"role": "user", "tokens": SUMMARY_TOKENS, "kind": "summary"}] + ctx[cut:]
                events.append((requests + 1, kind, before, total(ctx)))
                size = total(ctx)
            if size > WINDOW and overflow is None:
                overflow = requests + 1
            # prefix cache: the longest common prefix with the previous request is cached
            common = 0
            for a, b in zip(prev_sent, ctx):
                if a is b:
                    common += a["tokens"]
                else:
                    break
            uncached_cost += common * CACHED_PRICE + (size - common)
            prev_sent = list(ctx)
            requests += 1
    return {"events": events, "cost": uncached_cost, "requests": requests, "overflow": overflow, "final": total(ctx)}


def main():
    print("window %d, reserve %d (compact above %d), keep recent %d, summary stub %d, cached price x%.2f"
          % (WINDOW, RESERVE, WINDOW - RESERVE, KEEP_RECENT, SUMMARY_TOKENS, CACHED_PRICE))
    for policy in ("none", "summary", "prune-then-summarise"):
        r = run(policy)
        print("\n== policy: %s" % policy)
        for req, kind, before, after in r["events"]:
            print("  request %3d  %-13s %6d -> %6d tokens" % (req, kind, before, after))
        if not r["events"]:
            print("  (no compaction)")
        if r["overflow"]:
            print("  context passed the window at request %d: a real run would fail here" % r["overflow"])
        print("  requests %d, final context %d, input cost %.0f token-equivalents (cache-aware)"
              % (r["requests"], r["final"], r["cost"]))
    print("\nNote: the cut point is never a tool result, so a kept tool result always keeps the call before it.")
    m = make_transcript()
    cut = find_cut_point(m)
    print("Example: with the full %d-message transcript the cut lands on message %d (%s)." % (len(m), cut, m[cut]["role"]))


if __name__ == "__main__":
    main()
