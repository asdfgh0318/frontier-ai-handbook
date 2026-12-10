"""Lab: measure a slope by nudging, and find out why the nudge cannot be too small.

Tier: laptop CPU. Standard library only. No downloads, no randomness.
Run from the repository root:
    python3 labs/foundations/numeric_derivative.py

What it shows
  1. The slope of f(x) = 3x^2 - 4x + 5 at x = 3, estimated as (f(x + h) - f(x)) / h for smaller
     and smaller h. The estimate approaches the true slope 14, then gets worse again: a float
     has about 16 significant digits, and f(x + h) - f(x) throws most of them away.
  2. The same experiment for a function of three inputs: one extra call of the function per
     input gives the whole gradient.
  3. What that costs when the function has as many inputs as a neural network has parameters.

The function and the point are the ones used in Karpathy's micrograd lecture (8:08 to 19:09).
"""


def f(x):
    return 3 * x ** 2 - 4 * x + 5


def d(a, b, c):
    return a * b + c


def main():
    x, true = 3.0, 14.0
    print("1. slope of f(x) = 3x^2 - 4x + 5 at x = 3 (true value 6x - 4 = 14)")
    print("   %-8s %-22s %s" % ("h", "(f(x+h) - f(x)) / h", "error"))
    for k in (0, 1, 2, 3, 5, 8, 11, 13, 15, 16, 17):
        h = 10.0 ** -k
        slope = (f(x + h) - f(x)) / h
        print("   1e-%-4d %-22.12f %.1e" % (k, slope, abs(slope - true)))

    print("\n2. gradient of d(a, b, c) = a*b + c at a = 2, b = -3, c = 10 by nudging each input")
    point = [2.0, -3.0, 10.0]
    h = 1e-6
    base = d(*point)
    calls = 1
    grad = []
    for i in range(3):
        nudged = list(point)
        nudged[i] += h
        grad.append((d(*nudged) - base) / h)
        calls += 1
    print("   d = %.1f   gradient = [%.4f, %.4f, %.4f]   (exact: [b, a, 1] = [-3, 2, 1])" % (base, *grad))
    print("   function calls used: %d  (1 baseline + 1 per input)" % calls)

    print("\n3. the same method on a network: calls of the whole network for ONE gradient")
    for name, n in (("3Blue1Brown's digit network", 13_002), ("GPT-2 small", 124_439_808), ("GPT-3", 175_000_000_000)):
        print("   %-28s %15s parameters -> %15s forward passes" % (name, format(n, ","), format(n + 1, ",")))
    print("   backpropagation gets the same gradient for the price of about two extra forward passes.")


if __name__ == "__main__":
    main()
