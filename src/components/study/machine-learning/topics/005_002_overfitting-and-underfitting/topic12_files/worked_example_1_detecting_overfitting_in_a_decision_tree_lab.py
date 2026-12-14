import numpy as np

# Topic 12 Lab: Forensic Overfitting Detection & Full Repair Walkthrough on Noisy Credit Tree
rng = np.random.default_rng(1212)
N = 260
cibil   = rng.integers(580, 820, size=N).astype(float)
income  = rng.integers(20000, 95000, size=N).astype(float)
noisy_id = rng.normal(5000, 1500, size=N)  # High-cardinality zero-signal distractor!

y_clean = (((cibil >= 695) & (income >= 42000)) | (cibil >= 760)).astype(int)
flips = rng.random(N) < 0.09
y = np.where(flips, 1 - y_clean, y_clean)
X = np.column_stack([cibil, income, noisy_id])
cols = ["CIBIL", "Income", "NoisyID"]

X_tr, y_tr = X[:180], y[:180]
X_te, y_te = X[180:], y[180:]

def gini(lbls):
    if len(lbls) == 0: return 0.0
    p = np.mean(lbls == 1)
    return 1.0 - p**2 - (1.0 - p)**2

def fit_tree(Xm, ym, d=0, max_d=None, min_leaf=1, mdi=None):
    if mdi is None: mdi = np.zeros(Xm.shape[1])
    if len(np.unique(ym)) == 1 or (max_d is not None and d >= max_d) or len(ym) < 2 * min_leaf:
        return {"leaf": int(np.mean(ym) >= 0.5)}, mdi
    pg, best = gini(ym), (0.0, None)
    for j in range(Xm.shape[1]):
        u = np.sort(np.unique(Xm[:, j]))
        for i in range(len(u) - 1):
            t = 0.5 * (u[i] + u[i+1])
            m = Xm[:, j] <= t
            if m.sum() < min_leaf or (~m).sum() < min_leaf: continue
            wg = (m.sum()*gini(ym[m]) + (~m).sum()*gini(ym[~m])) / len(ym)
            gain = (len(ym) / len(y_tr)) * (pg - wg)
            if (pg - wg) > best[0]: best = (pg - wg, (j, t, m, gain))
    if best[1] is None:
        return {"leaf": int(np.mean(ym) >= 0.5)}, mdi
    j, t, m, gain = best[1]
    mdi[j] += gain
    l_n, mdi = fit_tree(Xm[m], ym[m], d+1, max_d, min_leaf, mdi)
    r_n, mdi = fit_tree(Xm[~m], ym[~m], d+1, max_d, min_leaf, mdi)
    return {"j": j, "t": t, "l": l_n, "r": r_n}, mdi

def n_leaves(n): return 1 if "leaf" in n else n_leaves(n["l"]) + n_leaves(n["r"])
def pred_acc(n, Xm, ym):
    p = []
    for r in Xm:
        c = n
        while "leaf" not in c: c = c["l"] if r[c["j"]] <= c["t"] else c["r"]
        p.append(c["leaf"])
    return float(np.mean(np.array(p) == ym)) * 100

if __name__ == "__main__":
    print("=" * 84)
    print("TOPIC 12 WORKED EX 1: FORENSIC DETECTION & REPAIR OF OVERFITTED DECISION TREE")
    print("=" * 84)
    t1, mdi1 = fit_tree(X_tr, y_tr, max_d=None, min_leaf=1)
    mdi1 /= mdi1.sum()
    base_te = pred_acc(t1, X_te, y_te)
    # Test Permutation Drop on Broken Model
    perm_drops = []
    for j in range(3):
        Xp = X_te.copy(); Xp[:, j] = rng.permutation(Xp[:, j])
        perm_drops.append(round(base_te - pred_acc(t1, Xp, y_te), 2))

    print(f"[BEFORE v1] Unbounded Tree | Leaves={n_leaves(t1):2d} ({180/n_leaves(t1):4.1f} rows/leaf) | Train={pred_acc(t1,X_tr,y_tr):5.1f}% | Test={base_te:5.1f}% (OVERFIT!)")
    print(f"  False Train MDI Shares  : {dict(zip(cols, np.round(mdi1, 3).tolist()))}")
    print(f"  Honest Test Perm Drops %: {dict(zip(cols, perm_drops))}  <- Exposes NoisyID!")

    # Step 2: Drop NoisyID + Fit Constrained Tree (max_depth=3, min_leaf=10)
    t2, _ = fit_tree(X_tr[:, :2], y_tr, max_d=3, min_leaf=10)
    print(f"[AFTER  v2] Clean+Pruned   | Leaves={n_leaves(t2):2d} ({180/n_leaves(t2):4.1f} rows/leaf) | Train={pred_acc(t2,X_tr[:,:2],y_tr):5.1f}% | Test={pred_acc(t2,X_te[:,:2],y_te):5.1f}% -> FIXED!")
    print("=" * 84)
