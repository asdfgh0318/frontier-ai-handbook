#!/usr/bin/env python3
"""Lab: a toy version of RCO, budget-constrained choice of one quantization type per tensor.

Tier: laptop CPU. Runtime: a few seconds. Downloads nothing.

Needs numpy:   python3 -m venv .venv && .venv/bin/pip install numpy
Run from the repository root:   .venv/bin/python labs/compression/toy-rco.py

Written from the RCO paper (arXiv 2605.00649): setup in Section 2 (logits, expected cost, its gradient,
tangent projection, retraction by binary search, momentum projection) and the final decoding by dynamic
programming in Section 3.1. It is a TOY:
  * the loss is a synthetic, non-additive function I invented (it stands in for 'model loss after
    quantization'), not a real network;
  * it uses the expected-cost relaxation only: no Gumbel noise, no straight-through estimator;
  * Adam is simplified (the paper wraps its three operations around a standard Adam step; the details
    of that wrapper are in the paper, not reproduced here).
What it does check, for real: the budget C(alpha) = B holds to machine precision after every retraction,
the closed-form gradient of C matches finite differences, and the decoded discrete choice is compared
against the exact optimum found by brute force.
"""
import itertools
import numpy as np

rng = np.random.default_rng(3)
N, K = 8, 4                                        # 8 'tensors', 4 'quantization types'
COST = np.array([2.0, 3.0, 4.0, 6.0])              # c_k: bits per weight of option k
W = rng.integers(1, 5, size=N).astype(float)       # w_i: relative size of tensor i (any positive number)
TARGET = 3.4                                       # average bits per weight we may spend
B = TARGET * W.sum()                               # total budget in 'weight-bits'
ERR = 4.0 ** (-COST)                               # quantization noise power falls by 4x per extra bit
SENS = np.exp(rng.standard_normal(N))              # how sensitive the loss is to each tensor


def softmax(a):
    e = np.exp(a - a.max(axis=1, keepdims=True))
    return e / e.sum(axis=1, keepdims=True)


def loss_from_p(p):
    """Synthetic non-additive loss: log of the summed noise, plus a coupling between neighbouring tensors."""
    n = SENS * (p @ ERR)                            # expected noise contributed by each tensor
    return np.log1p(30 * n.sum()) + 40 * np.sum(n[:-1] * n[1:])


def grad_loss_p(p):
    n = SENS * (p @ ERR)
    dn = 30 / (1 + 30 * n.sum()) * np.ones(N)
    dn[:-1] += 40 * n[1:]
    dn[1:] += 40 * n[:-1]
    return (dn * SENS)[:, None] * ERR[None, :]      # dL/dp_ik


def loss(alpha):
    return loss_from_p(softmax(alpha))


def grad_loss(alpha):
    p = softmax(alpha)
    g = grad_loss_p(p)
    return p * (g - (p * g).sum(axis=1, keepdims=True))   # softmax backward


def cost(alpha):
    return float((W * (softmax(alpha) @ COST)).sum())


def grad_cost(alpha):
    p = softmax(alpha)
    return W[:, None] * p * (COST[None, :] - (p @ COST)[:, None])    # RCO paper Eq. 2


def retract(alpha, budget=B):
    """alpha' = alpha + t * c (broadcast over groups), with t found by binary search so that C(alpha') = budget."""
    lo, hi = -50.0, 50.0                              # C is strictly increasing in t (Proposition 3 of the paper)
    for _ in range(200):
        mid = (lo + hi) / 2
        if cost(alpha + mid * COST[None, :]) < budget:
            lo = mid
        else:
            hi = mid
    return alpha + (lo + hi) / 2 * COST[None, :]


def tangent(g, n):
    return g - (g * n).sum() / (n * n).sum() * n


def adam_rco(steps=300, lr=0.05, b1=0.9, b2=0.999, eps=1e-8):
    alpha = retract(np.zeros((N, K)))
    m, v = np.zeros_like(alpha), np.zeros_like(alpha)
    worst = 0.0
    for t in range(1, steps + 1):
        n = grad_cost(alpha)
        g = tangent(grad_loss(alpha), n)             # 1. project the loss gradient onto the tangent space
        m = b1 * m + (1 - b1) * g
        v = b2 * v + (1 - b2) * g * g
        alpha = alpha - lr * (m / (1 - b1 ** t)) / (np.sqrt(v / (1 - b2 ** t)) + eps)   # 2. Adam-style step
        alpha = retract(alpha)                       # 3. back onto the manifold C = B
        n = grad_cost(alpha)
        m = tangent(m, n)                            # 4. carry the momentum over to the new tangent space
        worst = max(worst, abs(cost(alpha) - B))
    return alpha, worst


