"""Train a tiny character-level language model with numpy and compare optimizers and schedules.

Tier: laptop CPU. Runs in about two minutes. Downloads nothing.
Needs numpy:  pip install numpy   (use a virtual environment)

    python3 labs/training/tiny_lm_optimizers.py

The model reads the previous 4 characters and predicts the next one: an embedding table,
one hidden layer with tanh, a softmax over characters. Backpropagation is written out by
hand. It is trained on labs/training/corpus.txt, a fixed copy of this repository's CONTRACT.md
(the first 90 percent for training, the last 10 percent held out). The same model is trained, for three random seeds, with four update rules, with and without a warmup-plus-cosine learning-rate
schedule. This is a toy: it shows how the pieces behave, not what works at scale.
"""
import math
from pathlib import Path
import numpy as np

CTX, EMB, HID, BATCH, STEPS = 4, 16, 128, 64, 1500


def load():
    text = (Path(__file__).resolve().parent / "corpus.txt").read_text(encoding="utf-8")
    chars = sorted(set(text))
    stoi = {c: i for i, c in enumerate(chars)}
    data = np.array([stoi[c] for c in text], dtype=np.int64)
    cut = int(0.9 * len(data))
    return data[:cut], data[cut:], len(chars)


def windows(data):
    n = len(data) - CTX
    X = np.stack([data[i:i + n] for i in range(CTX)], axis=1)   # (n, CTX)
    y = data[CTX:CTX + n]
    return X, y


def init_params(V, seed):
    r = np.random.default_rng(seed)
    return {
        "E": r.standard_normal((V, EMB)) * 0.1,
        "W1": r.standard_normal((CTX * EMB, HID)) * (1 / math.sqrt(CTX * EMB)),
        "b1": np.zeros(HID),
        "W2": r.standard_normal((HID, V)) * (1 / math.sqrt(HID)),
        "b2": np.zeros(V),
    }


def forward(p, X):
    emb = p["E"][X].reshape(len(X), -1)
    h = np.tanh(emb @ p["W1"] + p["b1"])
    logits = h @ p["W2"] + p["b2"]
    return emb, h, logits


def loss_and_grads(p, X, y):
    emb, h, logits = forward(p, X)
    logits = logits - logits.max(axis=1, keepdims=True)
    probs = np.exp(logits)
    probs /= probs.sum(axis=1, keepdims=True)
    n = len(y)
    loss = -np.log(probs[np.arange(n), y] + 1e-12).mean()
    d = probs
    d[np.arange(n), y] -= 1
    d /= n
    g = {"W2": h.T @ d, "b2": d.sum(0)}
    dh = (d @ p["W2"].T) * (1 - h * h)
    g["W1"] = emb.T @ dh
    g["b1"] = dh.sum(0)
    demb = (dh @ p["W1"].T).reshape(n, CTX, EMB)
    gE = np.zeros_like(p["E"])
    np.add.at(gE, X, demb)
    g["E"] = gE
    return loss, g


def eval_loss(p, X, y):
    _, _, logits = forward(p, X)
    logits = logits - logits.max(axis=1, keepdims=True)
    lse = np.log(np.exp(logits).sum(axis=1))
    return float(-(logits[np.arange(len(y)), y] - lse).mean())


def lr_at(step, peak, schedule):
    if schedule == "constant":
        return peak
    warm = 100
    if step < warm:
        return peak * (step + 1) / warm
    t = (step - warm) / (STEPS - warm)
    return peak * (0.1 + 0.9 * 0.5 * (1 + math.cos(math.pi * t)))   # cosine down to 10 percent of peak


class Opt:
    def __init__(self, kind, params):
        self.kind, self.t = kind, 0
        self.m = {k: np.zeros_like(v) for k, v in params.items()}
        self.v = {k: np.zeros_like(v) for k, v in params.items()}

    def step(self, p, g, lr, wd=0.0):
        self.t += 1
        for k in p:
            if self.kind == "sgd":
                p[k] -= lr * g[k]
            elif self.kind == "momentum":
                self.m[k] = 0.9 * self.m[k] + g[k]
                p[k] -= lr * self.m[k]
            elif self.kind in ("adam", "adamw"):
                self.m[k] = 0.9 * self.m[k] + 0.1 * g[k]
                self.v[k] = 0.999 * self.v[k] + 0.001 * g[k] ** 2
                mh = self.m[k] / (1 - 0.9 ** self.t)
                vh = self.v[k] / (1 - 0.999 ** self.t)
                if self.kind == "adamw" and p[k].ndim == 2:      # decoupled weight decay on matrices only
                    p[k] -= lr * wd * p[k]
                p[k] -= lr * mh / (np.sqrt(vh) + 1e-8)


def run(kind, peak, schedule, data, V, seed=0):
    # seed sets both the initial weights and the order of the batches
    Xtr, ytr = windows(data[0])
    Xva, yva = windows(data[1])
    p = init_params(V, seed)
    opt = Opt(kind, p)
    rng = np.random.default_rng(100 + seed)
    curve = []
    for step in range(STEPS):
        idx = rng.integers(0, len(Xtr), BATCH)
        loss, g = loss_and_grads(p, Xtr[idx], ytr[idx])
        if not math.isfinite(loss):
            return float("nan"), float("nan"), curve
        opt.step(p, g, lr_at(step, peak, schedule), wd=0.1)
        if step % 100 == 0:
            curve.append(loss)
    return eval_loss(p, Xtr[:5000], ytr[:5000]), eval_loss(p, Xva, yva), curve


if __name__ == "__main__":
    train, val, V = load()
    print(f"characters: {len(train)} train, {len(val)} held out, {V} distinct; uniform guess = ln({V}) = {math.log(V):.3f} nats")
    print(f"model: context {CTX}, embedding {EMB}, hidden {HID}; {STEPS} steps of batch {BATCH}\n")
    print(f"{'update rule':10s} {'peak lr':>8s} {'schedule':>9s}   {'train loss':>10s} {'held-out (mean of 3 seeds +- sd)':>34s}")
    configs = [
        ("sgd", 0.5, "constant"), ("sgd", 0.5, "cosine"),
        ("momentum", 0.05, "constant"), ("momentum", 0.05, "cosine"),
        ("adam", 0.003, "constant"), ("adam", 0.003, "cosine"),
        ("adamw", 0.003, "cosine"),
        ("adam", 0.03, "constant"), ("adam", 0.03, "cosine"),
    ]
    for kind, lr, sched in configs:
        res = [run(kind, lr, sched, (train, val), V, seed=s) for s in range(3)]
        trs = np.array([r[0] for r in res]); vas = np.array([r[1] for r in res])
        print(f"{kind:10s} {lr:8.3f} {sched:>9s}   {trs.mean():10.3f} {vas.mean():20.3f} +- {vas.std():.3f}")
