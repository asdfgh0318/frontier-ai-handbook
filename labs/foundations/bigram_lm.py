"""Lab: two ways to build the same language model, by counting and by gradient descent.

Tier: laptop CPU. Needs numpy:   pip install numpy
Downloads once: names.txt (about 228 KB, 32,033 names) from the makemore repository into
labs/foundations/out/. Run from the repository root:  python3 labs/foundations/bigram_lm.py

What it shows
  1. A bigram model predicts the next character from the previous one only. Counting how
     often each pair occurs gives a table of probabilities. We score it with the average
     negative log likelihood (the cross-entropy) of the data.
  2. A table of weights W (27 x 27) trained by gradient descent on the same loss, with
     softmax turning each row of W into probabilities, ends up with nearly the same loss.
  3. Sampling from either model produces name-like strings.
"""
import os
import urllib.request

import numpy as np

URL = "https://raw.githubusercontent.com/karpathy/makemore/master/names.txt"
HERE = os.path.dirname(os.path.abspath(__file__))
PATH = os.path.join(HERE, "out", "names.txt")


def load_names():
    if not os.path.exists(PATH):
        os.makedirs(os.path.dirname(PATH), exist_ok=True)
        print("downloading", URL)
        urllib.request.urlretrieve(URL, PATH)
    with open(PATH) as f:
        return f.read().split()


def encode(names):
    """Characters a..z are 1..26; '.' (0) marks both the start and the end of a name."""
    xs, ys = [], []
    for name in names:
        ids = [0] + [ord(ch) - 96 for ch in name] + [0]
        xs += ids[:-1]
        ys += ids[1:]
    return np.array(xs), np.array(ys)


def decode(i):
    return "." if i == 0 else chr(i + 96)


def sample(P, rng, n=8):
    out = []
    for _ in range(n):
        i, s = 0, ""
        while True:
            i = rng.choice(27, p=P[i])
            if i == 0:
                break
            s += decode(i)
        out.append(s)
    return out


def nll(P, xs, ys):
    return -np.mean(np.log(P[xs, ys]))


def main():
    names = load_names()
    xs, ys = encode(names)
    print("names: %d   bigram examples: %d" % (len(names), len(xs)))

    # 1. counting
    counts = np.bincount(xs * 27 + ys, minlength=27 * 27).reshape(27, 27).astype(float)
    P_count = (counts + 1) / (counts + 1).sum(axis=1, keepdims=True)   # +1: smoothing, no zero probabilities
    print("\n1. counting. average negative log likelihood: %.4f" % nll(P_count, xs, ys))
    print("   a model that guessed uniformly would score ln(27) = %.4f" % np.log(27))

    # 2. gradient descent on W; softmax(W[x]) is the predicted distribution.
    # Every example with the same previous character x sees the same row of W, so summing the
    # loss over the 228,146 examples equals summing over the 27x27 pairs weighted by their
    # counts. That gives exactly the same loss and gradient, computed on a 27x27 array.
    rng = np.random.default_rng(42)
    W = rng.standard_normal((27, 27))
    n = len(xs)
    row_total = counts.sum(axis=1, keepdims=True)
    print("\n2. gradient descent on a 27x27 weight table")
    for step in range(301):
        e = np.exp(W - W.max(axis=1, keepdims=True))
        P = e / e.sum(axis=1, keepdims=True)
        loss = -(counts * np.log(P)).sum() / n
        if step % 50 == 0:
            print("   step %3d   loss %.4f" % (step, loss))
        dW = (row_total * P - counts) / n    # gradient of cross-entropy w.r.t. the logits: probs minus one-hot
        W -= 50.0 * dW
    e = np.exp(W - W.max(axis=1, keepdims=True))
    P_gd = e / e.sum(axis=1, keepdims=True)

    # 3. sampling
    print("\n3. samples")
    print("   counting:        ", " ".join(sample(P_count, np.random.default_rng(1))))
    print("   gradient descent:", " ".join(sample(P_gd, np.random.default_rng(1))))
    gap = np.abs(P_count - P_gd).max()
    print("\nlargest difference between the two probability tables: %.3f" % gap)


if __name__ == "__main__":
    main()
