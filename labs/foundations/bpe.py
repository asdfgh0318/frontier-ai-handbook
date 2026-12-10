"""Lab: train a byte-pair-encoding tokenizer from scratch.

Tier: laptop CPU. Standard library only. No downloads. Deterministic.
Run from the repository root:
    python3 labs/foundations/bpe.py                  # trains on the Zen of Python (about 850 bytes)
    python3 labs/foundations/bpe.py some_text.txt    # or on any UTF-8 text file you choose

What it shows
  1. Start with the raw UTF-8 bytes of the text: 256 possible tokens (0..255).
  2. Repeatedly find the most frequent adjacent pair of tokens and replace it with a new token.
  3. The number of tokens falls as merges are added; encode and decode round-trip exactly.
  4. A word never seen in training still encodes, because every string is made of bytes.

Written for this handbook from the algorithm as described in Sennrich et al. (2015) and in
Karpathy's tokenizer lecture; it is not a copy of minbpe.
"""
import contextlib
import io
import sys
from collections import Counter


def default_text():
    import codecs
    with contextlib.redirect_stdout(io.StringIO()):   # importing `this` prints the poem; keep it quiet
        import this
    return codecs.decode(this.s, "rot13")


def pair_counts(ids):
    return Counter(zip(ids, ids[1:]))


def merge(ids, pair, new_id):
    out, i = [], 0
    while i < len(ids):
        if i < len(ids) - 1 and (ids[i], ids[i + 1]) == pair:
            out.append(new_id)
            i += 2
        else:
            out.append(ids[i])
            i += 1
    return out


def train(text, n_merges):
    ids = list(text.encode("utf-8"))
    merges = {}                       # (token, token) -> new token, in the order they were learned
    vocab = {i: bytes([i]) for i in range(256)}
    for k in range(n_merges):
        counts = pair_counts(ids)
        if not counts:
            break
        pair, n = counts.most_common(1)[0]
        if n < 2:
            break
        new_id = 256 + k
        ids = merge(ids, pair, new_id)
        merges[pair] = new_id
        vocab[new_id] = vocab[pair[0]] + vocab[pair[1]]
        print("  merge %2d: %-8r + %-8r -> token %d %-12r (pair seen %d times, text is now %d tokens)"
              % (k + 1, vocab[pair[0]].decode("utf-8", "replace"), vocab[pair[1]].decode("utf-8", "replace"),
                 new_id, vocab[new_id].decode("utf-8", "replace"), n, len(ids)))
    return merges, vocab


def encode(text, merges):
    ids = list(text.encode("utf-8"))
    while len(ids) >= 2:
        counts = pair_counts(ids)
        pair = min(counts, key=lambda p: merges.get(p, float("inf")))   # earliest-learned pair first
        if pair not in merges:
            break
        ids = merge(ids, pair, merges[pair])
    return ids


def decode(ids, vocab):
    return b"".join(vocab[i] for i in ids).decode("utf-8", errors="replace")


if __name__ == "__main__":
    text = open(sys.argv[1], encoding="utf-8").read() if len(sys.argv) > 1 else default_text()
    n_bytes = len(text.encode("utf-8"))
    print("training text: %d characters, %d bytes\n" % (len(text), n_bytes))
    merges, vocab = train(text, 30)
    ids = encode(text, merges)
    print("\nafter %d merges: %d bytes -> %d tokens, %.2f bytes per token, vocabulary %d"
          % (len(merges), n_bytes, len(ids), n_bytes / len(ids), 256 + len(merges)))
    print("round trip exact:", decode(ids, vocab) == text)
    for probe in ("Beautiful is better than ugly", "Transformers read tokens, not words"):
        t = encode(probe, merges)
        print("\n%r -> %d tokens (%d bytes)" % (probe, len(t), len(probe.encode())))
        print("   pieces:", [vocab[i].decode("utf-8", "replace") for i in t])
