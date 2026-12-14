import numpy as np

# Topic 11 Lab: Pure NumPy CART Tree Depth Sweep (Depth 1..10) Showing Exponential Leaf Overfit!
rng = np.random.default_rng(1111)
N = 280
x1 = rng.uniform(0, 100, size=N)
x2 = rng.uniform(0, 100, size=N)
# Smooth diagonal-rectangle rule + 11% label flip noise!
y_clean = ((x1 >= 48) & (x2 >= 42)).astype(int)
flips = rng.random(N) < 0.11
y = np.where(flips, 1 - y_clean, y_clean)
X = np.column_stack([x1, x2])

X_tr, y_tr = X[:180], y[:180]
X_te, y_te = X[180:], y[180:]

def gini(lbls):
    if len(lbls) == 0: return 0.0
    p = np.mean(lbls == 1)
    return 1.0 - p**2 - (1.0 - p)**2

def build_cart(Xm, ym, d=0, max_d=3, min_leaf=1):
    if len(np.unique(ym)) == 1 or (max_d is not None and d >= max_d) or len(ym) < 2 * min_leaf:
        return {"leaf": int(np.mean(ym) >= 0.5)}
    pg, best = gini(ym), (0.0, None)
    for j in range(Xm.shape[1]):
        u = np.sort(np.unique(Xm[:, j]))
        for i in range(len(u) - 1):
            t = 0.5 * (u[i] + u[i+1])
            m = Xm[:, j] <= t
            if m.sum() < min_leaf or (~m).sum() < min_leaf: continue
            wg = (m.sum()*gini(ym[m]) + (~m).sum()*gini(ym[~m])) / len(ym)
            if (pg - wg) > best[0]: best = (pg - wg, (j, t, m))
    if best[1] is None:
        return {"leaf": int(np.mean(ym) >= 0.5)}
    j, t, m = best[1]
    return {"j": j, "t": t, "l": build_cart(Xm[m], ym[m], d+1, max_d, min_leaf), "r": build_cart(Xm[~m], ym[~m], d+1, max_d, min_leaf)}

def count_leaves(node):
    return 1 if "leaf" in node else count_leaves(node["l"]) + count_leaves(node["r"])

def acc_tree(node, Xm, ym):
    out = []
    for row in Xm:
        c = node
        while "leaf" not in c:
            c = c["l"] if row[c["j"]] <= c["t"] else c["r"]
        out.append(c["leaf"])
    return float(np.mean(np.array(out) == ym)) * 100

if __name__ == "__main__":
    print("=" * 84)
    print("TOPIC 11 LAB: HOW MAX_DEPTH DRIVES EXPONENTIAL LEAVES & TEST DEGRADATION (11% NOISE)")
    print("=" * 84)
    for md in [1, 2, 3, 5, 8, None]:
        tree = build_cart(X_tr, y_tr, max_d=md, min_leaf=1)
        lv = count_leaves(tree)
        tr_a, te_a = acc_tree(tree, X_tr, y_tr), acc_tree(tree, X_te, y_te)
        lbl = str(md) if md is not None else "None"
        state = "UNDERFIT" if md == 1 else ("SWEET SPOT!" if md in (2, 3) else "OVERFITTING NOISE!")
        print(f"max_depth={lbl:4s} | Leaves={lv:2d} (Avg {180/lv:4.1f} rows/leaf) | Train: {tr_a:5.1f}% | Test: {te_a:5.1f}% | Gap: {tr_a-te_a:+5.1f}% -> {state}")
    print("=" * 84)
