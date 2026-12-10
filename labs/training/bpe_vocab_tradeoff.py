"""How big should a tokenizer's vocabulary be? Train BPE and watch both sides of the trade.

Tier: laptop CPU. Runs in about 20 seconds. Downloads nothing. Standard library only.

    python3 labs/training/bpe_vocab_tradeoff.py

Byte-pair encoding starts from the 256 byte values and repeatedly glues the most frequent
adjacent pair into a new token. Every merge makes the text shorter in tokens (the model
does less work per byte of text) and makes the vocabulary one entry longer (one more row
in the embedding table and one more in the output layer). This script trains BPE on the
first 90 percent of labs/training/corpus.txt (a fixed 27 kB copy of this repository's
authoring contract) and measures, for a growing number of merges:

  - bytes per token on the training text and on the held-out last 10 percent;
  - the rows-times-width parameter count of an embedding table plus an untied output
    layer at width 768 (the width of GPT-2 124M).

The corpus is tiny, so the absolute numbers are not those of a real tokenizer. The shape
of the trade is.
"""
from collections import Counter
from pathlib import Path

WIDTH = 768
CHECKPOINTS = (0, 25, 50, 100, 200, 400, 800, 1600)


def merge(ids, pair, new_id):
    out, i, n = [], 0, len(ids)
    a, b = pair
    while i < n:
        if i < n - 1 and ids[i] == a and ids[i + 1] == b:
            out.append(new_id)
            i += 2
        else:
            out.append(ids[i])
            i += 1
    return out


def train(ids, n_merges):
    """Return the list of merges, in the order learned: [(pair, new_id), ...]."""
    merges = []
    for k in range(n_merges):
        counts = Counter(zip(ids, ids[1:]))
        if not counts:
            break
        pair = max(counts, key=lambda p: (counts[p], -p[0], -p[1]))   # deterministic ties
        if counts[pair] < 2:
            break                                                     # nothing repeats any more
        new_id = 256 + k
        ids = merge(ids, pair, new_id)
        merges.append((pair, new_id))
    return merges


def encode(data, merges):
    ids = list(data)
    for pair, new_id in merges:          # replay the merges in the order they were learned
        ids = merge(ids, pair, new_id)
    return ids


if __name__ == "__main__":
    data = (Path(__file__).resolve().parent / "corpus.txt").read_bytes()
    cut = int(0.9 * len(data))
    train_bytes, held_bytes = data[:cut], data[cut:]
    merges = train(list(train_bytes), max(CHECKPOINTS))
    print(f"training text {len(train_bytes)} bytes, held-out text {len(held_bytes)} bytes")
    print(f"merges learned before nothing repeated: {len(merges)}\n")
    print(f"{'merges':>6s} {'vocab':>6s} {'train tokens':>13s} {'bytes/token':>12s} "
          f"{'held-out b/t':>13s} {'table params at width 768':>26s}")
    for n in CHECKPOINTS:
        if n > len(merges):
            break
        m = merges[:n]
        tr, he = encode(train_bytes, m), encode(held_bytes, m)
        vocab = 256 + n
        params = 2 * vocab * WIDTH          # embedding rows + output-layer rows
        print(f"{n:6d} {vocab:6d} {len(tr):13d} {len(train_bytes) / len(tr):12.2f} "
              f"{len(held_bytes) / len(he):13.2f} {params:26,d}")
    print("\nGPT-2's vocabulary for comparison: 50,257 tokens ->",
          f"{2 * 50257 * WIDTH:,d} table parameters at width {WIDTH} when input and output tables are separate")
