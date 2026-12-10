"""How many runs does it take to know that a training recipe reaches its target?

Tier: laptop CPU. Runs in a few seconds. Downloads nothing. Standard library only.

    python3 labs/training/seed_noise.py

The data are the 80 final validation losses that the modded-nanogpt speedrun record of
2025-01-04 ("SoftCap", record 18) lists in its README: 80 runs of the same code that
differ only in the random seed. The speedrun's rule is that the mean validation loss
must be at most 3.28, shown with a one-sided t-test at p < 0.01.

The script
  1. reproduces the README's test: scipy.stats.ttest_1samp(accs, 3.28, alternative='less');
     scipy is not needed: the Student-t distribution is integrated numerically below;
  2. pretends you could only afford n runs: it draws n of the 80 at random, 20,000 times,
     and counts how often those n runs would have passed the test.
"""
import math
import random
import statistics

TARGET = 3.28
ACCS = [3.2798, 3.2804, 3.2837, 3.2808, 3.2782, 3.2801, 3.283, 3.2825, 3.2777, 3.2769, 3.2834, 3.2832, 3.2753,
        3.2809, 3.2778, 3.2801, 3.2799, 3.2804, 3.2765, 3.2792, 3.2786, 3.2792, 3.2801, 3.2762, 3.2803, 3.2784,
        3.2792, 3.2791, 3.2769, 3.279, 3.2784, 3.2775, 3.283, 3.2785, 3.2753, 3.2805, 3.2766, 3.2766, 3.2781,
        3.2819, 3.2754, 3.2827, 3.2803, 3.2784, 3.2802, 3.2794, 3.2765, 3.278, 3.2782, 3.278, 3.2816, 3.279,
        3.2771, 3.2791, 3.2768, 3.2781, 3.2794, 3.2798, 3.2785, 3.2804, 3.2777, 3.2765, 3.2796, 3.278, 3.2803,
        3.2793, 3.2793, 3.2788, 3.2797, 3.278, 3.2799, 3.2813, 3.2803, 3.2768, 3.2803, 3.2796, 3.28, 3.2796,
        3.2783, 3.278]


def t_pdf(x, df):
    c = math.exp(math.lgamma((df + 1) / 2) - math.lgamma(df / 2)) / math.sqrt(df * math.pi)
    return c * (1 + x * x / df) ** (-(df + 1) / 2)


def t_cdf(t, df, lo=-200.0, n=20000):
    """P(T <= t) for Student's t with df degrees of freedom, by Simpson's rule."""
    if t <= lo:
        return 0.0
    h = (t - lo) / n
    s = t_pdf(lo, df) + t_pdf(t, df)
    for i in range(1, n):
        s += t_pdf(lo + i * h, df) * (4 if i % 2 else 2)
    return s * h / 3


def t_critical(df, alpha=0.01):
    """The value c with P(T <= c) = alpha, found by bisection. A sample passes if its t is below c."""
    lo, hi = -200.0, 0.0
    for _ in range(60):
        mid = (lo + hi) / 2
        if t_cdf(mid, df, n=4000) < alpha:
            lo = mid
        else:
            hi = mid
    return (lo + hi) / 2


def t_statistic(sample):
    """(mean - TARGET) in units of the standard error of the mean. Very negative = convincingly below."""
    sd = statistics.stdev(sample)
    if sd == 0:
        return -math.inf if sample[0] < TARGET else math.inf
    return (statistics.mean(sample) - TARGET) / (sd / math.sqrt(len(sample)))


if __name__ == "__main__":
    mean, sd = statistics.mean(ACCS), statistics.stdev(ACCS)
    below = sum(a < TARGET for a in ACCS)
    print(f"80 runs of one recipe: mean {mean:.4f}, standard deviation {sd:.4f}")
    print(f"gap between the mean and the 3.28 target: {TARGET - mean:.4f}  (that is {(TARGET - mean) / sd:.2f} standard deviations)")
    print(f"single runs that land below 3.28: {below} of 80; at or above it: {80 - below} of 80")
    t = (mean - TARGET) / (sd / math.sqrt(80))
    print(f"all 80 runs: t = {t:.2f}, one-sided p = {t_cdf(t, 79):.4f}\n")

    rng = random.Random(0)
    trials = 20000
    print("if you could afford only n runs (20,000 random draws of n from the 80):")
    print(f"{'n':>3s} {'mean of the n runs is below 3.28':>33s} {'passes p < 0.01':>16s}")
    for n in (1, 2, 3, 5, 10, 20, 40):
        mean_ok = pass_ok = 0
        crit = t_critical(n - 1) if n >= 2 else None
        for _ in range(trials):
            s = rng.sample(ACCS, n)
            mean_ok += statistics.mean(s) < TARGET
            if n >= 2:
                pass_ok += t_statistic(s) < crit
        shown = f"{100 * pass_ok / trials:15.1f}%" if n >= 2 else f"{'not defined':>16s}"
        print(f"{n:3d} {100 * mean_ok / trials:32.1f}% {shown}")
