#!/usr/bin/env python3
"""Lab: the whole agent loop in one file, with a real bash tool and a scripted stand-in for the model.

Tier: laptop CPU. Standard library only (no pip install). No network, no API key, no downloads.
Run from the repository root:  python3 labs/harness/agent_loop.py

What is real: the loop (send the message list, run the tool calls the reply asks for, append the
results, stop when a reply has no tool call), the bash tool (a subprocess in its own process group,
killed on timeout, output cut in the middle when too long), and the way errors are handed back to
the model as text instead of crashing the loop.

What is NOT real: the model. `scripted_model` is a deterministic function that looks at the last
tool result and picks the next action, so the run is repeatable and free. Tokens are estimated as
characters / 4, a common rule of thumb and not any tokenizer's count.

The shapes follow two harnesses whose source was read for the chapter (research/harness.md S13 and
S23 d): FreeHand's runtime/agent.py (one bash tool, "a tool error is the model's to see, not a
crash", stop when the model replies without a tool call) and mini-swe-agent's agents/default.py
(step = execute_actions(query())). The code here is written from scratch.

All files are created in a temporary directory, which is removed at the end.
"""
import json, os, shutil, signal, subprocess, tempfile

SYSTEM_PROMPT = ("You are a coding agent. You have one tool, bash(command, timeout_s). "
                 "When the task is done, reply without calling a tool.")
MAX_TURNS = 12            # a budget: the loop must end even if the model never stops
OUTPUT_LIMIT = 2000       # characters of tool output the model gets to see


