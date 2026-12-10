"""Muon's core step: orthogonalise a matrix with 5 Newton-Schulz iterations.

Tier: laptop CPU. Runs in a few seconds. Downloads nothing.
Needs numpy:  pip install numpy   (use a virtual environment)

    python3 labs/training/newton_schulz.py

Takes a matrix whose singular values are spread over three orders of magnitude (the
shape of a momentum update that "is dominated by a few directions"), applies the
quintic iteration and prints the singular values after each step. The coefficients and
the loop are the ones printed in Keller Jordan's Muon post. The post runs it in
bfloat16; numpy has no bfloat16, so the optional rounding below imitates it by keeping
only the top 16 bits of each float32.
"""
import time
import numpy as np

A, B, C = 3.4445, -4.7750, 2.0315  # coefficients quoted in the Muon post


def to_bf16(x):
    """Round float32 to bfloat16 precision (round to nearest even), return float32."""
    x = np.ascontiguousarray(x, dtype=np.float32)
    bits = x.view(np.uint32)
    rounded = bits + 0x7FFF + ((bits >> 16) & 1)
    return (rounded & 0xFFFF0000).astype(np.uint32).view(np.float32)


def newton_schulz(G, steps=5, eps=1e-7, bf16=True, trace=None):
    X = G.astype(np.float32)
    X = X / (np.linalg.norm(X) + eps)          # Frobenius norm: all singular values now <= 1
    transposed = G.shape[0] > G.shape[1]
    if transposed:
        X = X.T
    if bf16:
        X = to_bf16(X)
    if trace is not None:
        trace.append(X.T if transposed else X)
    for _ in range(steps):
        gram = X @ X.T
        poly = B * gram + C * (gram @ gram)
        X = A * X + poly @ X
        if bf16:
            X = to_bf16(X)
        if trace is not None:
            trace.append(X.T if transposed else X)
    return X.T if transposed else X


def sv(M):
    return np.linalg.svd(M.astype(np.float64), compute_uv=False)


if __name__ == "__main__":
    rng = np.random.default_rng(0)
    m, n = 128, 64
    U, _ = np.linalg.qr(rng.standard_normal((m, n)))
    V, _ = np.linalg.qr(rng.standard_normal((n, n)))
    s = np.geomspace(1.0, 1e-3, n)             # condition number 1000
    G = (U * s) @ V.T
    print(f"G is {m}x{n}; singular values from {s.max():.3g} down to {s.min():.3g} "
          f"(condition number {s.max() / s.min():.0f})")

    trace = []
    newton_schulz(G, steps=5, bf16=True, trace=trace)
    print("\nsingular values of X after each Newton-Schulz step (bfloat16 rounding):")
    print("  step   smallest   median   largest   fraction inside [0.5, 1.5]")
    for k, X in enumerate(trace):
        v = sv(X)
        inside = np.mean((v >= 0.5) & (v <= 1.5))
        print(f"  {k:4d}   {v.min():8.4f}   {np.median(v):6.4f}   {v.max():7.4f}   {inside:6.2f}")

    X5 = newton_schulz(G, steps=5, bf16=True)
    v = sv(X5)
    print(f"\nafter 5 steps the singular values lie in [{v.min():.3f}, {v.max():.3f}] "
          "(an exact orthogonalisation would give exactly 1 everywhere)")

    Ug, _, Vgt = np.linalg.svd(G.astype(np.float64), full_matrices=False)
    exact = Ug @ Vgt                            # U @ V.T from the SVD
    cos = float(np.sum(exact * X5) / (np.linalg.norm(exact) * np.linalg.norm(X5)))
    print(f"cosine similarity between the 5-step result and the exact U @ V.T: {cos:.4f}")

    print("\ntiming, float32, 5 Newton-Schulz steps versus a full SVD:")
    for size in (256, 512, 768):
        M = rng.standard_normal((size, size)).astype(np.float32)
        t0 = time.perf_counter(); newton_schulz(M, bf16=False); t_ns = time.perf_counter() - t0
        t0 = time.perf_counter(); np.linalg.svd(M, full_matrices=False); t_svd = time.perf_counter() - t0
        print(f"  {size}x{size}: newton-schulz {t_ns * 1000:7.1f} ms   svd {t_svd * 1000:7.1f} ms")
