import numpy as np

# Topic 13 Lab: Side-by-Side 4-Model Accuracy Leaderboard on Identical 5-Fold CV + Sealed Test!
rng = np.random.default_rng(1313)
N = 320
x1 = rng.normal(0, 1, size=N)
x2 = rng.normal(0, 1, size=N)
# Non-trivial multi-factor boundary (XOR-like quadrant + noise!)
y_raw = (((x1 > -0.2) & (x2 > -0.3)) | ((x1 < -1.1) & (x2 < -1.0))).astype(int)
y = np.where(rng.random(N) < 0.08, 1 - y_raw, y_raw)  # 8% label noise
X = np.column_stack([x1, x2, rng.normal(0, 1, size=(N, 2))])  # 2 signal + 2 noise cols

# Lock 80% CV-Pool (256 rows) & 20% Sealed Test (64 rows)
perm = rng.permutation(N)
pool_i, test_i = perm[:256], perm[256:]
folds = np.array_split(pool_i, 5)

def gini(lbls):
    if len(lbls) == 0: return 0.0
    p = np.mean(lbls == 1); return 1.0 - p**2 - (1 - p)**2

def fit_cart(Xm, ym, d=0, max_d=None, min_leaf=1):
    if len(np.unique(ym)) == 1 or (max_d is not None and d >= max_d) or len(ym) < 2 * min_leaf:
        return {"leaf": int(np.mean(ym) >= 0.5)}
    pg, best = gini(ym), (0.0, None)
    for j in range(Xm.shape[1]):
        u = np.sort(np.unique(Xm[:, j]))
        for i in range(len(u) - 1):
            t = 0.5 * (u[i] + u[i+1]); m = Xm[:, j] <= t
            if m.sum() < min_leaf or (~m).sum() < min_leaf: continue
            wg = (m.sum()*gini(ym[m]) + (~m).sum()*gini(ym[~m])) / len(ym)
            if (pg - wg) > best[0]: best = (pg - wg, (j, t, m))
    if best[1] is None: return {"leaf": int(np.mean(ym) >= 0.5)}
    j, t, m = best[1]
    return {"j": j, "t": t, "l": fit_cart(Xm[m], ym[m], d+1, max_d, min_leaf), "r": fit_cart(Xm[~m], ym[~m], d+1, max_d, min_leaf)}

def pred_acc(node, Xm, ym):
    out = []
    for row in Xm:
        c = node
        while "leaf" not in c: c = c["l"] if row[c["j"]] <= c["t"] else c["r"]
        out.append(c["leaf"])
    return float(np.mean(np.array(out) == ym)) * 100

if __name__ == "__main__":
    print("=" * 88)
    print("TOPIC 13 WORKED EX 2: 4-MODEL TRAINING vs CV ACCURACY LEADERBOARD (SHARED 5 FOLDS)")
    print("=" * 88)
    configs = [
        ("1) Dummy Majority (Depth 0)",  0, 1, "BASELINE FLOOR"),
        ("2) Rigid Stump (Depth 1)",     1, 1, "HIGH BIAS (UNDERFIT)"),
        ("3) Tuned Balanced (D=3, L=8)", 3, 8, "SWEET SPOT WINNER!"),
        ("4) Unpruned Wild (D=None)", None, 1, "HIGH VARIANCE (OVERFIT)")
    ]
    winner = None
    best_cv = -1.0
    for name, md, ml, tag in configs:
        tr_scores, va_scores = [], []
        for k in range(5):
            va_k = folds[k]; tr_k = np.concatenate([folds[j] for j in range(5) if j != k])
            if md == 0:
                maj = int(np.mean(y[tr_k]) >= 0.5)
                tr_scores.append(float(np.mean(maj == y[tr_k])) * 100)
                va_scores.append(float(np.mean(maj == y[va_k])) * 100)
            else:
                tree = fit_cart(X[tr_k], y[tr_k], max_d=md, min_leaf=ml)
                tr_scores.append(pred_acc(tree, X[tr_k], y[tr_k]))
                va_scores.append(pred_acc(tree, X[va_k], y[va_k]))
        mtr, mva, sva = np.mean(tr_scores), np.mean(va_scores), np.std(va_scores)
        print(f"{name:29s} | Train: {mtr:5.1f}% | 5-Fold CV: {mva:5.1f}% +/- {sva:4.2f}% | Gap: {mtr-mva:+5.1f}% | {tag}")
        if mva > best_cv and md is not None and md > 0:
            best_cv, winner = mva, (name, md, ml)

    # Certify CV Winner Strictly ONCE on Locked X_test!
    win_tree = fit_cart(X[pool_i], y[pool_i], max_d=winner[1], min_leaf=winner[2])
    sealed_acc = pred_acc(win_tree, X[test_i], y[test_i])
    print("-" * 88)
    print(f"FINAL SEALED TEST AUDIT ({winner[0]} on N_test={len(test_i)}): Test Accuracy = {sealed_acc:.1f}%!")
    print("=" * 88)
