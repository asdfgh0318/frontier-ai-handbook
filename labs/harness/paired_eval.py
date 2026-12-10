#!/usr/bin/env python3
"""Lab: how often does a small benchmark lie about which harness is better?

Tier: laptop CPU. Standard library only. Deterministic (fixed seeds). Runs in about a minute.
Run from the repository root:  python3 labs/harness/paired_eval.py

This is a SIMULATION, not a measurement of any real harness. Two imaginary harnesses, A and B, attempt
the same N tasks, R times each. Each task has its own difficulty (a pass probability for A) and B
differs from A by a fixed true gap in pass probability. We then run the analysis a careful team would
run, a paired sign-flip permutation test on per-task mean score differences, and count how often it
reports p < 0.05 over many simulated experiments.

What to look for: with a true gap of 0, the test should report "significant" about 5% of the time. With a
real but small gap and a small benchmark, it misses it most of the time. Repetitions help only up to a
point because the tasks, not the attempts, are the sample. The paired design follows the idea in pi's
eval README ("A pair contributes to pass-rate lift only when both arms produce exactly one score";
"One repetition cannot establish stability"), research/harness.md section S7.
"""
import random


def simulate(n_tasks, reps, gap, rng):
    diffs = []
    for _ in range(n_tasks):
        base = min(0.95, max(0.05, rng.betavariate(2, 2)))     # task difficulty: some easy, some hard
        pa = base
        pb = min(1.0, max(0.0, base + gap))
        a = sum(rng.random() < pa for _ in range(reps)) / reps
        b = sum(rng.random() < pb for _ in range(reps)) / reps
        diffs.append(b - a)
    return diffs


def sign_flip_p(diffs, rng, n_perm=1000):
    observed = abs(sum(diffs) / len(diffs))
    count = 0
    for _ in range(n_perm):
        s = sum(d if rng.random() < 0.5 else -d for d in diffs) / len(diffs)
        if abs(s) >= observed - 1e-12:
            count += 1
    return (count + 1) / (n_perm + 1)


def rate(n_tasks, reps, gap, experiments=300, seed=1):
    rng = random.Random(seed)
    hits = 0
    for _ in range(experiments):
        d = simulate(n_tasks, reps, gap, rng)
        if sign_flip_p(d, rng) < 0.05:
            hits += 1
    return hits / experiments


def main():
    print("share of 300 simulated experiments with p < 0.05 (paired sign-flip test)")
    print("%-8s %-6s %-14s %-14s" % ("tasks", "reps", "true gap 0.00", "true gap 0.05"))
    for n, r in ((20, 1), (20, 5), (60, 1), (60, 5), (200, 1)):
        print("%-8d %-6d %-14.2f %-14.2f" % (n, r, rate(n, r, 0.0), rate(n, r, 0.05)))
    print("\nColumn 3 is the false-alarm rate (should be near 0.05); column 4 is the power to see a 5-point gap.")


if __name__ == "__main__":
    main()
