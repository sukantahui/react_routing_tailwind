import numpy as np

# Dramatic Overfitting Proof: Memorizing Pure Coin-Flip Labels + Noisy Depth Explosion
rng = np.random.default_rng(101)
X_tr = rng.uniform(0, 100, size=(60, 2))
y_random_tr = rng.integers(0, 2, size=60)  # Pure 50/50 NOISE labels! Zero true pattern!
X_te = rng.uniform(0, 100, size=(200, 2))
y_random_te = rng.integers(0, 2, size=200)

def gini(y):
    if len(y) == 0: return 0.0
    p = np.mean(y == 1)
    return 1.0 - p**2 - (1 - p)**2

def fit_unconstrained(X, y, depth=0, max_d=20):
    if len(np.unique(y)) == 1 or len(y) < 2 or depth >= max_d:
        return {"leaf": int(np.mean(y) >= 0.5), "n": len(y)}
    pg, best = gini(y), (0.0, None)
    for j in range(X.shape[1]):
        u = np.sort(np.unique(X[:, j]))
        for i in range(len(u) - 1):
            t = 0.5 * (u[i] + u[i+1])
            m = X[:, j] <= t
            wg = (m.sum()*gini(y[m]) + (~m).sum()*gini(y[~m])) / len(y)
            if (pg - wg) > best[0]: best = (pg - wg, (j, t, m))
    if best[1] is None:
        return {"leaf": int(np.mean(y) >= 0.5), "n": len(y)}
    j, t, m = best[1]
    return {"j": j, "t": t, "l": fit_unconstrained(X[m], y[m], depth+1, max_d), "r": fit_unconstrained(X[~m], y[~m], depth+1, max_d)}

def pred(node, row):
    if "leaf" in node: return node["leaf"]
    return pred(node["l"] if row[node["j"]] <= node["t"] else node["r"], row)

def count_leaves(node):
    if "leaf" in node: return [node["n"]]
    return count_leaves(node["l"]) + count_leaves(node["r"])

if __name__ == "__main__":
    print("=" * 82)
    print("TOPIC 11 LAB: UNCONSTRAINED TREE MEMORIZING PURE COIN-FLIP NOISE!")
    print("=" * 82)
    tree = fit_unconstrained(X_tr, y_random_tr, max_d=25)
    leaf_sizes = count_leaves(tree)
    tr_acc = np.mean([pred(tree, r) == y for r, y in zip(X_tr, y_random_tr)])
    te_acc = np.mean([pred(tree, r) == y for r, y in zip(X_te, y_random_te)])
    singletons = sum(1 for sz in leaf_sizes if sz <= 2)
    print(f"Pure-Noise Training Accuracy : {tr_acc*100:5.1f}%  <-- MASSIVE FALSE CONFIDENCE!")
    print(f"Unseen Test Accuracy         : {te_acc*100:5.1f}%  <-- COIN-FLIP GARBAGE!")
    print(f"Leaves Created for N=60 rows : {len(leaf_sizes)} leaves ({singletons} fragile <=2-row shards!)")
    print("=" * 82)

