import numpy as np

# Worked Example 3: 5-Fold CV Forensic Audit Comparing Stump (d=1), Balanced (d=3, m=8), and Deep Unpruned (d=12, m=1)
rng = np.random.default_rng(303)
N = 200
X = rng.uniform(0, 100, size=(N, 4))  # 2 signal features + 2 pure noise cols!
y = (((X[:, 0] >= 52) & (X[:, 1] >= 44)) | ((X[:, 0] < 30) & (X[:, 1] >= 72))).astype(int)
flips = rng.random(N) < 0.11  # 11% realistic noise!
y[flips] = 1 - y[flips]

def gini(arr):
    if len(arr) == 0: return 0.0
    p = np.mean(arr == 1)
    return 1.0 - p**2 - (1 - p)**2

def build(Xm, ym, d, max_d, min_leaf, leaf_sizes):
    if len(np.unique(ym)) == 1 or len(ym) < 2*min_leaf or d >= max_d:
        leaf_sizes.append(len(ym))
        return {"leaf": int(np.mean(ym) >= 0.5)}
    pg, best = gini(ym), (0.0, None)
    for j in range(Xm.shape[1]):
        u = np.sort(np.unique(Xm[:, j]))
        for i in range(len(u) - 1):
            t = 0.5 * (u[i] + u[i+1])
            m = Xm[:, j] <= t
            if m.sum() < min_leaf or (~m).sum() < min_leaf: continue
            g = pg - (m.sum()*gini(ym[m]) + (~m).sum()*gini(ym[~m])) / len(ym)
            if g > best[0]: best = (g, (j, t, m))
    if best[1] is None or best[0] <= 0:
        leaf_sizes.append(len(ym))
        return {"leaf": int(np.mean(ym) >= 0.5)}
    j, t, m = best[1]
    return {"j": j, "t": t,
            "l": build(Xm[m], ym[m], d+1, max_d, min_leaf, leaf_sizes),
            "r": build(Xm[~m], ym[~m], d+1, max_d, min_leaf, leaf_sizes)}

def acc(node, Xm, ym):
    ok = 0
    for r, yt in zip(Xm, ym):
        c = node
        while "leaf" not in c: c = c["l"] if r[c["j"]] <= c["t"] else c["r"]
        if c["leaf"] == yt: ok += 1
    return ok / len(ym)

if __name__ == "__main__":
    perm = rng.permutation(N)
    folds = np.array_split(perm, 5)
    tiers = [
        ("Shallow Stump (d=1, leaf=1)",     1, 1),
        ("Balanced Reg  (d=3, leaf=8)",     3, 8),
        ("Unpruned Deep (d=12, leaf=1)",   12, 1),
    ]
    print("=" * 92)
    print("TOPIC 11 LAB: WORKED EX 3 - 5-FOLD CV AUDIT OF SHALLOW vs BALANCED vs DEEP TREES")
    print("=" * 92)
    for nm, md, ml in tiers:
        tr_scores, val_scores, n_leaves_list, fragile_list = [], [], [], []
        for f in range(5):
            va_idx = folds[f]
            tr_idx = np.concatenate([folds[k] for k in range(5) if k != f])
            ls = []
            dt = build(X[tr_idx], y[tr_idx], 0, md, ml, ls)
            tr_scores.append(acc(dt, X[tr_idx], y[tr_idx]))
            val_scores.append(acc(dt, X[va_idx], y[va_idx]))
            n_leaves_list.append(len(ls))
            fragile_list.append(sum(1 for s in ls if s <= 2))
        gap = (np.mean(tr_scores) - np.mean(val_scores)) * 100
        print(f"{nm:28s} | Leaves={np.mean(n_leaves_list):4.1f} (Tiny<=2: {np.mean(fragile_list):4.1f}) | Train={np.mean(tr_scores)*100:5.1f}% | 5-CV={np.mean(val_scores)*100:5.1f}% ± {np.std(val_scores)*100:4.1f}% | Gap={gap:+5.1f}%")
    print("=" * 92)
