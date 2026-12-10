#!/usr/bin/env python3
"""Lab: how large a score gap does chance alone produce between two agent harnesses?

Tier: laptop CPU. Standard library only. No network, no downloads. Deterministic (fixed seeds).
Takes about one minute on an i5-8350U (pure Python loops).
Run from the repository root:  python3 labs/harness/paired_eval.py

This is a SIMULATION. No real model or harness is measured. Two imaginary harnesses, A and B,
attempt the same N tasks, R rounds each. A task has its own difficulty (the probability that A
solves it in one attempt); B's probability is A's plus a fixed "true gap". An attempt passes or
fails at random with that probability, which is how a sampled model behaves on a task it can
sometimes solve.

Part 1 sets the true gap to zero and asks how big the measured gap looks anyway.
Part 2 runs the analysis a careful team would run (a paired sign-flip permutation test on the
per-task score differences) and counts how often it calls the result significant.

The benchmark sizes are the ones in Table 2 of the FreeHand paper (research/harness.md S27):
63 tasks x 5 rounds (Terminal-Bench 4), 105 x 3 (Agents' Last Exam), 600 x 2 (AutomationBench).
The paired design follows pi's eval README (S3/S4: "A pair contributes to pass-rate lift only when
both arms produce exactly one score", "One repetition cannot establish stability").
"""
import random


def task_diffs(n_tasks, rounds, gap, rng):
    """Per-task difference in pass rate, B minus A."""
    out = []
    for _ in range(n_tasks):
        pa = min(0.95, max(0.05, rng.betavariate(2, 2)))      # some tasks easy, some hard, most in between
        pb = min(1.0, max(0.0, pa + gap))
        a = sum(rng.random() < pa for _ in range(rounds)) / rounds
        b = sum(rng.random() < pb for _ in range(rounds)) / rounds
        out.append(b - a)
    return out


def sign_flip_p(diffs, rng, n_perm=300):
    """If A and B were the same, each task's difference would be as likely + as -. Flip signs at
    random many times and see how often the mean is at least as far from zero as the one observed."""
    observed = abs(sum(diffs)) / len(diffs)
    hits = 0
    for _ in range(n_perm):
        s = abs(sum(d if rng.random() < 0.5 else -d for d in diffs)) / len(diffs)
        hits += s >= observed - 1e-12
    return (hits + 1) / (n_perm + 1)


def chance_gap(n_tasks, rounds, experiments=1000, seed=11):
    rng = random.Random(seed)
    gaps = sorted(abs(sum(task_diffs(n_tasks, rounds, 0.0, rng))) / n_tasks * 100 for _ in range(experiments))
    return gaps[len(gaps) // 2], gaps[int(len(gaps) * 0.95)]


def detection_rate(n_tasks, rounds, gap, experiments=120, seed=3):
    rng = random.Random(seed)
    return sum(sign_flip_p(task_diffs(n_tasks, rounds, gap, rng), rng) < 0.05 for _ in range(experiments)) / experiments


def main():
    sizes = ((63, 1), (63, 5), (105, 3), (600, 2))
    print("Part 1. Two IDENTICAL harnesses. Measured gap in percentage points over 1000 simulated benchmarks.")
    print("%-7s %-7s %14s %22s" % ("tasks", "rounds", "typical gap", "1 run in 20 exceeds"))
    for n, r in sizes:
        med, p95 = chance_gap(n, r)
        print("%-7d %-7d %11.1f pp %19.1f pp" % (n, r, med, p95))

    print("\nPart 2. Share of 120 simulated benchmarks in which a paired sign-flip test reports p < 0.05.")
    print("%-7s %-7s %14s %14s %14s" % ("tasks", "rounds", "true gap 0", "true gap 3 pp", "true gap 5 pp"))
    for n, r in sizes:
        print("%-7d %-7d %14.2f %14.2f %14.2f" % (n, r, detection_rate(n, r, 0.0), detection_rate(n, r, 0.03), detection_rate(n, r, 0.05)))
    print("\n'true gap 0' is the false-alarm rate and should sit near 0.05.")
    print("The other columns are the chance that a real gap of that size is detected at all.")
    # Exercise 1 (complete): add a column for a true gap of 10 pp. At which benchmark size does
    # detection become close to certain?
    # Exercise 2 (write): replace the paired test by an UNPAIRED one (shuffle the labels A/B over all
    # task scores). Is it more or less likely to detect the 5 pp gap, and why?


if __name__ == "__main__":
    main()
