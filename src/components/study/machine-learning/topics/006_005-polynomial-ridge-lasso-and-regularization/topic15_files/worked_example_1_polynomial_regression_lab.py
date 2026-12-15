import numpy as np

# Topic 15 Lab (Worked Example 1): Exact Degree-2 Vandermonde Normal Equations + Noisy Audit!
x = np.array([-2.0, -1.0, 0.0, 1.0, 2.0])
y_clean = np.array([5.0, 2.0, 1.0, 2.0, 5.0])
y_noisy = np.array([5.2, 1.8, 1.1, 2.2, 4.7])

Phi = np.column_stack([np.ones(len(x)), x, x ** 2])
G = Phi.T @ Phi
expected_G = np.array([[5, 0, 10], [0, 10, 0], [10, 0, 34]], dtype=float)
assert np.allclose(G, expected_G)

# 1. Clean Exact Fit -> w = [1, 0, 1] & Degree-1 R^2 = 0.000!
w1_lin = np.linalg.lstsq(Phi[:, :2], y_clean, rcond=None)[0]
r2_lin = 1.0 - float(np.sum((y_clean - Phi[:, :2] @ w1_lin) ** 2) / np.sum((y_clean - y_clean.mean()) ** 2))
w2_clean = np.linalg.solve(G, Phi.T @ y_clean)
assert np.isclose(r2_lin, 0.0) and np.allclose(w2_clean, [1.0, 0.0, 1.0])

# 2. Noisy Target Fit + Orthogonality Audit (Phi^T @ r == 0):
w2_noisy = np.linalg.solve(G, Phi.T @ y_noisy)
r_noisy = y_noisy - Phi @ w2_noisy
assert np.allclose(Phi.T @ r_noisy, 0.0, atol=1e-12)
pred_mid = float(np.array([1.0, 1.5, 1.5 ** 2]) @ w2_clean)
assert np.isclose(pred_mid, 3.25)

print("Gram Matrix Phi^T Phi =\n", G.astype(int))
print(f"Deg-1 Lin R^2 = {r2_lin:.3f} vs Deg-2 Clean w = {w2_clean.tolist()} (Pred @ x=1.5 -> {pred_mid:.2f})")
print(f"Noisy Fit w = {np.round(w2_noisy, 4).tolist()} | max|Phi^T r| = {np.max(np.abs(Phi.T @ r_noisy)):.2e} | PASS")
