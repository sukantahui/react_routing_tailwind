import numpy as np

# Topic 10 Lab: Complete 5-Model Regression Comparison (Dummy, Linear, Poly-2 Ridge, Pruned Tree, Unpruned Tree!)
rng = np.random.default_rng(1020)
N = 300
x1 = rng.uniform(0, 10, size=N)   # Area factor
x2 = rng.uniform(0, 5, size=N)    # Age factor
# Smooth non-linear curved truth + noise!
y = 25.0 + 4.2 * x1 - 0.35 * (x1 ** 2) - 2.1 * x2 + 0.45 * (x1 * x2) + rng.normal(0, 2.2, N)
X = np.column_stack([x1, x2])

pool_i, test_i = np.arange(240), np.arange(240, 300)
folds = np.array_split(pool_i, 5)

def metrics_reg(yt, yp, mean_tr):
    rmse = float(np.sqrt(np.mean((yt - yp) ** 2)))
    mae  = float(np.mean(np.abs(yt - yp)))
    sst  = float(np.sum((yt - mean_tr) ** 2)) + 1e-12
    r2   = 1.0 - float(np.sum((yt - yp) ** 2)) / sst
    return rmse, mae, r2

def fit_poly_ridge(Xtr, ytr, Xev, deg=1, lam=1.0):
    def expand(A):
        cols = [A]
        if deg >= 2:
            cols.append(np.column_stack([A[:, 0]**2, A[:, 1]**2, A[:, 0]*A[:, 1]]))
        return np.hstack(cols)
    Ftr, Fev = expand(Xtr), expand(Xev)
    mu, sd = Ftr.mean(0), Ftr.std(0) + 1e-8
    Ztr = np.column_stack([np.ones(len(Ftr)), (Ftr - mu) / sd])
    Zev = np.column_stack([np.ones(len(Fev)), (Fev - mu) / sd])
    R = np.eye(Ztr.shape[1]) * lam; R[0, 0] = 0.0
    w = np.linalg.solve(Ztr.T @ Ztr + R, Ztr.T @ ytr)
    return Ztr @ w, Zev @ w

def fit_reg_tree(Xm, ym, d=0, max_d=None, min_leaf=1):
    if (max_d is not None and d >= max_d) or len(ym) < 2 * min_leaf or np.var(ym) < 1e-9:
        return {"leaf": float(np.mean(ym))}
    best = (1e18, None)
    for j in range(Xm.shape[1]):
        u = np.sort(np.unique(Xm[:, j]))
        for i in range(len(u) - 1):
            t = 0.5 * (u[i] + u[i+1]); m = Xm[:, j] <= t
            if m.sum() < min_leaf or (~m).sum() < min_leaf: continue
            sse = float(np.sum((ym[m] - ym[m].mean())**2) + np.sum((ym[~m] - ym[~m].mean())**2))
            if sse < best[0]: best = (sse, (j, t, m))
    if best[1] is None: return {"leaf": float(np.mean(ym))}
    j, t, m = best[1]
    return {"j": j, "t": t, "l": fit_reg_tree(Xm[m], ym[m], d+1, max_d, min_leaf), "r": fit_reg_tree(Xm[~m], ym[~m], d+1, max_d, min_leaf)}

def pred_tree(n, Xm):
    out = []
    for r in Xm:
        c = n
        while "leaf" not in c: c = c["l"] if r[c["j"]] <= c["t"] else c["r"]
        out.append(c["leaf"])
    return np.array(out)

if __name__ == "__main__":
    print("=" * 90)
    print("TOPIC 10 WORKED EX 2: 5-MODEL REGRESSION CV BENCHMARK (RMSE + MAE + R^2 + SEALED TEST)")
    print("=" * 90)
    models = [
        ("0) Dummy Mean Baseline",       "dummy"),
        ("1) Scaled Linear Ridge",       "lin"),
        ("2) Scaled Poly-2 Ridge",       "poly2"),
        ("3) Pruned Tree (D=3, L=8)",    "tree_p"),
        ("4) Unpruned Tree (D=None)",    "tree_u")
    ]
    best_name, best_key, best_rmse = None, None, 1e9
    for name, key in models:
        tr_r, va_r, va_m, va_r2 = [], [], [], []
        for k in range(5):
            va_k = folds[k]; tr_k = np.concatenate([folds[j] for j in range(5) if j != k])
            ytr, yva = y[tr_k], y[va_k]; m_tr = float(np.mean(ytr))
            if key == "dummy":
                ptr, pva = np.full(len(ytr), m_tr), np.full(len(yva), m_tr)
            elif key == "lin":
                ptr, pva = fit_poly_ridge(X[tr_k], ytr, X[va_k], deg=1, lam=1.0)
            elif key == "poly2":
                ptr, pva = fit_poly_ridge(X[tr_k], ytr, X[va_k], deg=2, lam=0.8)
            else:
                md, ml = (3, 8) if key == "tree_p" else (None, 1)
                t = fit_reg_tree(X[tr_k], ytr, max_d=md, min_leaf=ml)
                ptr, pva = pred_tree(t, X[tr_k]), pred_tree(t, X[va_k])
            rt, _, _ = metrics_reg(ytr, ptr, m_tr)
            rv, mv, r2v = metrics_reg(yva, pva, m_tr)
            tr_r.append(rt); va_r.append(rv); va_m.append(mv); va_r2.append(r2v)
        m_cv = float(np.mean(va_r))
        print(f"{name:28s} | Tr RMSE:{np.mean(tr_r):5.2f} | CV RMSE:{m_cv:5.2f}+/-{np.std(va_r):4.2f} | MAE:{np.mean(va_m):5.2f} | R^2:{np.mean(va_r2):5.2f}")
        if m_cv < best_rmse:
            best_rmse, best_name, best_key = m_cv, name, key

    # Certify CV Winner Strictly ONCE on Locked X_test!
    _, p_te = fit_poly_ridge(X[pool_i], y[pool_i], X[test_i], deg=2, lam=0.8) if best_key == "poly2" else (None, np.zeros(len(test_i)))
    if best_key == "poly2":
        te_r, te_m, te_r2 = metrics_reg(y[test_i], p_te, float(np.mean(y[pool_i])))
        print("-" * 90)
        print(f"WINNER ON CV: {best_name} | SEALED X_TEST (n={len(test_i)}): RMSE={te_r:.2f}, MAE={te_m:.2f}, R^2={te_r2:.3f}, RMSE/MAE={te_r/te_m:.2f}")
    print("=" * 90)
