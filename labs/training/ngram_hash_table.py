"""Hashed bigram table: how full does it get, and how much do extra hash heads help?

Tier: laptop CPU. Runs in about a second. Downloads nothing.

    python3 labs/training/ngram_hash_table.py [path-to-a-text-file]

The default text is labs/training/corpus.txt, a fixed copy of this repository's CONTRACT.md. Tokens are whole lowercase words
(a stand-in for a real tokenizer), so absolute numbers differ from a real run; the
mechanism is the same.

The hash for one head is the one printed in the modded-nanogpt bigram record:
    (36313 * current  XOR  27191 * previous) % table_size
Extra heads use other multipliers and other table sizes, as the Engram paper describes
(K hash heads per n-gram order, each with its own table of prime size).
"""
import re
import sys
from collections import defaultdict
from pathlib import Path


def tokens_of(text):
    words = re.findall(r"[a-z0-9']+", text.lower())
    vocab = {}
    ids = [vocab.setdefault(w, len(vocab)) for w in words]
    return ids, vocab


def hash_bigram(prev, cur, m1, m2, size):
    return ((m1 * cur) ^ (m2 * prev)) % size


def is_prime(n):
    return n > 1 and all(n % d for d in range(2, int(n ** 0.5) + 1))


def next_prime(n):
    while not is_prime(n):
        n += 1
    return n


def occupancy(bigrams, heads):
    """For every distinct bigram, the tuple of rows it lands on (one per head)."""
    rows = {}
    for prev, cur in bigrams:
        rows[(prev, cur)] = tuple(hash_bigram(prev, cur, m1, m2, size) for (m1, m2, size) in heads)
    return rows


def report(label, bigrams, heads):
    rows = occupancy(bigrams, heads)
    n_distinct = len(rows)
    users = [defaultdict(int) for _ in heads]
    tuples = defaultdict(int)
    for tup in rows.values():
        tuples[tup] += 1
        for h, r in enumerate(tup):
            users[h][r] += 1
    # private: at least one head gives this bigram a row that no other bigram uses on that head
    private = sum(1 for tup in rows.values() if any(users[h][r] == 1 for h, r in enumerate(tup)))
    # indistinguishable: another bigram lands on the same row in EVERY head, so the model cannot tell them apart
    twins = sum(1 for tup in rows.values() if tuples[tup] > 1)
    total_rows = sum(size for _, _, size in heads)
    print(f"  {label:30s} rows {total_rows:6d}  private row on some head: {100 * private / n_distinct:5.1f}%"
          f"  indistinguishable from another bigram: {twins:5d}")


if __name__ == "__main__":
    path = Path(sys.argv[1]) if len(sys.argv) > 1 else Path(__file__).resolve().parent / "corpus.txt"
    text = path.read_text(encoding="utf-8")
    ids, vocab = tokens_of(text)
    bigrams = list(zip(ids, ids[1:]))
    distinct = set(bigrams)
    print(f"text: {path.name}, {len(ids)} tokens, vocabulary {len(vocab)} words")
    print(f"distinct bigrams: {len(distinct)}  ({len(distinct) / len(bigrams):.2f} per position)")
    V = len(vocab)

    print("\none head, the record's multipliers 36313 and 27191, growing table:")
    for factor in (1, 2, 5, 10, 20, 50):
        report(f"table = {factor:2d} x vocabulary", distinct, [(36313, 27191, next_prime(factor * V))])

    print("\nsame total number of rows, split across K heads (own multipliers, prime sizes):")
    total = 5 * V
    multipliers = [(36313, 27191), (48271, 31337), (51407, 19937), (65537, 40009)]
    for k in (1, 2, 4):
        size = next_prime(total // k)
        report(f"K = {k} head(s) of {size} rows", distinct, [(a, b, size) for a, b in multipliers[:k]])
