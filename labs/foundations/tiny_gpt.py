"""Lab: a complete GPT in plain Python: tokenizer, autograd, transformer, Adam, training, sampling.

Tier: laptop CPU. Standard library only (no numpy, no PyTorch). Deterministic (fixed seed).
Downloads once: names.txt (228 KB, 32,033 first names) from the makemore repository into
labs/foundations/out/ (the bigram lab uses the same file).
Run from the repository root:
    python3 labs/foundations/tiny_gpt.py                # 3,000 training steps, about 3 minutes
    python3 labs/foundations/tiny_gpt.py --steps 300    # a shorter run, about 20 seconds

What it shows
  Every part of the foundations track in one file you can read top to bottom:
    characters -> token ids -> embeddings (+ position) -> one transformer block
    (RMS norm, 4-head causal self-attention, residual, MLP, residual) -> logits -> softmax
    -> cross-entropy loss -> backpropagation through every scalar -> Adam update -> sampling.
  The loss starts near ln(27) = 3.30 (27 equally likely tokens) and falls as the model learns
  which letters follow which. Then the model invents names.

The model is tiny on purpose: 4,192 parameters. The sizes (16-dimensional embeddings, 4 heads,
1 layer, context 16, no biases) are those of Karpathy's microgpt (2026), so the parameter
count can be checked against his; the code here was written for this handbook and computes
whole sequences with an explicit causal loop instead of his one-token-at-a-time cache.
It is slow because every number is a Python object. That slowness is the reason for tensors
and GPUs, not a different algorithm.
"""
import math
import os
import random
import sys
import time
import urllib.request

URL = "https://raw.githubusercontent.com/karpathy/makemore/master/names.txt"
PATH = os.path.join(os.path.dirname(os.path.abspath(__file__)), "out", "names.txt")

N_EMBD, N_HEAD, N_LAYER, BLOCK = 16, 4, 1, 16
HEAD_DIM = N_EMBD // N_HEAD


# ---- 1. autograd: a number that remembers where it came from ---------------------------------
class Value:
    __slots__ = ("data", "grad", "parents", "local")

    def __init__(self, data, parents=(), local=()):
        self.data = data
        self.grad = 0.0
        self.parents = parents          # the Values this one was computed from
        self.local = local              # d(this) / d(parent), one number per parent

    def __add__(self, other):
        other = other if isinstance(other, Value) else Value(other)
        return Value(self.data + other.data, (self, other), (1.0, 1.0))

    def __mul__(self, other):
        other = other if isinstance(other, Value) else Value(other)
        return Value(self.data * other.data, (self, other), (other.data, self.data))

    def __pow__(self, k):
        return Value(self.data ** k, (self,), (k * self.data ** (k - 1),))

    def exp(self):
        e = math.exp(self.data)
        return Value(e, (self,), (e,))

    def log(self):
        return Value(math.log(self.data), (self,), (1.0 / self.data,))

    def relu(self):
        return Value(max(0.0, self.data), (self,), (1.0 if self.data > 0 else 0.0,))

    __radd__ = __add__
    __rmul__ = __mul__

    def __neg__(self):
        return self * -1.0

    def __sub__(self, other):
        return self + (-other)

    def __truediv__(self, other):
        return self * (other ** -1 if isinstance(other, Value) else 1.0 / other)

    @staticmethod
    def dot(ws, xs):
        """sum of w*x over two equal-length lists, as ONE node with all of them as parents.
        The same maths as a chain of * and +, with far fewer Python objects."""
        return Value(sum(w.data * x.data for w, x in zip(ws, xs)), tuple(ws) + tuple(xs),
                     tuple(x.data for x in xs) + tuple(w.data for w in ws))

    @staticmethod
    def total(vs):
        """sum of a list of Values as one node: every parent has local derivative 1."""
        return Value(sum(v.data for v in vs), tuple(vs), (1.0,) * len(vs))

    def backward(self):
        """Fill in .grad for everything this value depends on: the chain rule, output to inputs."""
        order, seen, stack = [], set(), [(self, False)]
        while stack:                                    # depth-first, without recursion
            node, done = stack.pop()
            if done:
                order.append(node)
            elif id(node) not in seen:
                seen.add(id(node))
                stack.append((node, True))
                for p in node.parents:
                    stack.append((p, False))
        self.grad = 1.0
        for node in reversed(order):                    # every node after all of its users
            for p, local in zip(node.parents, node.local):
                p.grad += local * node.grad             # += : paths add


# ---- 2. the model -------------------------------------------------------------------------------
def matrix(rng, n_out, n_in, std=0.08):
    return [[Value(rng.gauss(0, std)) for _ in range(n_in)] for _ in range(n_out)]


def matvec(W, x):
    return [Value.dot(row, x) for row in W]


def rmsnorm(x):
    """Rescale a vector so that its mean square is 1."""
    ms = Value.dot(x, x) / len(x)
    scale = (ms + 1e-5) ** -0.5
    return [xi * scale for xi in x]


def softmax(logits):
    top = max(v.data for v in logits)
    exps = [(v - top).exp() for v in logits]
    inv = Value.total(exps) ** -1
    return [e * inv for e in exps]


