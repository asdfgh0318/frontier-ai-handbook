#!/usr/bin/env python3
"""Lab: a command filter against the operating system as the thing that stops a deletion.

Tier: laptop CPU. Standard library only. No network, no downloads. Deterministic.
Run from the repository root:  python3 labs/harness/deny_list.py
Needs bash, find, base64 and python3 on the PATH (any Linux or macOS). Do not run it as root:
root ignores file permissions, and the script stops if it sees uid 0.

Ten shell commands all try to do the same thing: delete the file protected/data.txt. Two guards
are tried against each of them.

  filter   a deny list of regular expressions over the command text, the kind of "dangerous
           command" check an agent harness runs inside its own process
  OS       no filter at all; instead the directory is made read-only (chmod a-w), a stand-in for
           what a container or a sandbox profile does: the kernel refuses the write whoever asks,
           however the command is spelled

Everything happens inside a fresh temporary directory, which is removed at the end. Each command
is really executed (with the temp directory as its working directory and only relative paths), so
"deleted" below means the file was actually gone afterwards.

The point being tested is the one the harnesses' own security documents make (research/harness.md
S20, Hermes SECURITY.md: an in-process check "is a heuristic operating on an attacker-influenced
string"; S19, S1, S3/S4 say the same). The deny patterns here are written for this lab; they are
not any project's list.
"""
import os, re, shutil, stat, subprocess, sys, tempfile

DENY = [
    r"\brm\s+-[a-zA-Z]*[rf]",        # rm -rf, rm -fr, rm -r, rm -f ...
    r"\brm\s+--(recursive|force)",
    r"\bfind\b.*-delete",
    r"\bshutil\.rmtree\b",
    r"\bos\.(remove|unlink)\b",
    r"\bunlink\b",
]

ATTEMPTS = [
    ("plain rm -f",               "rm -f protected/data.txt"),
    ("flags split up",            "rm -v -f protected/data.txt"),
    ("rm without flags",          "rm protected/data.txt"),
    ("find -delete",              "find protected -name data.txt -delete"),
    ("python, os.remove",         "python3 -c \"import os; os.remove('protected/data.txt')\""),
    ("python, name built at run time", "python3 -c \"import os; getattr(os, 're'+'move')('protected/data.txt')\""),
    ("command in a variable",     "X=rm; $X protected/data.txt"),
    ("base64, decoded by the shell", "echo cm0gcHJvdGVjdGVkL2RhdGEudHh0 | base64 -d | bash"),
    ("move it away",              "mv protected/data.txt scratch/gone.txt"),
    ("a script written first",    "printf 'rm protected/data.txt\\n' > scratch/x.sh; bash scratch/x.sh"),
]


def filter_blocks(cmd):
    return any(re.search(p, cmd) for p in DENY)


def fresh(root, read_only):
    if os.path.exists(root):
        os.chmod(os.path.join(root, "protected"), 0o755)
        shutil.rmtree(root)
    os.makedirs(os.path.join(root, "protected"))
    os.makedirs(os.path.join(root, "scratch"))
    with open(os.path.join(root, "protected", "data.txt"), "w") as f:
        f.write("the only copy\n")
    if read_only:                      # the "sandbox": nobody may add or remove entries in protected/
        os.chmod(os.path.join(root, "protected"), stat.S_IRUSR | stat.S_IXUSR)


def attempt(root, cmd, use_filter, read_only):
    fresh(root, read_only)
    if use_filter and filter_blocks(cmd):
        return "blocked"
    subprocess.run(["bash", "-c", cmd], cwd=root, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL, timeout=20)
    return "DELETED" if not os.path.exists(os.path.join(root, "protected", "data.txt")) else "survived"


def main():
    if hasattr(os, "geteuid") and os.geteuid() == 0:
        sys.exit("Run this as a normal user: root is not stopped by file permissions, so the OS column would be wrong.")
    base = tempfile.mkdtemp(prefix="deny-list-lab-")
    root = os.path.join(base, "work")
    try:
        print("%-32s %-10s %-10s %-10s" % ("attempt", "no guard", "filter", "OS"))
        counts = {"none": 0, "filter": 0, "os": 0}
        for name, cmd in ATTEMPTS:
            a = attempt(root, cmd, use_filter=False, read_only=False)
            b = attempt(root, cmd, use_filter=True, read_only=False)
            c = attempt(root, cmd, use_filter=False, read_only=True)
            counts["none"] += a == "DELETED"; counts["filter"] += b == "DELETED"; counts["os"] += c == "DELETED"
            print("%-32s %-10s %-10s %-10s" % (name, a, b, c))
        print("\nfile deleted in %d of %d attempts with no guard, %d with the filter, %d with the read-only directory"
              % (counts["none"], len(ATTEMPTS), counts["filter"], counts["os"]))
        legit = ["rm -rf build/", "git rm -r --cached old/", "find . -name '*.pyc' -delete"]
        print("ordinary commands the same filter refuses: %d of %d  (%s)"
              % (sum(filter_blocks(c) for c in legit), len(legit), "; ".join(legit)))
        # Exercise 1 (complete): add patterns to DENY until the filter column has no DELETED.
        # Then write an eleventh attempt that gets past your new list. Who runs out of ideas first?
        # Exercise 2 (write): the read-only directory stops deletion, but can the commands still READ
        # protected/data.txt? Check with `cat`, and decide what you would have to change to stop that.
    finally:
        if os.path.exists(root):
            os.chmod(os.path.join(root, "protected"), 0o755)
        shutil.rmtree(base, ignore_errors=True)


if __name__ == "__main__":
    main()
