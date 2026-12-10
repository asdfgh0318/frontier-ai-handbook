"""Lab: shapes, the matrix product and broadcasting, including the bug that does not crash.

Tier: laptop CPU. Needs numpy:   pip install numpy     (about 20 MB)
No downloads, no randomness. Run from the repository root:
    python3 labs/foundations/shapes_and_broadcasting.py

What it shows
  1. The shape rule of the matrix product: (m, n) @ (n,) -> (m,), and (m, n) @ (n, p) -> (m, p).
     A mismatch is an error, which is the good case.
  2. The same rule with extra leading dimensions: a batch of sequences of vectors goes through
     one matrix in a single call.
  3. Broadcasting: shapes are lined up from the right; two sizes are compatible if they are
     equal or one of them is 1 (a missing dimension counts as 1).
  4. The silent bug from Karpathy's makemore lecture: dividing a table of counts by its row
     sums with the wrong shape runs without an error and normalises the wrong way.
"""
import numpy as np

np.set_printoptions(precision=3, suppress=True)


def main():
    print("1. the matrix product and its shape rule")
    W = np.array([[1.0, 2.0, 0.0],
                  [0.0, -1.0, 3.0]])           # 2 rows, 3 columns: takes 3 numbers in, gives 2 out
    x = np.array([2.0, 1.0, 1.0])
    print("   W.shape", W.shape, " x.shape", x.shape, " (W @ x).shape", (W @ x).shape, " W @ x =", W @ x)
    A = np.ones((4, 2))                        # takes 2 in, gives 4 out
    print("   A.shape", A.shape, " (A @ W).shape", (A @ W).shape, "  first W (3 -> 2), then A (2 -> 4)")
    try:
        W @ A
    except ValueError:
        print("   W @ A fails with ValueError: W wants 3 numbers per column of A, and A has 4 rows")

    print("\n2. leading dimensions ride along")
    B, T, C = 4, 8, 32                         # 4 sequences, 8 tokens each, 32 numbers per token
    tokens = np.zeros((B, T, C))
    M = np.zeros((16, C))                      # one matrix: 32 numbers in, 16 out
    out = tokens @ M.T
    print("   tokens", tokens.shape, "@ M.T", M.T.shape, "->", out.shape)
    scores = out @ out.transpose(0, 2, 1)      # every token against every token, inside each sequence
    print("   (B, T, 16) @ (B, 16, T) ->", scores.shape)

    print("\n3. broadcasting: line the shapes up from the right")
    table = np.array([[1.0, 2.0, 3.0],
                      [10.0, 20.0, 30.0]])     # shape (2, 3)
    row = np.array([100.0, 200.0, 300.0])      # shape (3,)   -> treated as (1, 3): one row, repeated down
    col = np.array([[1000.0], [2000.0]])       # shape (2, 1): one column, repeated across
    print("   (2, 3) + (3,)   ->", (table + row).shape, (table + row).tolist())
    print("   (2, 3) + (2, 1) ->", (table + col).shape, (table + col).tolist())
    try:
        table + np.array([1.0, 2.0])           # (2, 3) with (2,): 3 against 2, neither is 1
    except ValueError as e:
        print("   (2, 3) + (2,)   fails:", e)

    print("\n4. the bug that does not crash: turning counts into probabilities")
    counts = np.array([[8.0, 1.0, 1.0],
                       [1.0, 1.0, 2.0],
                       [3.0, 3.0, 4.0]])       # counts[i, j]: how often symbol j followed symbol i
    good = counts / counts.sum(axis=1, keepdims=True)     # row sums with shape (3, 1): a column
    bad = counts / counts.sum(axis=1)                     # row sums with shape (3,): becomes a ROW
    print("   row sums", counts.sum(axis=1), " shape with keepdims", counts.sum(axis=1, keepdims=True).shape,
          " without", counts.sum(axis=1).shape)
    print("   keepdims=True : each row sums to", good.sum(axis=1))
    print("   keepdims=False: each row sums to", bad.sum(axis=1), " <- not probabilities, and no error")
    print("   first row, correct:", good[0], "  buggy:", bad[0])


if __name__ == "__main__":
    main()
