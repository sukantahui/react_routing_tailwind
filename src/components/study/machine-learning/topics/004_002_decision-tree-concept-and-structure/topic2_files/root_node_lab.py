import numpy as np

# Exhaustive Root Node Selection on 10 Barrackpore Student Records
# Columns: [Attendance%, MockScore%] | y: 1=PASS, 0=FAIL
X = np.array([
    [52, 48], [60, 55], [68, 70], [71, 60],  # Below 75% att -> ALL FAIL
    [78, 42], [80, 44],                      # High att, low mock -> FAIL
    [76, 65], [82, 72], [88, 86], [92, 90]   # High att & mock -> PASS
], dtype=float)
y = np.array([0, 0, 0, 0, 0, 0, 1, 1, 1, 1])

def gini_impurity(labels):
    if len(labels) == 0:
        return 0.0
    p1 = np.mean(labels == 1)
    return 1.0 - p1**2 - (1.0 - p1)**2

parent_g = gini_impurity(y)
best = (-1.0, None, None)

print(f"Parent Root Gini (N={len(y)}, 4 PASS / 6 FAIL) = {parent_g:.4f}\n")
for j, fname in enumerate(["Attendance", "MockScore"]):
    vals = np.sort(np.unique(X[:, j]))
    best_feat_gain = -1.0
    best_feat_t = None
    for idx in range(len(vals) - 1):
        t = 0.5 * (vals[idx] + vals[idx + 1])
        mask = X[:, j] <= t
        w_g = (mask.sum() * gini_impurity(y[mask]) + (~mask).sum() * gini_impurity(y[~mask])) / len(y)
        gain = parent_g - w_g
        if gain > best_feat_gain:
            best_feat_gain, best_feat_t = gain, t
        if gain > best[0]:
            best = (gain, fname, t)
    print(f"Best Root Split candidate for {fname:10s}: <= {best_feat_t:5.1f}  | Gini Gain = +{best_feat_gain:.4f}")

print(f"\n>>> WINNER ELECTED ROOT NODE: [{best[1]} <= {best[2]:.1f}] (Gain = +{best[0]:.4f}) <<<")

