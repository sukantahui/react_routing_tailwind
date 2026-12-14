import numpy as np

# Topic 7 Lab: Systematic Tree Depth Sweep (Train vs Val Accuracy, Leaf Counts & Gap Audit!)
rng = np.random.default_rng(2026)
def make_nonlinear_data(n):
    X = rng.uniform(0, 100, size=(n, 3))
    # Rule requires 2 interactions + 3rd column noise!
    y = (((X[:, 0] >= 55) & (X[:, 1] >= 45)) | ((X[:, 0] < 35) & (X[:, 1] >= 75))).astype(int)
    noise = rng.random(n) < 0.08
    y[noise] = 1 - y[noise]
    return X, y

X_tr, y_tr = make_nonlinear_data(180)
X_va, y_va = make_nonlinear_data(350)

def gini(y):
    if len(y) == 0: return 0.0
    p = np.mean(y == 1)
    return 1.0 - p**2 - (1 - p)**2

def build(X, y, d, max_d, leaf_counter):
    if len(np.unique(y)) == 1 or len(y) < 2 or d >= max_d:
        leaf_counter[0] += 1
        return {"leaf": int(np.mean(y) >= 0.5)}
    pg, best = gini(y), (0.0, None)
    for j in range(X.shape[1]):
        u = np.sort(np.unique(X[:, j]))
        for i in range(len(u) - 1):
            t = 0.5 * (u[i] + u[i+1])
            m = X[:, j] <= t
            wg = (m.sum()*gini(y[m]) + (~m).sum()*gini(y[~m])) / len(y)
            if (pg - wg) > best[0]: best = (pg - wg, (j, t, m))
    if best[1] is None:
        leaf_counter[0] += 1
        return {"leaf": int(np.mean(y) >= 0.5)}
    j, t, m = best[1]
    return {"j": j, "t": t, "l": build(X[m], y[m], d+1, max_d, leaf_counter), "r": build(X[~m], y[~m], d+1, max_d, leaf_counter)}

def eval_acc(node, X, y):
    preds = []
    for r in X:
        c = node
        while "leaf" not in c: c = c["l"] if r[c["j"]] <= c["t"] else c["r"]
        preds.append(c["leaf"])
    return float(np.mean(np.array(preds) == y))

if __name__ == "__main__":
    print("=" * 88)
    print("TOPIC 7 LAB: SYSTEMATIC TREE DEPTH COMPARISON (N_train=180, 8% Noise)")
    print("=" * 88)
    for d in [1, 2, 3, 4, 6, 10]:
        lc = [0]
        dt = build(X_tr, y_tr, 0, d, lc)
        tr_a, va_a = eval_acc(dt, X_tr, y_tr), eval_acc(dt, X_va, y_va)
        gap = (tr_a - va_a) * 100
        print(f"max_depth={d:2d} | Leaves={lc[0]:3d} (Avg n={180/lc[0]:5.1f}) | Train={tr_a*100:5.1f}% | Val={va_a*100:5.1f}% | Gap={gap:+5.1f}%")
    print("=" * 88)
