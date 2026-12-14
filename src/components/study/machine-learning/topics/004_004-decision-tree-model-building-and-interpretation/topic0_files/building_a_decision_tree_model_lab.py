import numpy as np

# Topic 0: Complete Leak-Free Decision Tree Model Building Pipeline in Pure NumPy
rng = np.random.default_rng(42)
# Synthetic Credit Records: [CIBIL, Income_INR, Collateral(0/1), MissingIncomeNaNs]
N = 60
cibil = rng.integers(580, 820, size=N).astype(float)
inc   = rng.integers(18000, 95000, size=N).astype(float)
colat = rng.integers(0, 2, size=N).astype(float)
# Realistic true rule + mild label noise
y = (((cibil >= 695) & (inc >= 34000)) | ((cibil < 695) & (colat == 1))).astype(int)
inc[[4, 19, 41]] = np.nan  # Inject realistic missing incomes!

X_raw = np.column_stack([cibil, inc, colat])

# 1) Leak-Free Split BEFORE Computing Imputation Medians!
idx = rng.permutation(N)
tr_idx, te_idx = idx[:45], idx[45:]
X_tr, y_tr = X_raw[tr_idx].copy(), y[tr_idx]
X_te, y_te = X_raw[te_idx].copy(), y[te_idx]

# 2) Fit Median Imputer Strictly on X_train!
tr_medians = np.nanmedian(X_tr, axis=0)
for j in range(X_tr.shape[1]):
    X_tr[np.isnan(X_tr[:, j]), j] = tr_medians[j]
    X_te[np.isnan(X_te[:, j]), j] = tr_medians[j]  # Transform test with TRAIN median!

# 3) Fit Constrained CART (max_depth=3, min_samples_leaf=4)
def gini(lbls):
    if len(lbls) == 0: return 0.0
    p = np.mean(lbls == 1)
    return 1.0 - p**2 - (1 - p)**2

def fit_tree(X, y_cur, d=0, max_d=3, min_leaf=4):
    if len(np.unique(y_cur)) == 1 or d >= max_d or len(y_cur) < 2 * min_leaf:
        p1 = float(np.mean(y_cur == 1))
        return {"leaf": int(p1 >= 0.5), "prob": p1, "n": len(y_cur)}
    pg, best = gini(y_cur), (0.0, None)
    for j in range(X.shape[1]):
        u = np.sort(np.unique(X[:, j]))
        for i in range(len(u) - 1):
            t = 0.5 * (u[i] + u[i+1])
            m = X[:, j] <= t
            if m.sum() < min_leaf or (~m).sum() < min_leaf:
                continue
            wg = (m.sum()*gini(y_cur[m]) + (~m).sum()*gini(y_cur[~m])) / len(y_cur)
            if (pg - wg) > best[0]: best = (pg - wg, (j, t, m))
    if best[1] is None:
        return {"leaf": int(np.mean(y_cur) >= 0.5), "prob": float(np.mean(y_cur == 1)), "n": len(y_cur)}
    j, t, m = best[1]
    return {"j": j, "t": t, "l": fit_tree(X[m], y_cur[m], d+1, max_d, min_leaf), "r": fit_tree(X[~m], y_cur[~m], d+1, max_d, min_leaf)}

def predict_batch(node, X):
    out = []
    for row in X:
        cur = node
        while "leaf" not in cur:
            cur = cur["l"] if row[cur["j"]] <= cur["t"] else cur["r"]
        out.append(cur["leaf"])
    return np.array(out)

if __name__ == "__main__":
    model = fit_tree(X_tr, y_tr, max_d=3, min_leaf=4)
    tr_acc = np.mean(predict_batch(model, X_tr) == y_tr)
    te_acc = np.mean(predict_batch(model, X_te) == y_te)
    print("=" * 82)
    print("TOPIC 0 LAB: COMPLETE DECISION TREE MODEL BUILDING WORKFLOW (LEAK-FREE)")
    print("=" * 82)
    print(f"Train Median Imputer Fitted on Train Only: {tr_medians.round(1).tolist()}")
    print(f"Train Set Accuracy (n={len(y_tr)}): {tr_acc*100:.1f}% | Unseen Test Accuracy (n={len(y_te)}): {te_acc*100:.1f}%")
    print("=" * 82)
