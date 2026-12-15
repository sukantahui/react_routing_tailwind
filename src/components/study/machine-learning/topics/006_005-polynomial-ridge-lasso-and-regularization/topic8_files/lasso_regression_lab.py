import numpy as np

# Topic 8 Lab: Pure-NumPy Coordinate Descent Lasso Solver + Soft-Threshold Pruning on 30 Features!
rng = np.random.default_rng(808)
n, p = 80, 30
X = rng.normal(0, 1, size=(n, p))
X = (X - X.mean(0)) / X.std(0)
w_true = np.zeros(p)
w_true[0], w_true[1], w_true[2] = 4.0, -3.0, 2.0  # Only 3 true signals + 27 noise columns!
y = X @ w_true + 10.0 + rng.normal(0, 0.5, size=n)
y_c = y - y.mean()

def soft_thresh(z, alpha):
    if z > alpha: return z - alpha
    if z < -alpha: return z + alpha
    return 0.0

def fit_lasso_cd(X_in, yc_in, alpha, max_iter=300):
    m, d = X_in.shape
    w = np.zeros(d)
    col_norm2 = np.sum(X_in ** 2, axis=0) / m  # Equal 1.0 when standardized!
    for _ in range(max_iter):
        w_old = w.copy()
        for j in range(d):
            r_no_j = yc_in - (X_in @ w - X_in[:, j] * w[j])
            rho_j = float(np.dot(X_in[:, j], r_no_j)) / m
            w[j] = soft_thresh(rho_j, alpha) / col_norm2[j]
        if np.max(np.abs(w - w_old)) < 1e-6:
            break
    return w

alpha_max = float(np.max(np.abs(X.T @ y_c)) / n)
w_all_zero = fit_lasso_cd(X, y_c, alpha=alpha_max + 0.05)
w_sparse   = fit_lasso_cd(X, y_c, alpha=0.35)

assert np.all(w_all_zero == 0.0)
active_idx = np.where(np.abs(w_sparse) > 1e-8)[0]
assert set([0, 1, 2]).issubset(set(active_idx)) and len(active_idx) <= 8  # Zeroed >22 noise cols cleanly!

print(f"alpha_max = {alpha_max:.3f} -> weights above alpha_max = {int(np.sum(w_all_zero != 0))}/30 non-zero!")
print(f"Lasso (alpha=0.35): Active Features = {active_idx.tolist()} ({len(active_idx)}/30 kept!), Coefs[0..2]={np.round(w_sparse[:3], 2).tolist()} | PASS")
