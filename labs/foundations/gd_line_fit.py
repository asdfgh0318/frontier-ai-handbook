"""Lab: fit a line by gradient descent, break it with the learning rate, then try mini-batches and Adam.

Tier: laptop CPU. Standard library only. No downloads. Deterministic (fixed seed).
Run from the repository root:
    python3 labs/foundations/gd_line_fit.py

The model is y_hat = w*x + b with two parameters. The data are the five points used by the
figure "The loss surface of a line fit" in the chapter "Slopes and descent", so the numbers
printed here are the numbers the figure shows.

What it shows
  1. Plain gradient descent for four learning rates. Three converge at different speeds;
     the fourth is above the stable limit and the loss explodes.
  2. Mini-batch (stochastic) gradient descent: each step uses 2 of the 5 points. The loss is
     noisier and the steps are cheaper.
  3. Adam with the default settings from its paper (beta1 0.9, beta2 0.999): per-parameter
     step sizes.
"""
import math
import random

XS = [0.0, 1.0, 2.0, 3.0, 4.0]
YS = [1.1, 2.9, 5.2, 6.8, 9.1]
START = (-1.0, 4.0)                    # (w, b) where every run begins


def loss(w, b, idx=range(5)):
    return sum((w * XS[i] + b - YS[i]) ** 2 for i in idx) / len(idx)


def grad(w, b, idx=range(5)):
    """Slopes of the mean squared error with respect to w and b (chain rule, by hand)."""
    n = len(idx)
    gw = sum(2 * (w * XS[i] + b - YS[i]) * XS[i] for i in idx) / n
    gb = sum(2 * (w * XS[i] + b - YS[i]) for i in idx) / n
    return gw, gb


def best_fit():
    n = len(XS)
    mx, my = sum(XS) / n, sum(YS) / n
    w = sum((x - mx) * (y - my) for x, y in zip(XS, YS)) / sum((x - mx) ** 2 for x in XS)
    return w, my - w * mx


def run_gd(lr, steps, report):
    w, b = START
    out = []
    for step in range(steps + 1):
        if step in report:
            out.append(loss(w, b))
        gw, gb = grad(w, b)
        w, b = w - lr * gw, b - lr * gb
    return out


def main():
    w_best, b_best = best_fit()
    print("best possible line: w = %.3f, b = %.3f, loss = %.4f" % (w_best, b_best, loss(w_best, b_best)))
    print("start: w = %.1f, b = %.1f, loss = %.4f" % (START[0], START[1], loss(*START)))

    report = (0, 1, 2, 5, 10, 50, 200)
    print("\n1. gradient descent on all five points; loss after N steps")
    print("   lr      " + "".join("%12s" % ("N=%d" % s) for s in report))
    for lr in (0.01, 0.05, 0.14, 0.16):
        print("   %-6.2f " % lr + "".join("%12.4g" % v for v in run_gd(lr, 200, report)))
    print("   stable limit for this data: lr < 2 / 13.403 = %.4f" % (2 / (7 + math.sqrt(41))))

    print("\n2. mini-batches of 2 points, lr = 0.05 (loss shown on all five points)")
    rng = random.Random(0)
    w, b = START
    line = []
    for step in range(201):
        if step in report:
            line.append(loss(w, b))
        idx = rng.sample(range(5), 2)
        gw, gb = grad(w, b, idx)
        w, b = w - 0.05 * gw, b - 0.05 * gb
    print("   0.05   " + "".join("%12.4g" % v for v in line))
    print("   each step touched 2 points instead of 5: 40% of the arithmetic")

    print("\n3. Adam, lr = 0.3, beta1 = 0.9, beta2 = 0.999")
    w, b = START
    m, v = [0.0, 0.0], [0.0, 0.0]
    b1, b2, eps = 0.9, 0.999, 1e-8
    line = []
    for step in range(201):
        if step in report:
            line.append(loss(w, b))
        g = grad(w, b)
        p = [w, b]
        for i in range(2):
            m[i] = b1 * m[i] + (1 - b1) * g[i]            # running average of the gradient
            v[i] = b2 * v[i] + (1 - b2) * g[i] ** 2       # running average of its square
            m_hat = m[i] / (1 - b1 ** (step + 1))         # both averages start at 0: correct the bias
            v_hat = v[i] / (1 - b2 ** (step + 1))
            p[i] -= 0.3 * m_hat / (math.sqrt(v_hat) + eps)
        w, b = p
    print("   0.30   " + "".join("%12.4g" % v for v in line))
    print("   final w = %.3f, b = %.3f" % (w, b))


if __name__ == "__main__":
    main()