def est_tokens(text):
    return max(1, len(text) // 4)


# ---------------------------------------------------------------- the one tool
def truncate_middle(text, limit):
    """Keep the head and the tail; errors are usually at the end, the command echo at the start."""
    if len(text) <= limit:
        return text
    head = limit // 2
    return text[:head] + "\n...[%d chars truncated]...\n" % (len(text) - limit) + text[-(limit - head):]


def tool_bash(args, workdir):
    cmd = args.get("command")
    if not isinstance(cmd, str) or not cmd.strip():
        return "bash: 'command' must be a non-empty string; nothing was run"
    timeout = args.get("timeout_s", 10)
    if not isinstance(timeout, (int, float)) or not 1 <= timeout <= 86400:
        return "bash: timeout_s must be between 1 and 86400 seconds, got %r; the command was not run" % (timeout,)
    proc = subprocess.Popen(["bash", "-c", cmd], cwd=workdir, stdout=subprocess.PIPE, stderr=subprocess.STDOUT,
                            stdin=subprocess.DEVNULL, start_new_session=True)
    try:
        out, _ = proc.communicate(timeout=timeout)
        tail = "[exit %d]" % proc.returncode
    except subprocess.TimeoutExpired:
        os.killpg(proc.pid, signal.SIGKILL)       # kill the whole process group, not only bash
        out, _ = proc.communicate()
        tail = "[killed after %ss timeout]" % timeout
    text = truncate_middle(out.decode("utf-8", "replace"), OUTPUT_LIMIT).rstrip("\n")
    return (text + "\n" if text else "") + tail


TOOLS = {"bash": tool_bash}


# ---------------------------------------------------------------- the loop
def run(model, task, workdir, log=print):
    messages = [{"role": "system", "content": SYSTEM_PROMPT},
                {"role": "user", "content": task}]
    total_input = largest = 0
    for request in range(1, MAX_TURNS + 1):
        context = sum(est_tokens(json.dumps(m)) for m in messages)   # the WHOLE list is sent every time
        total_input += context
        largest = max(largest, context)
        reply = model(messages)                                       # one model request
        messages.append(reply)
        call = reply.get("tool_call")
        if call is None:                                              # no tool call: the model says it is done
            log("%7d  %8d  %10d  (final reply, no tool call)" % (request, context, total_input))
            return {"status": "done", "requests": request, "total_input": total_input, "largest": largest,
                    "messages": messages}
        tool = TOOLS.get(call["name"])
        if tool is None:
            result = "unknown tool %s" % call["name"]                 # an error is a message, not a crash
        else:
            try:
                result = tool(call["arguments"], workdir)
            except Exception as exc:                                  # same rule for bugs in the tool itself
                result = "%s: the tool call failed (%s: %s)" % (call["name"], exc.__class__.__name__, exc)
        messages.append({"role": "tool", "content": result})
        shown = call["arguments"].get("command", json.dumps(call["arguments"]))
        log("%7d  %8d  %10d  %s(%s) -> %s" % (request, context, total_input, call["name"], shown[:34],
                                              result.strip().split("\n")[-1][:26]))
    return {"status": "stopped_max_turns", "requests": MAX_TURNS, "total_input": total_input, "largest": largest,
            "messages": messages}


# ---------------------------------------------------------------- the stand-in for the model
def scripted_model(messages):
    """Chooses the next action from the tool results so far. A real model does this by predicting text."""
    results = [m["content"] for m in messages if m["role"] == "tool"]
    def call(name, **arguments):
        return {"role": "assistant", "content": "", "tool_call": {"name": name, "arguments": arguments}}
    if len(results) == 0:
        return call("bash", command="ls")
    if len(results) == 1:
        return call("bash", command="python3 -B test_calc.py")
    if len(results) == 2:
        return call("bash", command="cat calc.py")
    if len(results) == 3:                                             # a mistake: this harness has no edit tool
        return call("edit", path="calc.py", old="a - b", new="a + b")
    if results[-1].startswith("unknown tool"):                        # the model reads the error and adapts
        return call("bash", command="sed -i 's/a - b/a + b/' calc.py")
    if "PASS" not in results[-1]:
        return call("bash", command="python3 -B test_calc.py")
    return {"role": "assistant", "content": "Fixed: add() subtracted instead of adding. test_calc.py passes."}


def stuck_model(messages):
    """A model that never notices it is repeating itself. Only the budget ends this run."""
    return {"role": "assistant", "content": "",
            "tool_call": {"name": "bash", "arguments": {"command": "python3 -B test_calc.py"}}}


def make_workdir():
    d = tempfile.mkdtemp(prefix="agent-loop-lab-")
    with open(os.path.join(d, "calc.py"), "w") as f:
        f.write("def add(a, b):\n    return a - b\n")
    with open(os.path.join(d, "test_calc.py"), "w") as f:
        f.write("import sys\nfrom calc import add\n"
                "got = add(2, 3)\n"
                "if got != 5:\n    print('FAIL: add(2, 3) returned %d, expected 5' % got)\n    sys.exit(1)\n"
                "print('PASS')\n")
    return d


def report(r):
    tool_msgs = sum(1 for m in r["messages"] if m["role"] == "tool")
    print("status: %s" % r["status"])
    print("model requests: %d   tool results: %d   messages in the list at the end: %d"
          % (r["requests"], tool_msgs, len(r["messages"])))
    print("largest single request: %d tokens   sum over all requests: %d tokens" % (r["largest"], r["total_input"]))


def main():
    header = "request   context  cumulative  action -> last line of the result"
    workdir = make_workdir()
    try:
        print("== Run A: a model that reads its results\n" + header)
        r = run(scripted_model, "The test in test_calc.py fails. Fix the bug.", workdir)
        report(r)
        print("\nthe message list after run A (this is everything the model ever knew):")
        for i, m in enumerate(r["messages"]):
            body = m["content"] or json.dumps(m.get("tool_call"))
            print("%3d %-9s %3d tok  %s" % (i, m["role"], est_tokens(json.dumps(m)), body.replace("\n", " | ")[:58]))
    finally:
        shutil.rmtree(workdir, ignore_errors=True)

    workdir = make_workdir()
    try:
        print("\n== Run B: a model that repeats one failing call for ever\n" + header)
        report(run(stuck_model, "The test in test_calc.py fails. Fix the bug.", workdir))
    finally:
        shutil.rmtree(workdir, ignore_errors=True)

    # Exercise for the reader (the "complete it yourself" step): give the model a second tool.
    # 1. Write tool_read(args, workdir) that returns the first 200 lines of args["path"].
    # 2. Register it in TOOLS.  3. Change scripted_model to call read instead of `cat calc.py`.
    # The loop itself must not change: that is the point of the dispatch table.


if __name__ == "__main__":
    main()
