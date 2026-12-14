import numpy as np

# Sweeping Tree Depth d = 1..6 across Train vs Validation Generalization!
rng = np.random.default_rng(42)
# Ground truth: y = 1 if (x0 >= 50 and x1 >= 50) else 0, PLUS 10% label noise
def make_data(n):
    X = rng.uniform(0, 100, size=(n, 2))
    y = ((X[:, 0] >= 50) & (X[:, 1] >= 50)).astype(int)
    flip = rng.random(n) < 0.10
    y[flip] = 1 - y[flip]
    return X, y

X_tr, y_tr = make_data(180)
X_va, y_va = make_data(300)

def gini(y):
    if len(y) == 0: return 0.0
    p = np.mean(y == 1)
    return 1.0 - p**2 - (1 - p)**2

def build(X, y, depth, max_d):
    if len(np.unique(y)) == 1 or len(y) < 2 or depth >= max_d:
        return {"leaf": int(np.mean(y) >= 0.5)}
    pg, best = gini(y), (0.0, None)
    for j in range(2):
        u = np.sort(np.unique(X[:, j]))
        for i in range(len(u) - 1):
            t = 0.5 * (u[i] + u[i+1])
            m = X[:, j] <= t
            wg = (m.sum()*gini(y[m]) + (~m).sum()*gini(y[~m])) / len(y)
            if (pg - wg) > best[0]:
                best = (pg - wg, (j, t, m))
    if best[1] is None:
        return {"leaf": int(np.mean(y) >= 0.5)}
    j, t, m = best[1]
    return {"j": j, "t": t, "l": build(X[m], y[m], depth+1, max_d), "r": build(X[~m], y[~m], depth+1, max_d)}

def pred_one(node, row):
    if "leaf" in node: return node["leaf"]
    return pred_one(node["l"] if row[node["j"]] <= node["t"] else node["r"], row)

if __name__ == "__main__":
    print("=" * 78)
    print("TOPIC 10 LAB: VALIDATION CURVE ACROSS TREE DEPTH (10% LABEL NOISE)")
    print("=" * 78)
    for d in [1, 2, 3, 5, 8, 12]:
        tr = build(X_tr, y_tr, 0, d)
        tr_acc = np.mean([pred_one(tr, r) == yt for r, yt in zip(X_tr, y_tr)])
        va_acc = np.mean([pred_one(tr, r) == yv for r, yv in zip(X_va, y_va)])
        note = " <-- UNDERFIT" if d == 1 else (" <-- SWEET SPOT!" if d == 2 else (" <-- OVERFIT!" if d >= 8 else ""))
        print(f"max_depth={d:2d} | Train Acc={tr_acc*100:5.1f}% | Val Acc={va_acc*100:5.1f}%{note}")
    print("=" * 78)

