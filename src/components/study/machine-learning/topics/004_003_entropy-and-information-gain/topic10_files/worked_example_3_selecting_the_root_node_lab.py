import numpy as np

# Worked Example 3: Full Exact 14-Row Quinlan Play Tennis Root Election & Subtree Expansion!
ROWS = [
    ("Sunny",    "Hot",  "High",   "Weak",   "No"),
    ("Sunny",    "Hot",  "High",   "Strong", "No"),
    ("Overcast", "Hot",  "High",   "Weak",   "Yes"),
    ("Rain",     "Mild", "High",   "Weak",   "Yes"),
    ("Rain",     "Cool", "Normal", "Weak",   "Yes"),
    ("Rain",     "Cool", "Normal", "Strong", "No"),
    ("Overcast", "Cool", "Normal", "Strong", "Yes"),
    ("Sunny",    "Mild", "High",   "Weak",   "No"),
    ("Sunny",    "Cool", "Normal", "Weak",   "Yes"),
    ("Rain",     "Mild", "Normal", "Weak",   "Yes"),
    ("Sunny",    "Mild", "Normal", "Strong", "Yes"),
    ("Overcast", "Mild", "High",   "Strong", "Yes"),
    ("Overcast", "Hot",  "Normal", "Weak",   "Yes"),
    ("Rain",     "Mild", "High",   "Strong", "No"),
]
COLS = ["Outlook", "Temperature", "Humidity", "Windy"]

def entropy_labels(labels):
    if not labels: return 0.0
    _, c = np.unique(labels, return_counts=True)
    p = c / len(labels)
    p = p[p > 0]
    return float(-np.sum(p * np.log2(p)))

def ig_feature(subset, col_idx):
    labels = [r[4] for r in subset]
    hp = entropy_labels(labels)
    n = len(subset)
    groups = {}
    for r in subset:
        groups.setdefault(r[col_idx], []).append(r[4])
    wh = sum((len(v) / n) * entropy_labels(v) for v in groups.values())
    split_info = entropy_labels([v for g in groups.values() for v in [g[0]]*0] or [])
    # SplitInfo over group lengths directly:
    sizes = np.array([len(v) for v in groups.values()], dtype=float)
    sp = sizes / n
    si = float(-np.sum(sp * np.log2(sp)))
    ig = hp - wh
    return ig, (ig / si if si > 0 else 0.0), wh

def build_id3(subset, depth=0):
    labels = [r[4] for r in subset]
    if len(set(labels)) == 1:
        return {"leaf": labels[0], "n": len(labels)}
    scores = [(ig_feature(subset, j)[0], COLS[j], j) for j in range(4)]
    best_ig, best_col, j_win = max(scores, key=lambda x: x[0])
    node = {"feat": best_col, "ig": best_ig, "branches": {}}
    vals = sorted(set(r[j_win] for r in subset))
    for v in vals:
        sub = [r for r in subset if r[j_win] == v]
        node["branches"][v] = build_id3(sub, depth + 1)
    return node

if __name__ == "__main__":
    print("=" * 84)
    print(f"TOPIC 10 LAB: WORKED EX 3 - PLAY TENNIS ROOT ELECTION (H_root = {entropy_labels([r[4] for r in ROWS]):.4f})")
    print("=" * 84)
    for j, col in enumerate(COLS):
        ig, gr, wh = ig_feature(ROWS, j)
        print(f"Feature {col:12s} | Weighted H = {wh:.4f} | IG = +{ig:.4f} bits | GainRatio = {gr:.4f}")

    tree = build_id3(ROWS)
    print(f"\nELECTED ROOT: [{tree['feat']}] -> Overcast={tree['branches']['Overcast']}")
    print(f"  Sunny Internal Node: [{tree['branches']['Sunny']['feat']}] (IG=+{tree['branches']['Sunny']['ig']:.4f})")
    print(f"  Rain  Internal Node: [{tree['branches']['Rain']['feat']}] (IG=+{tree['branches']['Rain']['ig']:.4f})")
    print("=" * 84)

