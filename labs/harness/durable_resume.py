#!/usr/bin/env python3
"""Lab: kill a task in the middle, start it again, and count what happened twice or never.

Tier: laptop CPU. Standard library only (sqlite3, subprocess). No network, no downloads.
Writes only to a temporary directory, which is removed at the end. Deterministic.
Run from the repository root:  python3 labs/harness/durable_resume.py

A task has 6 steps. Each step has a side effect in the outside world: a line appended to a ledger
file (stand-in for "start a CI build", "send an email", "charge a card"). The worker process is
killed with os._exit, either just BEFORE the effect of a step or just AFTER it (and before the step
could be recorded as finished). Then a second process is started and runs to the end. Four designs:

  none         nothing is stored: a restart begins again at step 1
  result-only  after a step finishes, "step i done" is committed to SQLite; a restart skips done steps
  intent+key   the intent is committed BEFORE the effect, and the effect carries an idempotency key
               that the outside world remembers, so a repeated request does nothing new
               (a tool declared replay-safe, in pi-durable's vocabulary)
  intent-only  the intent is committed before the effect, but the effect cannot be repeated safely:
               on restart, a step with an intent and no result is NOT run again; it is recorded as
               "interrupted" and handed back to the caller to sort out (replay-unsafe)

The designs follow the pi-durable README as quoted in research/harness.md S5 and S16 ("Its intent
is committed before execute() runs ... the tool reruns on reopen only when it is declared
replay: "safe"; otherwise the model gets an interrupted error result"). The code is written from
scratch and is a toy: one process, one table, no concurrency.
"""
import os, shutil, sqlite3, subprocess, sys, tempfile

STEPS = 6
DESIGNS = ("none", "result-only", "intent+key", "intent-only")


def world_effect(ledger, step, key=None):
    """The outside world. Given a key, it ignores a request it has already carried out."""
    if key is not None and os.path.exists(ledger):
        with open(ledger) as f:
            if any(line.split()[1] == key for line in f):
                return
    with open(ledger, "a") as f:
        f.write("effect %s step%d\n" % (key or "-", step))
        f.flush(); os.fsync(f.fileno())


def worker(design, db, ledger, crash_at):
    """One process life. crash_at is (step, 'before' | 'after') or None."""
    con = sqlite3.connect(db)
    con.execute("CREATE TABLE IF NOT EXISTS log(step INTEGER PRIMARY KEY, state TEXT)")
    state = dict(con.execute("SELECT step, state FROM log"))

    def commit(step, value):
        con.execute("INSERT OR REPLACE INTO log VALUES(?, ?)", (step, value))
        con.commit()                                           # durable from here on

    for step in range(1, STEPS + 1):
        if design != "none" and state.get(step) in ("done", "interrupted"):
            continue
        if design == "intent-only" and state.get(step) == "intent":
            commit(step, "interrupted")                        # we cannot know whether the effect happened
            continue
        if design in ("intent+key", "intent-only"):
            commit(step, "intent")                             # write down what we are about to do
        if crash_at == (step, "before"):
            os._exit(1)
        world_effect(ledger, step, key="k%d" % step if design == "intent+key" else None)
        if crash_at == (step, "after"):
            os._exit(1)
        if design != "none":
            commit(step, "done")
    return 0


def life(design, db, ledger, crash_at):
    spec = "none" if crash_at is None else "%d:%s" % crash_at
    return subprocess.run([sys.executable, os.path.abspath(__file__), "--worker", design, db, ledger, spec]).returncode


def experiment(base, design, crash_at):
    d = tempfile.mkdtemp(dir=base)
    db, ledger = os.path.join(d, "task.sqlite"), os.path.join(d, "ledger.txt")
    assert life(design, db, ledger, crash_at) == 1             # first life dies at crash_at
    assert life(design, db, ledger, None) == 0                 # second life runs to the end
    steps = [line.split()[2] for line in open(ledger)] if os.path.exists(ledger) else []
    interrupted = 0
    if design != "none":
        interrupted = sqlite3.connect(db).execute("SELECT count(*) FROM log WHERE state='interrupted'").fetchone()[0]
    return len(steps) - len(set(steps)), STEPS - len(set(steps)), interrupted


def main():
    base = tempfile.mkdtemp(prefix="durable-lab-")
    try:
        print("Crash at step 3 of %d, then restart.  twice = effects that happened twice, never = effects that never happened" % STEPS)
        print("%-12s %-22s %6s %6s %12s" % ("design", "crash point", "twice", "never", "interrupted"))
        for design in DESIGNS:
            for phase in ("before", "after"):
                twice, never, intr = experiment(base, design, (3, phase))
                print("%-12s %-22s %6d %6d %12d" % (design, "%s the effect" % phase, twice, never, intr))
        print("\nAll %d crash points (6 steps x before/after), worst case per design:" % (2 * STEPS))
        print("%-12s %12s %12s" % ("design", "max twice", "max never"))
        for design in DESIGNS:
            results = [experiment(base, design, (s, ph)) for s in range(1, STEPS + 1) for ph in ("before", "after")]
            print("%-12s %12d %12d" % (design, max(r[0] for r in results), max(r[1] for r in results)))
        # Exercise 1 (complete): in "intent-only", add a function ask_world(ledger, step) that looks in the
        # ledger for the step, and use it on restart to turn "interrupted" into "done" or into a re-run.
        # What does the outside world have to offer for this to be possible?
        # Exercise 2 (write): make world_effect fail randomly one time in three and add a retry loop.
        # Which of the four designs can retry without risk?
    finally:
        shutil.rmtree(base, ignore_errors=True)


if __name__ == "__main__":
    if len(sys.argv) > 1 and sys.argv[1] == "--worker":
        design, db, ledger, spec = sys.argv[2:6]
        crash = None if spec == "none" else (int(spec.split(":")[0]), spec.split(":")[1])
        sys.exit(worker(design, db, ledger, crash))
    main()
