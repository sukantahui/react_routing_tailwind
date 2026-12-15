import numpy as np

# Topic 14 Lab: Rescuing Overfit Degree-8 Polynomial via Ridge + Proving Bishop Input-Noise == L2 Equivalence!
rng = np.random.default_rng(1414)
f_true = lambda t: np.cos(1.6 * t)

x_tr = np.linspace(-2.0, 2.0, 9)
y_tr = f_true(x_tr) + rng.normal(0, 0.35, size=len(x_tr))
x_te = np.linspace(-2.0, 2.0, 60)
y_te = f_true(x_te) + rng.normal(0, 0.35, size=len(x_te))

# Expand to high degree d = 8 & standardize features properly!
P_tr = np.column_stack([x_tr ** k for k in range(1, 9)])
P_te = np.column_stack([x_te ** k for k in range(1, 9)])
mu, sd = P_tr.mean(0), P_tr.std(0); my = y_tr.mean()
P_tr_s = (P_tr - mu) / sd; P_te_s = (P_te - mu) / sd; y_tr_c = y_tr - my

# Unregularized d=8 OLS vs Regularized d=8 Ridge:
w_ols = np.linalg.solve(P_tr_s.T @ P_tr_s + 1e-10 * np.eye(8), P_tr_s.T @ y_tr_c)
w_rid = np.linalg.solve(P_tr_s.T @ P_tr_s + 0.8 * np.eye(8), P_tr_s.T @ y_tr_c)

tr_ols = float(np.mean((P_tr_s @ w_ols + my - y_tr) ** 2))
te_ols = float(np.mean((P_te_s @ w_ols + my - y_te) ** 2))
tr_rid = float(np.mean((P_tr_s @ w_rid + my - y_tr) ** 2))
te_rid = float(np.mean((P_te_s @ w_rid + my - y_te) ** 2))

assert tr_ols < tr_rid                   # OLS memorizes train tighter
assert te_rid < te_ols * 0.5             # Yet Ridge slashes real Test MSE dramatically!
assert np.linalg.norm(w_rid) < np.linalg.norm(w_ols) * 0.25

# Bishop Theorem Monte Carlo Verification: Adding N(0, sigma_j^2) jitter on X approximates Ridge lam = n * sigma_j^2!
X_j = rng.normal(0, 1, (50, 4)); y_j = 2 * X_j[:, 0] - X_j[:, 1] + rng.normal(0, 0.3, 50)
sig_jit = 0.6
X_aug_jit = np.vstack([X_j + rng.normal(0, sig_jit, X_j.shape) for _ in range(150)])
y_aug_jit = np.tile(y_j, 150)
w_jit, _, _, _ = np.linalg.lstsq(X_aug_jit, y_aug_jit, rcond=None)
lam_equiv = len(X_j) * (sig_jit ** 2)
w_rid_eq = np.linalg.solve(X_j.T @ X_j + lam_equiv * np.eye(4), X_j.T @ y_j)
assert np.allclose(w_jit, w_rid_eq, atol=0.12)

print(f"Deg-8 Polynomial: OLS (Train={tr_ols:.4f}, Test={te_ols:.3f}, ||w||={np.linalg.norm(w_ols):.1f}) -> Ridge (Train={tr_rid:.4f}, Test={te_rid:.3f}, ||w||={np.linalg.norm(w_rid):.2f})")
print(f"Bishop Noise==Ridge Match: Jitter w={np.round(w_jit, 2).tolist()} ~ Eq Ridge w={np.round(w_rid_eq, 2).tolist()} | PASS")
