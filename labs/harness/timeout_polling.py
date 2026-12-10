#!/usr/bin/env python3
"""Lab: what a fixed command timeout does to a long job, counted in model requests and tokens.

Tier: laptop CPU. Standard library only. No network, no downloads. Runs in under a second,
because time is simulated: a virtual clock advances by however long each tool call "takes".
Run from the repository root:  python3 labs/harness/timeout_polling.py

One job (think: a build or a test suite) needs JOB seconds. Three ways to get through it:

  own-timeout   the model may set timeout_s per call, so it waits for the job in ONE call
  poll          the harness kills every call after FIXED seconds, so the model starts the job in
                the background and looks at the log again and again
  retry         the same fixed timeout, but the model just runs the job in the foreground again
                each time it is killed (a job longer than the timeout can never finish this way)

Every model request re-sends the whole conversation, so each extra poll costs more than the one
before. The script counts requests and input tokens. Token sizes are stated constants, not
measurements; change them at the top. The mechanism is the one described in the FreeHand paper
(research/harness.md S2: a 30 s cutoff turning one wait into hundreds of polling calls) and the
30 s default of mini-swe-agent's local environment (S23 d). This is a toy model of that
mechanism; it does not reproduce the paper's numbers.
"""
PREFIX = 1200        # tokens before the first tool call: system prompt, tool schema, the task
CALL = 40            # tokens of one assistant tool call
RESULT = 120         # tokens of one tool result (a few log lines and the exit status)
FIXED = 30           # the harness-wide timeout, seconds
POLL_SLEEP = 28      # the polling model sleeps this long inside each call, to stay under FIXED
MAX_REQUESTS = 400   # budget


def simulate(policy, job):
    """Returns (finished, requests, tool_calls, input_tokens, wall_seconds)."""
    clock = 0.0          # virtual wall clock
    started = None       # when the background job was started
    context = PREFIX
    total_in = requests = calls = 0
    done = False
    while requests < MAX_REQUESTS:
        requests += 1
        total_in += context                      # the whole context is the input of this request
        if done:                                 # the model saw the success: final reply, no tool call
            return True, requests, calls, total_in, clock
        calls += 1
        if policy == "own-timeout":              # bash("./build.sh", timeout_s=job + 60)
            clock += job
            done = True
        elif policy == "retry":                  # bash("./build.sh"), killed at FIXED, started again from zero
            if job <= FIXED:
                clock += job
                done = True
            else:
                clock += FIXED
        elif policy == "poll":
            if started is None:                  # bash("nohup ./build.sh > log 2>&1 &")
                started = clock
                clock += 1
            else:                                # bash("sleep 28; tail -n 3 log")
                clock += POLL_SLEEP
                done = clock - started >= job
        context += CALL + RESULT
    return False, requests, calls, total_in, clock


def main():
    print("fixed timeout %d s, poll sleeps %d s, prefix %d tokens, %d tokens added per tool call"
          % (FIXED, POLL_SLEEP, PREFIX, CALL + RESULT))
    print("%-8s %-12s %-9s %9s %11s %13s %9s" % ("job", "policy", "finished", "requests", "tool calls", "input tokens", "wall"))
    for job in (20, 120, 600, 1440):
        base = None
        for policy in ("own-timeout", "poll", "retry"):
            ok, req, calls, tok, wall = simulate(policy, job)
            base = base or tok
            print("%-8s %-12s %-9s %9d %11d %13d %8.0fs   x%.1f tokens"
                  % ("%d s" % job, policy, "yes" if ok else "NO", req, calls, tok, wall, tok / base))
    print("\nWith a job shorter than the fixed timeout, own-timeout and retry cost the same; poll pays for backgrounding anyway.")
    print("'retry' with a job longer than the timeout never finishes: it stops at the request budget.")
    # Exercise: the poll model wastes up to POLL_SLEEP seconds after the job ends. Change the poll
    # command to `tail --pid` style waiting (sleep until the job ends OR 28 s pass) and see which
    # column changes and which does not.


if __name__ == "__main__":
    main()
