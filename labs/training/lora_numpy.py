"""LoRA on a toy problem: adapt a frozen weight matrix with a low-rank update.

Tier: laptop CPU. Runs in about a second. Downloads nothing.
Needs numpy:  pip install numpy   (use a virtual environment)

    python3 labs/training/lora_numpy.py

Setup. A "pretrained" layer W0 (64 x 64) is frozen. The new task needs W0 + D, where the
true change D has rank 4. We fit the new task two ways: (a) update every entry of W
(full fine-tuning), (b) keep W0 frozen and train only B (64 x r) and A (r x 64), so the
layer computes W0 x + B A x. B starts at zero and A at small random values, so B A = 0 at
the start, as in the LoRA paper. The model is a single linear layer, so this shows the
parameter arithmetic and the effect of the rank, not anything about language models.
"""
import numpy as np

D_IN = 64
TRUE_RANK = 4


def make_task(rng):
    W0 = rng.standard_normal((D_IN, D_IN)) / np.sqrt(D_IN)
    U = rng.standard_normal((D_IN, TRUE_RANK))
    V = rng.standard_normal((TRUE_RANK, D_IN))
    D = 0.5 * (U @ V) / np.sqrt(D_IN * TRUE_RANK)       # true change, rank 4
    X = rng.standard_normal((D_IN, 2000))
    Y = (W0 + D) @ X
    return W0, D, X, Y


def mse(W, X, Y):
    return float(np.mean((W @ X - Y) ** 2))


def grad_full(W, XX, YX, n):
    """Gradient of the summed squared error with respect to every entry of W, divided by the number of samples.
    R @ X.T with R = W X - Y equals W (X X^T) - Y X^T, and the two 64 x 64 products are computed once."""
    return (2 / n) * (W @ XX - YX)


def train_full(W0, X, Y, steps=3000, lr=0.05):
    W = W0.copy()
    XX, YX, n = X @ X.T, Y @ X.T, X.shape[1]
    for _ in range(steps):
        W -= lr * grad_full(W, XX, YX, n)
    return W


def train_lora(W0, X, Y, r, steps=3000, lr=0.05, seed=1):
    rng = np.random.default_rng(seed)
    A = rng.standard_normal((r, D_IN)) * 0.1
    B = np.zeros((D_IN, r))
    XX, YX, n = X @ X.T, Y @ X.T, X.shape[1]
    for _ in range(steps):
        G = grad_full(W0 + B @ A, XX, YX, n)               # gradient with respect to the full matrix W
        gB, gA = G @ A.T, B.T @ G                          # chain rule through W = W0 + B A
        B -= lr * gB
        A -= lr * gA
    return W0 + B @ A


if __name__ == "__main__":
    rng = np.random.default_rng(0)
    W0, D, X, Y = make_task(rng)
    print(f"frozen layer: {D_IN} x {D_IN} = {D_IN * D_IN} numbers; true change has rank {TRUE_RANK}")
    print(f"error before any training (use W0 as is): {mse(W0, X, Y):.6f}\n")
    print(f"{'method':18s} {'trainable numbers':>18s} {'share of full':>14s} {'error after training':>22s}")
    Wf = train_full(W0, X, Y)
    print(f"{'full fine-tuning':18s} {D_IN * D_IN:18d} {1.0:14.3f} {mse(Wf, X, Y):22.8f}")
    for r in (1, 2, 3, 4, 8, 16):
        Wl = train_lora(W0, X, Y, r)
        n_tr = 2 * D_IN * r
        print(f"{'LoRA, rank ' + str(r):18s} {n_tr:18d} {n_tr / (D_IN * D_IN):14.3f} {mse(Wl, X, Y):22.8f}")
