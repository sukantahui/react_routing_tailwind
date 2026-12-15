import numpy as np

# Topic 13 Lab: Two-Regime Showdown — Dense Signal (Ridge Wins!) vs Sparse Haystack (Lasso Wins!)
rng = np.random.default_rng(1313)

def eval_ridge_lasso(w_true, n_tr=55, n_te=120, sigma=0.8):
    p = len(w_true)
    X_tr = rng.normal(0, 1, (n_tr, p)); X_te = rng.normal(0, 1, (n_te, p))
    X_tr = (X_tr - X_tr.mean(0)) / X_tr.std(0); X_te = (X_te - X_te.mean(0)) / X_te.std(0)
    y_tr = X_tr @ w_true + rng.normal(0, sigma, n_tr)
    y_te = X_te @ w_true + rng.normal(0, sigma, n_te)
    yc = y_tr - y_tr.mean(); my = y_tr.mean()

    # Best Ridge over log grid (simple internal split on first 40 vs 15 for honest check, or fixed balanced sweep)
    best_r_mse, best_r_w = 1e9, None
    for lam in [0.5, 2.0, 8.0, 25.0, 60.0]:
        wr = np.linalg.solve(X_tr[:40].T @ X_tr[:40] + lam * np.eye(p), X_tr[:40].T @ (y_tr[:40] - y_tr[:40].mean()))
        mse_v = float(np.mean((X_tr[40:] @ wr + y_tr[:40].mean() - y_tr[40:]) ** 2))
        if mse_v < best_r_mse: best_r_mse, best_r_w = mse_v, lam
    w_ridge = np.linalg.solve(X_tr.T @ X_tr + best_r_w * np.eye(p), X_tr.T @ yc)

    # Best Lasso over alpha grid
    def fit_l(Xi, yi, a):
        m, d = Xi.shape; w = np.zeros(d); y0 = yi - yi.mean()
        for _ in range(120):
            for j in range(d):
                r = y0 - (Xi @ w - Xi[:, j] * w[j])
                z = float(np.dot(Xi[:, j], r)) / m
                w[j] = np.sign(z) * max(0.0, abs(z) - a)
        return w
    best_l_mse, best_a = 1e9, None
    for a in [0.05, 0.15, 0.25, 0.45]:
        wl = fit_l(X_tr[:40], y_tr[:40], a)
        mse_v = float(np.mean((X_tr[40:] @ wl + y_tr[:40].mean() - y_tr[40:]) ** 2))
        if mse_v < best_l_mse: best_l_mse, best_a = mse_v, a
    w_lasso = fit_l(X_tr, y_tr, best_a)

    mse_r_te = float(np.mean((X_te @ w_ridge + my - y_te) ** 2))
    mse_l_te = float(np.mean((X_te @ w_lasso + my - y_te) ** 2))
    return mse_r_te, mse_l_te, int(np.sum(w_lasso != 0))

# Regime 1: DENSE truth (all 40 features active) -> Ridge wins!
r_dense, l_dense, nz_d = eval_ridge_lasso(rng.normal(0, 0.35, 40))
# Regime 2: SPARSE truth (only 3 signals + 37 pure noise cols) -> Lasso wins cleanly!
w_sp = np.zeros(40); w_sp[:3] = [3.5, -2.5, 2.0]
r_sparse, l_sparse, nz_s = eval_ridge_lasso(w_sp)

assert r_dense < l_dense and l_sparse < r_sparse
print(f"Regime 1 (40/40 Dense Truth) -> Ridge Test MSE={r_dense:.3f} < Lasso Test MSE={l_dense:.3f} (RIDGE WINS!)")
print(f"Regime 2 (3/40 Sparse Truth) -> Lasso Test MSE={l_sparse:.3f} ({nz_s} active) < Ridge Test MSE={r_sparse:.3f} (LASSO WINS!) | PASS")
