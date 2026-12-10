"""Byte-pair encoding from scratch, standard library only.

Tier: laptop CPU. Runs in about a second. Downloads nothing.

    python3 labs/training/bpe_from_scratch.py

Starts from raw UTF-8 bytes (256 symbols) and repeatedly merges the most frequent
adjacent pair into a new symbol. Prints the first merges, how the sequence shrinks,
a round-trip check, and how a held-out sentence is tokenised.
"""
from collections import Counter

TRAIN = """
A language model reads a sequence of tokens and predicts the next one. Before any
learning happens, the text has to be cut into tokens. Cutting it into single bytes
makes every sequence very long. Cutting it into whole words needs a huge vocabulary
and fails on any word it has not seen. Byte pair encoding sits in between: it starts
from bytes and learns which pairs of neighbours occur most often, then glues them
together into one new token. Repeat this a few thousand times and common words become
single tokens, while rare words stay split into pieces. The training loop of the
model never sees the merges. It only sees the integer ids that come out. The model
learns from the data, and the tokenizer learns from the data, but they are trained
separately and the tokenizer is frozen first. The training of the model is the
training that costs money. The training of the tokenizer takes seconds.
"""
HELD_OUT = "The tokenizer is trained on training text, so training words are cheap."
N_MERGES = 60


def pair_counts(ids):
    return Counter(zip(ids, ids[1:]))


def merge(ids, pair, new_id):
    out, i = [], 0
    while i < len(ids):
        if i < len(ids) - 1 and ids[i] == pair[0] and ids[i + 1] == pair[1]:
            out.append(new_id)
            i += 2
        else:
            out.append(ids[i])
            i += 1
    return out


def train(text, n_merges):
    ids = list(text.encode("utf-8"))
    merges = {}  # (a, b) -> new id, in the order learned
    for k in range(n_merges):
        counts = pair_counts(ids)
        if not counts:
            break
        pair = max(counts, key=lambda p: (counts[p], -p[0], -p[1]))  # deterministic ties
        new_id = 256 + k
        ids = merge(ids, pair, new_id)
        merges[pair] = new_id
    return merges


def vocab_bytes(merges):
    vocab = {i: bytes([i]) for i in range(256)}
    for (a, b), new_id in merges.items():
        vocab[new_id] = vocab[a] + vocab[b]
    return vocab


def encode(text, merges):
    ids = list(text.encode("utf-8"))
    for pair, new_id in merges.items():  # apply merges in the order they were learned
        ids = merge(ids, pair, new_id)
    return ids


def decode(ids, vocab):
    return b"".join(vocab[i] for i in ids).decode("utf-8", errors="replace")


if __name__ == "__main__":
    n_bytes = len(TRAIN.encode("utf-8"))
    merges = train(TRAIN, N_MERGES)
    vocab = vocab_bytes(merges)
    print(f"training text: {n_bytes} bytes")
    print("first 12 merges (pair of pieces -> new token):")
    for (a, b), new_id in list(merges.items())[:12]:
        print(f"  {new_id}: {vocab[a]!r} + {vocab[b]!r} -> {vocab[new_id]!r}")
    print("\nsequence length as merges are added (training text):")
    for n in (0, 10, 20, 40, N_MERGES):
        ids = encode(TRAIN, dict(list(merges.items())[:n]))
        print(f"  {n:3d} merges: vocab {256 + n:4d}, {len(ids):5d} tokens, {n_bytes / len(ids):.2f} bytes per token")
    ids = encode(HELD_OUT, merges)
    assert decode(ids, vocab) == HELD_OUT, "round trip failed"
    print("\nround trip decode(encode(x)) == x: ok")
    print(f"held-out sentence: {len(HELD_OUT.encode('utf-8'))} bytes -> {len(ids)} tokens")
    print("pieces:", [vocab[i].decode("utf-8", errors="replace") for i in ids])