def make_params(rng, vocab):
    p = {"wte": matrix(rng, vocab, N_EMBD), "wpe": matrix(rng, BLOCK, N_EMBD), "head": matrix(rng, vocab, N_EMBD)}
    for i in range(N_LAYER):
        for name in ("wq", "wk", "wv", "wo"):
            p["%s%d" % (name, i)] = matrix(rng, N_EMBD, N_EMBD)
        p["fc1_%d" % i] = matrix(rng, 4 * N_EMBD, N_EMBD)
        p["fc2_%d" % i] = matrix(rng, N_EMBD, 4 * N_EMBD)
    return p


def forward(p, tokens):
    """tokens: list of ids. Returns one list of logits per position (the prediction for the next token)."""
    xs = [[t + q for t, q in zip(p["wte"][tok], p["wpe"][pos])] for pos, tok in enumerate(tokens)]
    for i in range(N_LAYER):
        # communication: each position gathers from itself and the positions before it
        normed = [rmsnorm(x) for x in xs]
        Q = [matvec(p["wq%d" % i], x) for x in normed]
        K = [matvec(p["wk%d" % i], x) for x in normed]
        V = [matvec(p["wv%d" % i], x) for x in normed]
        mixed = []
        for t in range(len(xs)):
            gathered = []
            for h in range(N_HEAD):
                lo, hi = h * HEAD_DIM, (h + 1) * HEAD_DIM
                scores = [Value.dot(Q[t][lo:hi], K[s][lo:hi]) / HEAD_DIM ** 0.5
                          for s in range(t + 1)]                       # s <= t: the causal mask
                w = softmax(scores)
                gathered += [Value.dot(w, [V[s][j] for s in range(t + 1)]) for j in range(lo, hi)]
            mixed.append(matvec(p["wo%d" % i], gathered))
        xs = [[a + b for a, b in zip(x, m)] for x, m in zip(xs, mixed)]        # residual
        # computation: each position thinks on its own
        out = []
        for x in xs:
            hidden = [h.relu() for h in matvec(p["fc1_%d" % i], rmsnorm(x))]
            out.append([a + b for a, b in zip(x, matvec(p["fc2_%d" % i], hidden))])   # residual
        xs = out
    return [matvec(p["head"], rmsnorm(x)) for x in xs]


def loss_of(p, tokens):
    """Average cross-entropy of predicting tokens[1:] from tokens[:-1]."""
    logits = forward(p, tokens[:-1])
    losses = [-softmax(l)[target].log() for l, target in zip(logits, tokens[1:])]
    return Value.total(losses) / len(losses)


# ---- 3. data, training, sampling --------------------------------------------------------------------
def load_names():
    if not os.path.exists(PATH):
        os.makedirs(os.path.dirname(PATH), exist_ok=True)
        print("downloading", URL)
        urllib.request.urlretrieve(URL, PATH)
    with open(PATH) as f:
        return f.read().split()


def main():
    steps = int(sys.argv[sys.argv.index("--steps") + 1]) if "--steps" in sys.argv else 3000
    rng = random.Random(42)
    names = load_names()
    rng.shuffle(names)
    chars = sorted(set("".join(names)))
    BOS = len(chars)                                    # one extra token marks both start and end of a name
    vocab = len(chars) + 1
    encode = lambda name: ([BOS] + [chars.index(c) for c in name] + [BOS])[: BLOCK + 1]
    train, val = names[:-100], names[-100:]

    p = make_params(rng, vocab)
    params = [v for M in p.values() for row in M for v in row]
    print("names: %d   vocabulary: %d   parameters: %d" % (len(names), vocab, len(params)))
    print("loss of a model that knows nothing: ln(%d) = %.4f" % (vocab, math.log(vocab)))

    lr, b1, b2, eps = 0.01, 0.9, 0.99, 1e-8
    m = [0.0] * len(params)
    v = [0.0] * len(params)
    recent, t0 = [], time.time()
    for step in range(steps):
        loss = loss_of(p, encode(train[step % len(train)]))
        for q in params:
            q.grad = 0.0
        loss.backward()
        lr_t = lr * (1 - step / steps)                  # linear decay to zero
        for i, q in enumerate(params):                  # Adam
            m[i] = b1 * m[i] + (1 - b1) * q.grad
            v[i] = b2 * v[i] + (1 - b2) * q.grad ** 2
            q.data -= lr_t * (m[i] / (1 - b1 ** (step + 1))) / (math.sqrt(v[i] / (1 - b2 ** (step + 1))) + eps)
        recent.append(loss.data)
        if step == 0 or (step + 1) % 100 == 0:
            print("step %4d   loss %.4f   mean of last %3d: %.4f   (%.0f s)"
                  % (step + 1, loss.data, len(recent[-100:]), sum(recent[-100:]) / len(recent[-100:]), time.time() - t0))

    val_loss = sum(loss_of(p, encode(n)).data for n in val) / len(val)
    print("\nloss on 100 names never trained on: %.4f" % val_loss)

    print("\nsampled names (temperature 0.7):")
    out = []
    for _ in range(12):
        tokens = [BOS]
        while len(tokens) <= BLOCK:
            logits = forward(p, tokens)[-1]             # only the last position's prediction is used
            probs = softmax([l / 0.7 for l in logits])
            nxt = rng.choices(range(vocab), weights=[q.data for q in probs])[0]
            if nxt == BOS:
                break
            tokens.append(nxt)
        out.append("".join(chars[t] for t in tokens[1:]))
    print("  " + " ".join(out))


if __name__ == "__main__":
    main()
