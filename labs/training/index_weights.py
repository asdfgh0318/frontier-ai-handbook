"""Rebuild a composite benchmark index and see how much of a ranking is the weights.

Tier: laptop CPU. Runs instantly. Downloads nothing. Standard library only.

    python3 labs/training/index_weights.py

The WEIGHTS are the published component weights of the Artificial Analysis Intelligence
Index v5.0.2 (methodology page, retrieved 2026-12-10). The per-evaluation SCORES of the
two models are INVENTED for this exercise: "Coder" is strong at code and terminal work,
"Scholar" at science and knowledge questions. No real model's scores are used.

An index is a weighted average: sum(weight * score) / sum(weight). The script prints the
index under the published weights, then under two other weightings that a reasonable
person could also defend, and shows which model comes out on top each time.
"""

WEIGHTS = {                       # percent of the index, v5.0.2
    "AA-Briefcase v1.1": 15,              # knowledge work
    "AutomationBench-AA": 5,              # knowledge work
    "GDP.pdf": 5,                         # knowledge work
    "FrontierCode-AA 2.0": 15,            # coding
    "Terminal-Bench 4.1": 10,             # coding
    "Terminal-Bench-Science 0.1": 15,     # science
    "CritPt v2 (Hard Subset)": 10,        # science
    "AA-Omniscience v1.1 accuracy": 10,   # general
    "AA-Omniscience v1.1 non-hallucination": 5,   # general
    "HLE-Diamond": 10,                    # general
}

SCORES = {                        # invented, 0 to 100
    "Coder":   [58, 62, 50, 74, 71, 55, 22, 41, 60, 30],
    "Scholar": [60, 48, 61, 52, 49, 58, 46, 63, 72, 49],
}


def index(scores, weights):
    w = list(weights.values())
    return sum(a * b for a, b in zip(scores, w)) / sum(w)


def report(title, weights):
    assert sum(weights.values()) == 100, sum(weights.values())
    c, s = index(SCORES["Coder"], weights), index(SCORES["Scholar"], weights)
    lead = "Coder" if c > s else "Scholar"
    print(f"{title:44s} Coder {c:5.2f}   Scholar {s:5.2f}   -> {lead} leads by {abs(c - s):.2f}")


if __name__ == "__main__":
    print(f"{'evaluation':40s} {'weight':>6s} {'Coder':>6s} {'Scholar':>8s}")
    for i, (name, w) in enumerate(WEIGHTS.items()):
        print(f"{name:40s} {w:5d}% {SCORES['Coder'][i]:6d} {SCORES['Scholar'][i]:8d}")
    print()
    report("published weights (25/25/25/25 by category)", WEIGHTS)

    coding_heavy = dict(WEIGHTS)                      # move 10 points from general knowledge to coding
    coding_heavy["FrontierCode-AA 2.0"] += 5
    coding_heavy["Terminal-Bench 4.1"] += 5
    coding_heavy["AA-Omniscience v1.1 accuracy"] -= 5
    coding_heavy["HLE-Diamond"] -= 5
    report("10 points moved from general to coding", coding_heavy)

    equal = {k: 10 for k in WEIGHTS}                  # every component counts the same
    report("every component weighted 10", equal)

    wins_c = sum(a > b for a, b in zip(SCORES["Coder"], SCORES["Scholar"]))
    print(f"\ncomponents where Coder scores higher: {wins_c} of {len(WEIGHTS)}")
