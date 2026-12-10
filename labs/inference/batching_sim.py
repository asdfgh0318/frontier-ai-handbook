"""Static batching vs continuous batching, on the same workload.

32 requests, each needs a different number of output tokens. The server has
SLOTS places in its batch. One loop iteration = one decode step = one token for
every request in the batch.

  static:      fill the batch, run until EVERY request in it has finished, then refill
  continuous:  after every step, replace each finished request with one from the queue

Standard library only.   Run: python3 labs/inference/batching_sim.py
"""
import random

SLOTS = 8
N_REQUESTS = 32
random.seed(1)
lengths = [random.choice([2, 3, 4, 6, 8, 12, 20, 40]) for _ in range(N_REQUESTS)]


def static(lengths):
    steps = useful = 0
    queue = list(lengths)
    while queue:
        batch, queue = queue[:SLOTS], queue[SLOTS:]
        run = max(batch)                 # nobody leaves until the longest one is done
        steps += run
        useful += sum(batch)
    return steps, useful


def continuous(lengths):
    steps = useful = 0
    queue = list(lengths)
    running = []                         # remaining tokens per occupied slot
    while queue or running:
        while queue and len(running) < SLOTS:      # fill free slots at every step
            running.append(queue.pop(0))
        steps += 1
        useful += len(running)
        running = [r - 1 for r in running if r - 1 > 0]
    return steps, useful


print(f"{N_REQUESTS} requests, {SLOTS} slots, output lengths {sorted(lengths)}")
print(f"total tokens to produce: {sum(lengths)}\n")
print(f"{'scheduler':<12} {'steps':>6} {'slot-steps':>11} {'useful':>7} {'slot use':>9} {'tokens per step':>16}")
for name, fn in (("static", static), ("continuous", continuous)):
    steps, useful = fn(lengths)
    paid = steps * SLOTS
    print(f"{name:<12} {steps:>6} {paid:>11} {useful:>7} {useful / paid:>8.0%} {useful / steps:>16.2f}")
print("\nEvery step reads all the weights once, so fewer steps for the same tokens means cheaper tokens.")
