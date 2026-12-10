#!/usr/bin/env python3
"""Lab: crash a long-running task in the middle, restart it, and count what happened twice.

Tier: laptop CPU. Standard library only (sqlite3, subprocess). No network. Writes only to a temp directory.
Run from the repository root:  python3 labs/harness/durable_resume.py

A "task" has 6 steps. Each step has a side effect in the outside world (here: appending a line to
a ledger file; think "send an email" or "start a CI build"). The process is killed with os._exit at
a chosen point and then started again. Four designs are compared:

  naive        no storage: a restart begins again at step 1
  checkpoint   after each step finishes, save "step i done" (restart skips finished steps)
  intent+key   save the intent BEFORE the effect; the outside world remembers an idempotency key,
               so doing the same step twice has no second effect
  intent+safe  save the intent before the effect; on restart a step with an intent but no result is
               NOT run again (marked interrupted); the task reports it instead of repeating it

The ideas follow pi-durable's README ("Its intent is committed before execute() runs ... the tool
reruns on reopen only when it is declared replay: safe", idempotency keys, checkpoints per step;
see research/harness.md section S5 and S16). The code is written from scratch and is a toy.
"""
import os, sqlite3, subprocess, sys, tempfile

STEPS = 6


def world_effect(ledger, step, key=None):
    """The outside world. With a key it ignores a repeated request (an idempotent API)."""
    if key is not None and os.path.exists(ledger):
        if any(line.split()[1] == key for line in open(ledger)):
            return
    with open(ledger, "a") as f:
        f.write("effect %s step%d\n" % (key or "-", step))


def worker(design, db, ledger, crash_at):
    """One process life. crash_at = (step, phase) with phase 'before' or 'after' the effect, or None."""
    con = sqlite3.connect(db)
    con.execute("CREATE TABLE IF NOT EXISTS log(step INTEGER PRIMARY KEY, state TEXT)")
    done = {r[0]: r[1] for r in con.execute("SELECT step, state FROM log")}
    for step in range(1, STEPS + 1):
        if design == "naive":
            pass                                               # no memory: always run
        elif design == "checkpoint":
            if done.get(step) == "done":
                continue
        elif design in ("intent+key", "intent+safe"):
            if done.get(step) == "done":
                continue
            if done.get(step) == "intent" and design == "intent+safe":
                con.execute("UPDATE log SET state='interrupted' WHERE step=?", (step,)); con.commit()
                print("  step %d: found an intent without a result; marked interrupted, not repeated" % step)
                continue
            if done.get(step) == "interrupted":
                continue
            con.execute("INSERT OR REPLACE INTO log VALUES(?, 'intent')", (step,)); con.commit()
        if crash_at == (step, "before"):
            os._exit(1)
        world_effect(ledger, step, key=("k%d" % step) if design == "intent+key" else None)
        if crash_at == (step, "after"):
            os._exit(1)
        if design != "naive":
            con.execute("INSERT OR REPLACE INTO log VALUES(?, 'done')", (step,)); con.commit()
    return 0


def lifetime(design, db, ledger, crash_at):
    args = [sys.executable, os.path.abspath(__file__), "--worker", design, db, ledger,
            "none" if crash_at is None else "%d:%s" % crash_at]
    return subprocess.run(args).returncode


def experiment(design, crash_at):
    d = tempfile.mkdtemp(prefix="durable-lab-")
    db, ledger = os.path.join(d, "s.sqlite"), os.path.join(d, "ledger.txt")
    rc1 = lifetime(design, db, ledger, crash_at)      # first life, dies at crash_at
    rc2 = lifetime(design, db, ledger, None)          # second life, runs to the end
    lines = open(ledger).read().split("\n") if os.path.exists(ledger) else []
    steps = [l.split()[2] for l in lines if l.strip()]
    dup = len(steps) - len(set(steps))
    missing = STEPS - len(set(steps))
    return rc1, rc2, dup, missing


def main():
    sys.stdout.reconfigure(line_buffering=True)
    cases = [(3, "before"), (3, "after")]
    print("%-12s %-16s %-10s %-10s" % ("design", "crash", "duplicated", "missing"))
    for design in ("naive", "checkpoint", "intent+key", "intent+safe"):
        for crash in cases:
            rc1, rc2, dup, missing = experiment(design, crash)
            assert rc1 == 1 and rc2 == 0
            print("%-12s step %d %-8s %-10d %-10d" % (design, crash[0], crash[1] + " fx", dup, missing))
    print("\nduplicated = side effects that happened twice; missing = steps whose effect never happened.")


if __name__ == "__main__":
    if len(sys.argv) > 1 and sys.argv[1] == "--worker":
        design, db, ledger, crash = sys.argv[2:6]
        ca = None if crash == "none" else (int(crash.split(":")[0]), crash.split(":")[1])
        sys.exit(worker(design, db, ledger, ca))
    main()
