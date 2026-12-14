import numpy as np

def gini(y):
    if len(y) == 0: return 0.0
    p1 = np.mean(y == 1)
    return 1.0 - p1**2 - (1.0 - p1)**2

def build_cart(X, y, feat_names, depth=0, max_depth=3, min_split=2):
    # Base cases preventing infinite recursion or overfitting
    if len(np.unique(y)) == 1 or len(y) < min_split or depth >= max_depth:
        p1 = float(np.mean(y == 1))
        return {"leaf": int(p1 >= 0.5), "n": int(len(y)), "p1": round(p1, 3), "depth": depth}

    parent_g = gini(y)
    best_gain, best_split = 0.0, None
    for j in range(X.shape[1]):
        vals = np.sort(np.unique(X[:, j]))
        for idx in range(len(vals) - 1):
            t = 0.5 * (vals[idx] + vals[idx + 1])
            m = X[:, j] <= t
            wg = (m.sum()*gini(y[m]) + (~m).sum()*gini(y[~m])) / len(y)
            gain = parent_g - wg
            if gain > best_gain:
                best_gain = gain
                best_split = (j, t, m)

    if best_split is None:  # Zero gain / identical remaining features guard
        p1 = float(np.mean(y == 1))
        return {"leaf": int(p1 >= 0.5), "n": int(len(y)), "p1": round(p1, 3), "depth": depth}

    j, t, mask = best_split
    print(f"{'  '*depth}[Depth {depth}] Split {feat_names[j]} <= {t:.1f} (n={len(y)}, gain=+{best_gain:.4f})")
    return {
        "feat": feat_names[j], "t": t,
        "left":  build_cart(X[mask],  y[mask],  feat_names, depth + 1, max_depth, min_split),
        "right": build_cart(X[~mask], y[~mask], feat_names, depth + 1, max_depth, min_split),
    }

if __name__ == "__main__":
    X = np.array([[60,40],[68,55],[72,62],[70,48], [78,42],[80,45],[82,75],[85,82],[90,88],[77,64],[86,91],[94,85]], dtype=float)
    y = np.array([0,0,0,0, 0,0, 1,1,1,1,1,1])
    print("=" * 78)
    print("TOPIC 7 LAB: RECURSIVE TOP-DOWN CART TREE BUILDER TRACE")
    print("=" * 78)
    tree = build_cart(X, y, ["Attendance", "MockScore"], max_depth=3)
    print("Built Root Split:", tree["feat"], "<=", tree["t"])
    print("=" * 78)

