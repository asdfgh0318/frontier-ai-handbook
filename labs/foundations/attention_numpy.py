"""Lab: self-attention from the bottom up in numpy: averaging, masking, scoring, scaling, order.

Tier: laptop CPU. Needs numpy:   pip install numpy     (about 20 MB)
No downloads. Deterministic (fixed seed). Run from the repository root:
    python3 labs/foundations/attention_numpy.py

What it shows
  1. Three ways to average each token with the tokens before it give the same numbers:
     a loop, a lower-triangular matrix, and "mask with -inf, then softmax". The third is the
     shape attention has. (The route follows Karpathy, "Let's build GPT", 42:13 to 58:26.)
  2. One attention head: softmax(Q K^T / sqrt(d_k)) V written as matrix algebra agrees with a
     version written as loops over tokens. With the causal mask, no weight sits above the diagonal.
  3. Why the scores are divided by sqrt(d_k): the dot product of two random vectors of size d_k
     has a spread of about sqrt(d_k), and softmax of large scores puts almost all weight on one token.
  4. Attention does not know the order of its inputs: shuffle the tokens and the outputs are
     the same vectors, shuffled. Adding a position vector to each token breaks that.

The weights are random. Nothing is trained; the point is the arithmetic.
"""
import numpy as np

np.set_printoptions(precision=3, suppress=True, linewidth=110)


def softmax(x):
    e = np.exp(x - x.max(axis=-1, keepdims=True))
    return e / e.sum(axis=-1, keepdims=True)


def attention(X, Wq, Wk, Wv, causal=True, scale=True):
    """X: (T, d_model). Returns the new vectors (T, d_k) and the weights (T, T)."""
    Q, K, V = X @ Wq, X @ Wk, X @ Wv                 # what I look for, what I contain, what I pass on
    scores = Q @ K.T                                 # scores[t, s] = query of t . key of s
    if scale:
        scores = scores / np.sqrt(K.shape[1])
    if causal:
        T = X.shape[0]
        scores = np.where(np.tril(np.ones((T, T))) == 1, scores, -np.inf)
    A = softmax(scores)                              # each row: weights over the tokens, summing to 1
    return A @ V, A


def attention_loops(X, Wq, Wk, Wv):
    """The same computation, one token at a time, the way you would say it aloud."""
    T, dk = X.shape[0], Wk.shape[1]
    out = np.zeros((T, Wv.shape[1]))
    for t in range(T):
        q = X[t] @ Wq
        scores = np.array([q @ (X[s] @ Wk) / np.sqrt(dk) for s in range(t + 1)])    # only tokens 0..t
        w = np.exp(scores - scores.max())
        w /= w.sum()
        out[t] = sum(w[s] * (X[s] @ Wv) for s in range(t + 1))
    return out


def main():
    rng = np.random.default_rng(0)

    print("1. three ways to average the past")
    x = np.array([[2.0, 7.0], [6.0, 4.0], [6.0, 5.0]])           # 3 tokens, 2 numbers each
    T = len(x)
    by_loop = np.stack([x[: t + 1].mean(axis=0) for t in range(T)])
    tri = np.tril(np.ones((T, T)))
    by_matrix = (tri / tri.sum(axis=1, keepdims=True)) @ x
    scores = np.where(tri == 1, 0.0, -np.inf)                    # every allowed score is 0
    by_softmax = softmax(scores) @ x
    print("   tokens:\n", x)
    print("   weights (rows sum to 1):\n", softmax(scores))
    print("   running averages:\n", by_softmax)
    print("   loop == matrix == softmax:", np.allclose(by_loop, by_matrix) and np.allclose(by_matrix, by_softmax))

    print("\n2. one attention head on 5 tokens")
    T, d_model, d_k = 5, 8, 4
    tokens = ["the", "cat", "sat", "on", "it"]
    X = rng.standard_normal((T, d_model))
    Wq, Wk, Wv = (rng.standard_normal((d_model, d_k)) / np.sqrt(d_model) for _ in range(3))
    out, A = attention(X, Wq, Wk, Wv)
    print("   matrix version vs loops, largest difference: %.1e" % np.abs(out - attention_loops(X, Wq, Wk, Wv)).max())
    print("   attention weights (row = the token that asks, column = the token it looks at)")
    print("         " + "".join("%7s" % t for t in tokens))
    for t, row in zip(tokens, A):
        print("   %-5s " % t + "".join("%7.3f" % w for w in row))
    print("   row sums:", A.sum(axis=1), "  largest weight above the diagonal:", np.triu(A, 1).max())

    print("\n3. why divide by sqrt(d_k)")
    print("   d_k    spread of q.k   after /sqrt(d_k)   largest of 8 weights: raw scores   scaled scores")
    for dk in (4, 16, 64, 256, 1024):
        q = rng.standard_normal((4000, dk))
        k = rng.standard_normal((4000, 8, dk))                   # 8 candidate keys for each query
        raw = np.einsum("nd,nkd->nk", q, k)                      # 4000 rows of 8 scores
        print("   %-6d %10.2f %15.2f %24.3f %15.3f"
              % (dk, raw.std(), (raw / np.sqrt(dk)).std(), softmax(raw).max(axis=1).mean(),
                 softmax(raw / np.sqrt(dk)).max(axis=1).mean()))
    print("   (8 equal weights would be 0.125 each; 1.000 means one token takes everything)")

    print("\n4. attention has no sense of order")
    perm = np.array([3, 0, 4, 1, 2])
    out_plain, _ = attention(X, Wq, Wk, Wv, causal=False)
    out_shuffled, _ = attention(X[perm], Wq, Wk, Wv, causal=False)
    print("   shuffle the tokens, no position information: outputs are the same vectors, shuffled:",
          np.allclose(out_shuffled, out_plain[perm]))
    P = rng.standard_normal((T, d_model))                         # one vector per position, added to the token there
    out_pos, _ = attention(X + P, Wq, Wk, Wv, causal=False)
    out_pos_shuffled, _ = attention(X[perm] + P, Wq, Wk, Wv, causal=False)
    print("   with a position vector added to each slot:                                         ",
          np.allclose(out_pos_shuffled, out_pos[perm]))


if __name__ == "__main__":
    main()