def adam_penalty(mu, steps=300, lr=0.05, b1=0.9, b2=0.999, eps=1e-8):
    alpha = np.zeros((N, K))
    m, v = np.zeros_like(alpha), np.zeros_like(alpha)
    for t in range(1, steps + 1):
        g = grad_loss(alpha) + mu * 2 * (cost(alpha) - B) * grad_cost(alpha)
        m = b1 * m + (1 - b1) * g
        v = b2 * v + (1 - b2) * g * g
        alpha = alpha - lr * (m / (1 - b1 ** t)) / (np.sqrt(v / (1 - b2 ** t)) + eps)
    return alpha


def decode(alpha):
    """Final discrete answer: maximise sum_i log p_i,k(i) subject to sum_i w_i c_k(i) <= B, by dynamic programming
    over an integer cost grid (the costs and weights here are integers, so the grid is exact)."""
    logp = np.log(softmax(alpha))
    Bi = int(np.floor(B + 1e-9))
    dp = np.full(Bi + 1, -np.inf)
    dp[0] = 0.0
    back = []
    for i in range(N):
        nxt = np.full(Bi + 1, -np.inf)
        choice = np.zeros(Bi + 1, dtype=int)
        for k in range(K):
            c = int(W[i] * COST[k])
            for b in range(c, Bi + 1):
                if dp[b - c] + logp[i, k] > nxt[b]:
                    nxt[b], choice[b] = dp[b - c] + logp[i, k], k
        back.append(choice)
        dp = nxt
    b = int(np.argmax(dp))
    pick = [0] * N
    for i in range(N - 1, -1, -1):
        k = back[i][b]
        pick[i] = int(k)
        b -= int(W[i] * COST[k])
    return pick


def hard_loss(pick):
    p = np.zeros((N, K))
    p[np.arange(N), pick] = 1
    return loss_from_p(p)


def spent(pick):
    return float(sum(W[i] * COST[k] for i, k in enumerate(pick)))


# ---- checks ---------------------------------------------------------------------------
a0 = rng.standard_normal((N, K))
num = np.zeros_like(a0)
for i in range(N):
    for k in range(K):
        d = np.zeros_like(a0)
        d[i, k] = 1e-6
        num[i, k] = (cost(a0 + d) - cost(a0 - d)) / 2e-6
print(f"closed-form grad C vs finite differences: max abs difference {np.abs(num - grad_cost(a0)).max():.2e}")
num = np.zeros_like(a0)
for i in range(N):
    for k in range(K):
        d = np.zeros_like(a0)
        d[i, k] = 1e-6
        num[i, k] = (loss(a0 + d) - loss(a0 - d)) / 2e-6
print(f"hand-written grad L vs finite differences: max abs difference {np.abs(num - grad_loss(a0)).max():.2e}")

print(f"\n{N} tensors, {K} types with costs {COST.tolist()} bits, sizes {W.astype(int).tolist()}, budget {TARGET} bits on average (B = {B:.1f})")

alpha, worst = adam_rco()
print(f"\nRCO-style:  final expected loss {loss(alpha):.5f}; largest |C - B| over 300 steps = {worst:.2e}")
pick = decode(alpha)
print(f"  decoded types {pick}; spends {spent(pick):.0f} of {B:.1f}; loss of the discrete choice {hard_loss(pick):.5f}")

for mu in (0.01, 1.0):
    ap = adam_penalty(mu)
    pk = decode(ap)
    print(f"penalty mu={mu:<5}: expected loss {loss(ap):.5f}; |C - B| after 300 steps = {abs(cost(ap) - B):.2e}; "
          f"decoded loss {hard_loss(pk):.5f}")

best = (np.inf, None)
for combo in itertools.product(range(K), repeat=N):
    if spent(combo) <= B + 1e-9:
        L = hard_loss(combo)
        if L < best[0]:
            best = (L, combo)
print(f"\nbrute force over {K ** N:,} assignments, exact optimum: {list(best[1])}, loss {best[0]:.5f}")
uni = [int(np.argmin(np.abs(COST - TARGET)))] * N
print(f"for reference, 'every tensor gets the same type' (type {uni[0]}): spends {spent(uni):.0f}, loss {hard_loss(uni):.5f}"
      f"{'  (over budget)' if spent(uni) > B else ''}")
print(f"gap of the decoded RCO-style choice to the optimum: {hard_loss(pick) - best[0]:.5f}")
