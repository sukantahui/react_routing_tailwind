import numpy as np

# Topic 12 Lab: Proving Dual Linear Kernel Gram Matrix == Primal w^T x AND Keerthi-Lin (gamma -> 0 RBF ~ Linear)!
rng = np.random.default_rng(1212)
X = rng.normal(0, 1, size=(12, 5))
z = rng.normal(0, 1, size=5)
alpha_y = rng.normal(0, 1, size=12)

# 1. Dual sum using K_lin(x_i, z) vs Collapsed Primal dot w^T z:
K_lin_vec = X @ z
dual_score = float(np.dot(alpha_y, K_lin_vec))
w_collapsed = np.sum(alpha_y[:, None] * X, axis=0)
primal_score = float(np.dot(w_collapsed, z))
assert np.isclose(dual_score, primal_score)

# 2. Keerthi-Lin Check: Normalize RBF deviation (1 - exp(-g||x-z||^2)) / (2*g) converges to x^T z (up to ||x||^2, ||z||^2 bias/norm)!
# Specifically on unit-norm rows (||x_i|| = ||z|| = 1 -> constant 1!), (exp(-g||x-z||^2) - exp(-2g)) / (2g) ~ x^T z cleanly!
X_u = X / np.linalg.norm(X, axis=1, keepdims=True)
z_u = z / np.linalg.norm(z)
gamma_tiny = 1e-5
sq_dist_u = np.sum((X_u - z_u) ** 2, axis=1)  # == 2 - 2*(x_u . z_u)
K_rbf_tiny = np.exp(-gamma_tiny * sq_dist_u)
# Rescaled affine transform of small-gamma RBF matches exact Linear Kernel dot products on unit sphere:
approx_lin = (K_rbf_tiny - np.exp(-2.0 * gamma_tiny)) / (2.0 * gamma_tiny)
exact_lin = X_u @ z_u
max_err = float(np.max(np.abs(approx_lin - exact_lin)))
assert max_err < 1e-4

print(f"Dual Sum Score = {dual_score:.6f} == Primal Collapsed w^T z = {primal_score:.6f}")
print(f"Keerthi-Lin Unit-Sphere Small-Gamma RBF vs Exact Linear Max Error = {max_err:.2e} | PASS")
