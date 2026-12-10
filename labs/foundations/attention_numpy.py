"""Lab: self-attention, layer normalisation and a residual connection in plain numpy.

Tier: laptop CPU. Needs numpy:   pip install numpy
No downloads. Deterministic. Run from the repository root:
    python3 labs/foundations/attention_numpy.py

What it shows
  1. Attention written as one line of matrix algebra, softmax(Q K^T / sqrt(d_k)) V, agrees
     with a slow version written as loops over tokens (the way you would explain it aloud).
  2. The causal mask: the weights above the diagonal are exactly zero, so a token cannot look
     at later tokens. Each row of weights sums to 1.
  3. Why the division by sqrt(d_k): without it the scores grow with d_k and the softmax
     saturates (one weight close to 1), where its gradient is tiny.
  4. A full "attention sublayer": layer norm, attention, add the input back (residual).

The weights are random (fixed seed). Nothing here is trained; the point is the arithmetic.
"""
import numpy as np

np.set_printoptions(precision=3, suppress=True, linewidth=110)


def softmax(x):
    e = np.exp(x - x.max(axis=-1, keepdims=True))
    return e / e.sum(axis=-1, keepdims=True)


def attention(X, Wq, Wk, Wv, causal=True, scale=True):
    Q, K, V = X @ Wq, X @ Wk, X @ Wv
    scores = Q @ K.T
    if scale:
        scores = scores / np.sqrt(K.shape[1])
    if causal:
        scores = np.where(np.tril(np.ones_like(scores)) == 1, scores, -np.inf)
    A = softmax(scores)
    return A @ V, A


def attention_loops(X, Wq, Wk, Wv):
    """The same thing, one token at a time."""
    T, dk = X.shape[0], Wk.shape[1]
    out = np.zeros((T, Wv.shape[1]))
    for t in range(T):
        q = X[t] @ Wq
        scores = np.array([q @ (X[s] @ Wk) / np.sqrt(dk) for s in range(t + 1)])   # only tokens 0..t
        w = np.exp(scores - scores.max())
        w /= w.sum()
        out[t] = sum(w[s] * (X[s] @ Wv) for s in range(t + 1))
    return out


def layer_norm(X, eps=1e-5):
    mu = X.mean(axis=-1, keepdims=True)
    var = X.var(axis=-1, keepdims=True)
    return (X - mu) / np.sqrt(var + eps)


def main():
    rng = np.random.default_rng(0)
    T, d_model, d_k = 5, 8, 4
    tokens = ["the", "cat", "sat", "on", "it"]
    X = rng.standard_normal((T, d_model))
    Wq, Wk, Wv = (rng.standard_normal((d_model, d_k)) / np.sqrt(d_model) for _ in range(3))

    out, A = attention(X, Wq, Wk, Wv)
    print("1. vectorised vs loops, largest difference: %.2e" % np.abs(out - attention_loops(X, Wq, Wk, Wv)).max())

    print("\n2. attention weights (row = the token asking, column = the token it looks at)")
    print("        " + "  ".join("%6s" % t for t in tokens))
    for t, row in zip(tokens, A):
        print("   %-4s " % t + "  ".join("%6.3f" % w for w in row))
    print("   row sums:", A.sum(axis=1))

    print("\n3. scores before softmax, for random vectors of growing size d_k")
    for dk in (4, 64, 1024):
        q = rng.standard_normal((2000, dk))
        k = rng.standard_normal((2000, dk))
        raw = (q * k).sum(axis=1)
        big = softmax(rng.standard_normal((1, 10)) * raw.std())   # a softmax over 10 scores of that size
        print("   d_k = %4d   std of q.k = %6.2f   after / sqrt(d_k) = %5.2f   largest of 10 softmax weights at the raw size: %.3f"
              % (dk, raw.std(), (raw / np.sqrt(dk)).std(), big.max()))

    print("\n4. one attention sublayer with a residual connection")
    y = X + attention(layer_norm(X), Wq, Wk, Wv)[0] @ rng.standard_normal((d_k, d_model)) / np.sqrt(d_k)
    print("   input  X  shape", X.shape, " output shape", y.shape)
    print("   mean abs change per token (how much the sublayer added):", np.abs(y - X).mean(axis=1))
    print("   layer-normalised row: mean %.1e, std %.3f" % (layer_norm(X)[0].mean(), layer_norm(X)[0].std()))


if __name__ == "__main__":
    main()
