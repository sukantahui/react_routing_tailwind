import numpy as np

# Topic 2 Lab: Proving Regularized Objective (Risk + 0.5*lam*||w||^2) Repairs Singular & Correlated Hessians!
rng = np.random.default_rng(752)
N, P = 12, 20  # Underdetermined P > N!
X = rng.normal(0, 1.0, size=(N, P))
w_true = np.zeros(P); w_true[:4] = [2.0, -1.5, 1.0, -0.8]
y = X @ w_true + rng.normal(0, 0.25, size=N)

# 1. Pure Empirical Risk Hessian H_emp = (X^T X) / N has P - N = 8 exact ZERO eigenvalues!
H_emp = (X.T @ X) / N
eigs_emp = np.linalg.eigvalsh(H_emp)
zero_eigs = int(np.sum(eigs_emp < 1e-10))
assert zero_eigs == (P - N)  # Singular non-unique valley!

# 2. Upgrading Loss -> Regularized Structural Risk Objective J(w) = Risk + (lam/2)*||w||^2
lam = 0.8
H_obj = H_emp + lam * np.eye(P)
eigs_obj = np.linalg.eigvalsh(H_obj)
assert float(np.min(eigs_obj)) >= lam - 1e-12  # Strictly Positive Definite! Unique optimum!

# 3. Correlated ill-conditioned test: ERM memorizes noise into collinear cancelling weights (blows up test!)
rng2 = np.random.default_rng(752)
N2, P2 = 25, 22
Z = rng2.normal(0, 1.0, (N2, 4))
X2 = np.hstack([Z, Z[:, :4] + 0.02 * rng2.normal(0, 1, (N2, 4)), rng2.normal(0, 1.0, (N2, P2 - 8))])
w_t2 = np.zeros(P2); w_t2[:4] = [2.0, -1.5, 1.0, -0.8]
y2 = X2 @ w_t2 + rng2.normal(0, 1.2, size=N2)

Z_te = rng2.normal(0, 1.0, (500, 4))
X_te = np.hstack([Z_te, Z_te[:, :4] + 0.02 * rng2.normal(0, 1, (500, 4)), rng2.normal(0, 1.0, (500, P2 - 8))])
y_te = X_te @ w_t2

w_erm, _, _, _ = np.linalg.lstsq(X2, y2, rcond=None)
w_obj = np.linalg.solve((X2.T @ X2) / N2 + lam * np.eye(P2), (X2.T @ y2) / N2)

mse_erm_train = float(np.mean((X2 @ w_erm - y2) ** 2))
mse_erm_test  = float(np.mean((X_te @ w_erm - y_te) ** 2))
mse_obj_test  = float(np.mean((X_te @ w_obj - y_te) ** 2))
assert mse_erm_train < 0.8 and mse_obj_test < mse_erm_test * 0.10

print(f"P>N Zero-Eigs = {zero_eigs} -> Reg Min-Eig={np.min(eigs_obj):.2f} | Collinear Test MSE: ERM={mse_erm_test:.2f} vs Regularized Obj={mse_obj_test:.2f} | PASS")
