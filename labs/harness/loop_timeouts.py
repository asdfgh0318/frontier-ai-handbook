#!/usr/bin/env python3
"""Lab: a real agent loop with a real bash tool, driven by a scripted stand-in for the model.

Tier: laptop CPU. Standard library only. No network, no API key, no downloads.
Run from the repository root:  python3 labs/harness/loop_timeouts.py

What is real here: the loop (send messages, run the tool calls, append the results, stop when the
model replies without a tool call), the bash tool (subprocess, timeout, process-group kill, output
truncation, errors returned as text) and the token meter. What is NOT real: the model. The "model"
is a small deterministic function that follows a fixed policy, so the run is repeatable and costs
nothing. Tokens are estimated as characters / 4. Read the numbers as a toy-scale demonstration of
the mechanism, not as a measurement of any real model or harness.

The tool and the loop follow the shape of the FreeHand runtime (research/harness-src/freehand/
src/freehand/runtime/agent.py: tool_bash, truncate_middle, run_turn); the code is written from scratch.
"""
import json, os, signal, subprocess, sys, tempfile, time

JOB_SECONDS = float(os.environ.get("JOB_SECONDS", "4"))   # how long the "build" takes
SYSTEM_PROMPT_TOKENS = 350                                  # a FreeHand-sized prompt, for the meter only


def est_tokens(text):
    return max(1, len(text) // 4)


# ------------------------------------------------------------------ the tool
def truncate_middle(text, limit):
    if len(text) <= limit:
        return text
    head = limit // 2
    tail = limit - head
    return text[:head] + "\n...[%d chars truncated]...\n" % (len(text) - limit) + text[-tail:]


def tool_bash(args, workdir, forced_timeout=None):
    """Run a command. forced_timeout simulates a harness that ignores the model's timeout_s."""
    cmd = args.get("command", "")
    raw = args.get("timeout_s", 120)
    try:
        timeout = int(float(raw))
    except (TypeError, ValueError):
        return "bash: timeout_s must be a number of seconds, got %r; the command was not run" % (raw,)
    if timeout < 1 or timeout > 86400:
        return "bash: timeout_s must be between 1 and 86400 seconds, got %d; the command was not run" % timeout
    if forced_timeout is not None:
        timeout = forced_timeout
    t0 = time.time()
    p = subprocess.Popen(["bash", "-c", cmd], cwd=workdir, stdout=subprocess.PIPE, stderr=subprocess.STDOUT,
                         stdin=subprocess.DEVNULL, start_new_session=True)
    try:
        out, _ = p.communicate(timeout=timeout)
        tail = "[exit %d, %.1fs]" % (p.returncode, time.time() - t0)
    except subprocess.TimeoutExpired:
        os.killpg(p.pid, signal.SIGKILL)
        out, _ = p.communicate()
        tail = "[killed after %ds timeout]" % timeout
    text = truncate_middle(out.decode("utf-8", "replace"), 2000)
    return (text.rstrip("\n") + "\n" if text.strip() else "") + tail


# ------------------------------------------------------------------ the loop
def run_loop(model, workdir, forced_timeout=None, max_turns=40):
    messages = [{"role": "user", "content": "Run the build and tell me when it has passed."}]
    calls = 0
    total_input = 0                    # every request re-sends the whole context
    rows = []
    for turn in range(1, max_turns + 1):
        context = SYSTEM_PROMPT_TOKENS + sum(est_tokens(json.dumps(m)) for m in messages)
        total_input += context
        reply = model(messages)
        messages.append({"role": "assistant", **reply})
        if "tool_call" not in reply:   # replying without a tool call ends the run
            rows.append((turn, context, "(final reply)"))
            return {"turns": turn, "calls": calls, "total_input": total_input, "rows": rows, "final": reply["text"]}
        args = reply["tool_call"]["arguments"]
        result = tool_bash(args, workdir, forced_timeout)
        calls += 1
        rows.append((turn, context, args.get("command", "")[:46] + ("  t=%s" % args.get("timeout_s", "-"))))
        messages.append({"role": "tool", "content": result})
    return {"turns": max_turns, "calls": calls, "total_input": total_input, "rows": rows, "final": "(max_turns)"}


# ------------------------------------------------------------------ scripted "models"
def model_that_sets_its_own_timeout(job_s):
    def model(messages):
        n_tool = sum(1 for m in messages if m["role"] == "tool")
        if n_tool == 0:
            return {"tool_call": {"name": "bash", "arguments": {"command": "./build.sh", "timeout_s": int(job_s) + 5}}}
        return {"text": "Build passed."}
    return model


def model_behind_a_fixed_timeout():
    """What a model does when every command is killed after a few seconds: background the job and poll."""
    def model(messages):
        tools = [m["content"] for m in messages if m["role"] == "tool"]
        if not tools:
            return {"tool_call": {"name": "bash", "arguments": {"command": "nohup ./build.sh > build.log 2>&1 &", "timeout_s": 30}}}
        if any("BUILD PASSED" in t for t in tools[-1:]):
            return {"text": "Build passed."}
        return {"tool_call": {"name": "bash", "arguments": {"command": "sleep 0.9; cat build.log", "timeout_s": 30}}}
    return model


def model_that_makes_a_mistake():
    def model(messages):
        tools = [m["content"] for m in messages if m["role"] == "tool"]
        if not tools:
            return {"tool_call": {"name": "bash", "arguments": {"command": "./build.sh", "timeout_s": 0}}}
        if "must be between" in tools[-1]:
            return {"tool_call": {"name": "bash", "arguments": {"command": "./build.sh", "timeout_s": 30}}}
        return {"text": "Build passed after correcting my own call."}
    return model


def make_workdir():
    d = tempfile.mkdtemp(prefix="harness-lab-")
    script = "#!/bin/bash\nfor i in 1 2 3; do echo \"step $i\"; sleep %s; done\necho BUILD PASSED\n" % (JOB_SECONDS / 3)
    path = os.path.join(d, "build.sh")
    with open(path, "w") as f:
        f.write(script)
    os.chmod(path, 0o755)
    return d


def show(title, r):
    print("\n== %s" % title)
    print("turn  context_tokens  action")
    for turn, ctx, act in r["rows"]:
        print("%4d  %14d  %s" % (turn, ctx, act))
    print("tool calls: %d   model requests: %d   total input tokens sent: %d" % (r["calls"], r["turns"], r["total_input"]))
    print("final: %s" % r["final"])


def main():
    print("The job takes about %.0f seconds (JOB_SECONDS). The model is a scripted stand-in." % JOB_SECONDS)
    a = run_loop(model_that_sets_its_own_timeout(JOB_SECONDS), make_workdir())
    show("A. the model sets timeout_s itself and waits", a)
    b = run_loop(model_behind_a_fixed_timeout(), make_workdir(), forced_timeout=1)
    show("B. the harness forces a 1 s timeout; the model backgrounds the job and polls", b)
    c = run_loop(model_that_makes_a_mistake(), make_workdir())
    show("C. the model sends an invalid timeout_s; the error goes back to the model, not into a crash", c)
    print("\nA used %d tool call(s); B used %d (%.1fx the calls, %.1fx the input tokens)." %
          (a["calls"], b["calls"], b["calls"] / a["calls"], b["total_input"] / a["total_input"]))


if __name__ == "__main__":
    sys.exit(main())
