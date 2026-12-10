"""Lab: a training loop that survives being killed.  (laptop CPU)

Run from the repository root (python3 -m venv .venv && .venv/bin/pip install numpy, once):
    .venv/bin/python labs/compute/resume_demo.py --fresh    # an uninterrupted run, for reference
    .venv/bin/python labs/compute/resume_demo.py            # crashes on purpose at step 750
    .venv/bin/python labs/compute/resume_demo.py            # resumes from the last checkpoint and finishes

Packages: numpy (pip install numpy). Downloads: none. Writes only labs/compute/out/.

The task is a tiny linear regression fitted by SGD. What matters is the pattern, which is
the same on a Colab VM that can be recycled at any time: save state every N steps to a
temporary file, then rename it over the real one (a rename is atomic, so a crash can never
leave a half-written checkpoint), and on start load the checkpoint if there is one.
The checkpoint holds everything that decides the future of the run: the weights, the step
counter and the random generator state.
"""
import os
import pickle
import sys

import numpy as np

CKPT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "out", "resume_demo.ckpt")
TOTAL_STEPS, EVERY, CRASH_AT = 1000, 100, 750
fresh = "--fresh" in sys.argv
crash_at = None if fresh else CRASH_AT

os.makedirs(os.path.dirname(CKPT), exist_ok=True)
if fresh and os.path.exists(CKPT):
    os.remove(CKPT)
NO_RNG = "--forget-rng" in sys.argv     # deliberately leave the random generator out of the restored state

true_w = np.array([2.0, -1.0, 0.5])

if os.path.exists(CKPT):
    with open(CKPT, "rb") as f:
        state = pickle.load(f)
    print(f"resuming from checkpoint at step {state['step']}")
    rng = np.random.default_rng(0)
    if not NO_RNG:
        rng.bit_generator.state = state["rng_state"]
    w, step = state["w"], state["step"]
    crash_at = None                      # the crash already happened in the previous run
else:
    print("no checkpoint: starting from step 0")
    rng = np.random.default_rng(0)
    w, step = np.zeros(3), 0

while step < TOTAL_STEPS:
    x = rng.standard_normal((32, 3))
    y = x @ true_w + 0.1 * rng.standard_normal(32)
    grad = 2 * x.T @ (x @ w - y) / len(x)
    w = w - 0.05 * grad
    step += 1
    if step % EVERY == 0:
        tmp = CKPT + ".tmp"
        with open(tmp, "wb") as f:
            pickle.dump({"w": w, "step": step, "rng_state": rng.bit_generator.state}, f)
        os.replace(tmp, CKPT)            # atomic on the same filesystem
        print(f"  step {step}: checkpoint written, w = {np.round(w, 4)}")
    if crash_at is not None and step == crash_at:
        print(f"  simulated crash at step {step} (the VM was recycled); steps {step - step % EVERY + 1} to {step} are lost")
        sys.exit(1)

if os.path.exists(CKPT):
    os.remove(CKPT)                      # the run is complete: the next run starts clean
import hashlib
print("finished. final w =", np.round(w, 6), "  true w =", true_w)
print("fingerprint of the final weights:", hashlib.sha256(w.tobytes()).hexdigest()[:12])
