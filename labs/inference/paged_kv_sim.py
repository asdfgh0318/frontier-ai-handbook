"""Reserve-the-maximum vs paged allocation of the KV cache.

Each request ends up with an actual length (prompt + generated tokens), but the
server does not know it in advance.

  reserve:  set aside room for MAX_LEN tokens when the request arrives
  paged:    hand out fixed-size blocks of BLOCK tokens only when the previous one is full

We count how much of the memory handed out actually holds tokens.
The numbers come from a random workload, not from a real server: they show the
shape of the effect, not the figures any system reports.

Standard library only.   Run: python3 labs/inference/paged_kv_sim.py
"""
import math
import random

MAX_LEN = 2048
N = 2000
random.seed(7)
# skewed lengths: many short requests, a few long ones (an assumption of this toy)
actual = [min(MAX_LEN, max(1, int(random.expovariate(1 / 300)))) for _ in range(N)]
tokens = sum(actual)

print(f"{N} requests, mean length {tokens / N:.0f} tokens, maximum {MAX_LEN}\n")
reserved = N * MAX_LEN
print(f"{'scheme':<20} {'token slots handed out':>24} {'hold real tokens':>17}")
print(f"{'reserve max length':<20} {reserved:>24,} {tokens / reserved:>16.1%}")
for block in (1, 4, 16, 64, 256):
    handed = sum(math.ceil(a / block) * block for a in actual)
    print(f"{'paged, block ' + str(block):<20} {handed:>24,} {tokens / handed:>16.1%}")
print("\nWaste per request in the paged scheme is at most one partly filled block (block - 1 token slots).")
print("Bigger blocks waste more. The paper notes the other side: a larger block lets the attention kernel process more positions in parallel.")
