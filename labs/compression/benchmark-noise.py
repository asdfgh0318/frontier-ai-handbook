#!/usr/bin/env python3
"""Lab: how much of a benchmark difference between two quantized models is luck?

Tier: laptop CPU. Runtime: about half a minute. Standard library only. Downloads nothing.
Run from the repository root:   python3 labs/compression/benchmark-noise.py

A benchmark with n tasks, each passed or failed, is n coin flips. This script simulates that and nothing else.
Sizes are taken from the card of the Qwen4-35B-A3B GSQ-RCO release: Terminal-Bench 2.1 has 89 tasks and
DeepSWE 1.1 has 113, each run with one seed; the base model scored 61.8 and 62.8 on them.

Simplifying assumption, stated once: every task is passed independently with the same probability p. Real
tasks differ in difficulty and two models are run on the SAME tasks, which makes the difference between two
models somewhat less noisy than this simulation says. Treat the numbers as the right order of magnitude.
"""
import math
import random

rnd = random.Random(7)
TRIALS = 20000


def run(n, p):
    """Score in points (0-100) of one benchmark run: n independent tasks with pass probability p."""
    return 100.0 * sum(rnd.random() < p for _ in range(n)) / n


def sd(xs):
    m = sum(xs) / len(xs)
    return math.sqrt(sum((x - m) ** 2 for x in xs) / (len(xs) - 1))


print('Part 1. One model, one benchmark, run again and again (true pass rate 61.8%)')
print('  %6s | %10s %12s | %s' % ('tasks', 'simulated', 'formula', 'middle 95% of scores'))
for n in (89, 113, 300, 1000, 10000):
    xs = sorted(run(n, 0.618) for _ in range(4000 if n >= 1000 else TRIALS))
    lo, hi = xs[int(0.025 * len(xs))], xs[int(0.975 * len(xs))]
    print('  %6d | %9.2f  %11.2f  | %.1f to %.1f' % (n, sd(xs), 100 * math.sqrt(0.618 * 0.382 / n), lo, hi))
print('  formula: standard error = 100 * sqrt(p * (1 - p) / n) points')

print('\nPart 2. Two IDENTICAL models (true pass rate 61.8%), 89 tasks, one seed each')
d = [abs(run(89, 0.618) - run(89, 0.618)) for _ in range(TRIALS)]
for gap in (1.1, 3.3, 6.7, 10.0, 15.0):
    print('  they differ by %4.1f points or more in %5.1f%% of the experiments'
          % (gap, 100 * sum(x >= gap - 1e-9 for x in d) / TRIALS))
print('  (1.1 points is one task out of 89)')

print('\nPart 3. A model that is truly 3 points worse (58.8% vs 61.8%): how often does the benchmark show it as worse?')
print('  %6s %6s | %s' % ('tasks', 'seeds', 'worse model scores lower / the two tie / worse model scores HIGHER'))
for n, seeds in ((89, 1), (89, 5), (500, 1), (2000, 1), (10000, 1)):
    trials = 4000 if n * seeds <= 500 else 600
    lower = tie = higher = 0
    for _ in range(trials):
        a = sum(run(n, 0.618) for _ in range(seeds)) / seeds
        b = sum(run(n, 0.588) for _ in range(seeds)) / seeds
        if b < a - 1e-9:
            lower += 1
        elif b > a + 1e-9:
            higher += 1
        else:
            tie += 1
    print('  %6d %6d | %5.1f%% / %4.1f%% / %5.1f%%' % (n, seeds, 100 * lower / trials, 100 * tie / trials, 100 * higher / trials))

print('\nPart 4. "Recovery" = quantized score / base score, when both are measured once on 89 tasks and the models are identical')
r = sorted(run(89, 0.618) / max(run(89, 0.618), 1e-9) * 100 for _ in range(TRIALS))
print('  middle 95%% of recovery values: %.1f%% to %.1f%% (the true value is 100.0%%)'
      % (r[int(0.025 * TRIALS)], r[int(0.975 * TRIALS)]))
