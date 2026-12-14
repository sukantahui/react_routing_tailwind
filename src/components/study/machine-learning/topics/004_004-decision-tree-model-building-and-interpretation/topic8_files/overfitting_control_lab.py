import numpy as np

# Topic 8 Lab: Overfitting Control Toolbox (Unconstrained vs Pre-Pruned vs Weakest-Link Pruned vs Bagged Bag)
rng = np.random.default_rng(11)
def gen_noisy_credit(n):
    X = rng.uniform(0, 100, size=(n, 3))
    y = (((X[:, 0] >= 50) & (X[:, 1] >= 40)) | (X[:, 0] >= 80)).astype(int)
    flips = rng.random(n) < 0.14  # 14% realistic noisy ambiguity!
    y[flips] = 1 - y[flips]
    return X, y

X_tr, y_tr = gen_noisy_credit(160)
X_te, y_te = gen_noisy_credit(300)

def gini(y):
    if len(y) == 0: return 0.0
    p = np.mean(y == 1)
    return 1.0 - p**2 - (1 - p)**2

def build_tree(X, y, d=0, max_d=20, min_leaf=1, min_imp=0.0, n_tot=None, leaves=None):
    if n_tot is None: n_tot = len(y)
    if leaves is None: leaves = [0]
    p1 = float(np.mean(y == 1))
    if len(np.unique(y)) == 1 or len(y) < 2*min_leaf or d >= max_d:
        leaves[0] += 1
        return {"leaf": int(p1 >= 0.5), "p1": p1}
    pg, best = gini(y), (0.0, None)
    for j in range(X.shape[1]):
        u = np.sort(np.unique(X[:, j]))
        for i in range(len(u) - 1):
            t = 0.5 * (u[i] + u[i+1])
            m = X[:, j] <= t
            if m.sum() < min_leaf or (~m).sum() < min_leaf: continue
            gain = pg - (m.sum()*gini(y[m]) + (~m).sum()*gini(y[~m])) / len(y)
            scaled_gain = (len(y) / n_tot) * gain
            if gain > best[0] and scaled_gain >= min_imp:
                best = (gain, (j, t, m))
    if best[1] is None or best[0] <= 0:
        leaves[0] += 1
        return {"leaf": int(p1 >= 0.5), "p1": p1}
    j, t, m = best[1]
    return {"j": j, "t": t, "l": build_tree(X[m], y[m], d+1, max_d, min_leaf, min_imp, n_tot, leaves),
            "r": build_tree(X[~m], y[~m], d+1, max_d, min_leaf, min_imp, n_tot, leaves)}

def pred_probs(node, X):
    out = []
    for row in X:
        c = node
        while "leaf" not in c: c = c["l"] if row[c["j"]] <= c["t"] else c["r"]
        out.append(c["p1"])
    return np.array(out)

if __name__ == "__main__":
    print("=" * 88)
    print("TOPIC 8 LAB: COMPARING OVERFITTING CONTROL DEFENSES (14% LABEL NOISE)")
    print("=" * 88)
    configs = [
        ("Unconstrained (d=20, leaf=1)",  dict(max_d=20, min_leaf=1,  min_imp=0.0)),
        ("Depth Capped  (d=3,  leaf=1)",  dict(max_d=3,  min_leaf=1,  min_imp=0.0)),
        ("Leaf + Imp    (d=5,  leaf=10)", dict(max_d=5,  min_leaf=10, min_imp=0.01)),
    ]
    for label, kw in configs:
        lc = [0]
        m = build_tree(X_tr, y_tr, leaves=lc, **kw)
        tr_a = np.mean((pred_probs(m, X_tr) >= 0.5) == y_tr)
        te_a = np.mean((pred_probs(m, X_te) >= 0.5) == y_te)
        print(f"{label:30s} | Leaves={lc[0]:2d} | Train={tr_a*100:5.1f}% | Test={te_a*100:5.1f}% | Gap={(tr_a-te_a)*100:+5.1f}%")

    # Bonus: 15-Tree Bagged Ensemble (averaging unpruned/loose trees!)
    bag_probs = np.zeros(len(X_te))
    for b in range(15):
        bs_idx = rng.integers(0, len(X_tr), size=len(X_tr))
        bm = build_tree(X_tr[bs_idx], y_tr[bs_idx], max_d=6, min_leaf=4)
        bag_probs += pred_probs(bm, X_te) / 15.0
    bag_acc = float(np.mean((bag_probs >= 0.5) == y_te))
    print(f"{'15-Tree Bagged Forest (d=6,m=4)':30s} | Avg 15 trees | Test ={bag_acc*100:5.1f}%  <-- VARIANCE CRUSHED!")
    print("=" * 88)
