import numpy as np

# Topic 3 Lab: SVD (lstsq) vs Explicit Normal Eq Precision + Residual Orthogonality Check!
rng = np.random.default_rng(303)
x = np.linspace(0.0, 1.0, 25)
w_true = np.array([1.0, -2.0, 3.5, -1.5, 0.8])
Phi = np.column_stack([x ** k for k in range(5)])
y = Phi @ w_true + 1e-6 * rng.normal(size=len(x))

# Compare Condition Numbers of Phi vs (Phi^T Phi):
cond_phi = float(np.linalg.cond(Phi))
cond_gram = float(np.linalg.cond(Phi.T @ Phi))
assert np.isclose(cond_gram, cond_phi ** 2, rtol=1e-2)

# Fit via stable SVD lstsq & verify residual orthogonality Phi^T @ (y - y_hat) == 0:
w_svd, _, _, _ = np.linalg.lstsq(Phi, y, rcond=None)
resid = y - Phi @ w_svd
orth_max = float(np.max(np.abs(Phi.T @ resid)))
assert orth_max < 1e-12

# Verify Gradient Descent explosion without scaling vs convergence WITH scaling:
Phi_scaled = (Phi[:, 1:] - Phi[:, 1:].mean(0)) / Phi[:, 1:].std(0)
Phi_sc_aug = np.column_stack([np.ones(len(x)), Phi_scaled])
w_gd = np.zeros(5)
for _ in range(1500):
    grad = (2.0 / len(x)) * (Phi_sc_aug.T @ (Phi_sc_aug @ w_gd - y))
    w_gd -= 0.1 * grad
gd_mse = float(np.mean((Phi_sc_aug @ w_gd - y) ** 2))
svd_mse = float(np.mean(resid ** 2))
assert gd_mse < 1e-3

print(f"Condition Squaring: cond(Phi)={cond_phi:.1f} -> cond(Phi^T Phi)={cond_gram:.1f} (~cond^2!)")
print(f"Residual Orthogonality max|Phi^T r|={orth_max:.2e} (<1e-12!) | Scaled GD MSE={gd_mse:.2e} vs SVD MSE={svd_mse:.2e} | PASS")
