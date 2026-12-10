"""Lab: build reverse-mode autodiff on scalars, then train a small network with it.

Tier: laptop CPU. Standard library only. No downloads. Deterministic (fixed seed).
Run from the repository root:  python3 labs/foundations/autograd_micro.py

What it shows
  1. The gradient of a small expression computed by backpropagation agrees with a
     numerical estimate made by nudging each input.
  2. The classic bug: if a value is used twice and you write `=` instead of `+=`
     in the backward pass, the gradient is wrong. The script runs both versions.
  3. A 2-8-8-1 network trained by gradient descent on two interleaved half-circles.

This is written for this handbook; it follows the idea in Karpathy's micrograd lecture
but is not a copy of that code.
"""
import math
import random


class Value:
    """A number that remembers how it was computed, so gradients can flow back."""
    accumulate = True   # set to False to reproduce the "shared node" bug

    def __init__(self, data, parents=(), backward=None):
        self.data = float(data)
        self.grad = 0.0
        self._parents = parents
        self._backward = backward or (lambda: None)

    def _give(self, parent, amount):
        if Value.accumulate:
            parent.grad += amount        # correct: contributions from different paths add up
        else:
            parent.grad = amount         # bug: the last path overwrites the others

    def __add__(self, other):
        other = other if isinstance(other, Value) else Value(other)
        out = Value(self.data + other.data, (self, other))
        def backward():
            self._give(self, out.grad)
            self._give(other, out.grad)
        out._backward = backward
        return out

    def __mul__(self, other):
        other = other if isinstance(other, Value) else Value(other)
        out = Value(self.data * other.data, (self, other))
        def backward():
            self._give(self, other.data * out.grad)
            self._give(other, self.data * out.grad)
        out._backward = backward
        return out

    def __pow__(self, k):
        out = Value(self.data ** k, (self,))
        def backward():
            self._give(self, k * self.data ** (k - 1) * out.grad)
        out._backward = backward
        return out

    def tanh(self):
        t = math.tanh(self.data)
        out = Value(t, (self,))
        def backward():
            self._give(self, (1 - t * t) * out.grad)
        out._backward = backward
        return out

    def __neg__(self): return self * -1
    def __sub__(self, other): return self + (-other if isinstance(other, Value) else -other)
    def __radd__(self, other): return self + other
    def __rmul__(self, other): return self * other

    def backward(self):
        order, seen = [], set()
        def visit(v):
            if id(v) not in seen:
                seen.add(id(v))
                for p in v._parents:
                    visit(p)
                order.append(v)
        visit(self)
        for v in order:
            v.grad = 0.0
        self.grad = 1.0
        for v in reversed(order):        # children before parents
            v._backward()


# ---- 1. check backprop against nudging -------------------------------------------------
def expr(a, b, c):
    return (a * b + c).tanh() * (a + c) ** 2

def check_gradient():
    vals = [0.5, -1.2, 0.8]
    xs = [Value(v) for v in vals]
    out = expr(*xs)
    out.backward()
    print("1. gradient of f(a,b,c) = tanh(a*b + c) * (a + c)^2 at", vals)
    print("   value of f: %.6f" % out.data)
    h = 1e-6
    for i, name in enumerate("abc"):
        up = [v + (h if j == i else 0) for j, v in enumerate(vals)]
        dn = [v - (h if j == i else 0) for j, v in enumerate(vals)]
        numeric = (expr(*[Value(v) for v in up]).data - expr(*[Value(v) for v in dn]).data) / (2 * h)
        print("   d f / d %s   backprop %+.6f   numerical %+.6f" % (name, xs[i].grad, numeric))


# ---- 2. the shared-node bug -------------------------------------------------------------
def shared_node_demo():
    print("\n2. f(a) = a * a + a, at a = 3. The true derivative is 2a + 1 = 7.")
    for flag, label in ((True, "grad += ... (correct)"), (False, "grad  = ... (bug)    ")):
        Value.accumulate = flag
        a = Value(3.0)
        f = a * a + a
        f.backward()
        print("   %s  f = %.1f  df/da = %.1f" % (label, f.data, a.grad))
    Value.accumulate = True


# ---- 3. a small network -------------------------------------------------------------------
class Neuron:
    def __init__(self, n_in, rng):
        self.w = [Value(rng.uniform(-1, 1)) for _ in range(n_in)]
        self.b = Value(0.0)
    def __call__(self, xs):
        s = self.b
        for w, x in zip(self.w, xs):
            s = s + w * x
        return s.tanh()
    def params(self):
        return self.w + [self.b]

class MLP:
    def __init__(self, sizes, rng):
        self.layers = [[Neuron(sizes[i], rng) for _ in range(sizes[i + 1])] for i in range(len(sizes) - 1)]
    def __call__(self, xs):
        for layer in self.layers:
            xs = [n(xs) for n in layer]
        return xs[0]
    def params(self):
        return [p for layer in self.layers for n in layer for p in n.params()]

def make_data(n_per_class, rng):
    """Two interleaved half-circles, labels -1 and +1."""
    data = []
    for i in range(n_per_class):
        t = math.pi * i / (n_per_class - 1)
        data.append(((math.cos(t) + rng.gauss(0, 0.08), math.sin(t) + rng.gauss(0, 0.08)), -1.0))
        data.append(((1 - math.cos(t) + rng.gauss(0, 0.08), 0.5 - math.sin(t) + rng.gauss(0, 0.08)), +1.0))
    return data

def train():
    rng = random.Random(0)
    data = make_data(40, rng)
    net = MLP([2, 8, 8, 1], rng)
    params = net.params()
    print("\n3. training a 2-8-8-1 network on %d points; parameters: %d" % (len(data), len(params)))
    lr = 0.1
    for step in range(101):
        loss = Value(0.0)
        correct = 0
        for x, y in data:
            out = net(x)
            loss = loss + (out - y) ** 2
            correct += (out.data > 0) == (y > 0)
        loss = loss * (1.0 / len(data))
        loss.backward()
        for p in params:
            p.data -= lr * p.grad          # step against the gradient
        if step % 20 == 0:
            print("   step %3d   loss %.4f   accuracy %3d/%d" % (step, loss.data, correct, len(data)))


if __name__ == "__main__":
    check_gradient()
    shared_node_demo()
    train()
