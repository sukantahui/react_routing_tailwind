import numpy as np

# Topic 6 Lab: Head-to-Head Sparsity Benchmark: Kernel Ridge (Dense) vs L1 Coordinate Proxy vs RVM ARD (Pure NumPy!)
rng = np.random.default_rng(606)
x = np.linspace(-4.0, 4.0, 50)
y_true = np.cos(1.2 * x) * np.exp(-0.15 * (x ** 2))
y = y_true + rng.normal(0, 0.08, size=len(x))

Phi_k = np.exp(-0.5 * (x[:, None] - x[None, :]) ** 2)
Phi = np.column_stack([np.ones(len(x)), Phi_k])
N, M = Phi.shape

# 1. Kernel Ridge Regression (L2 Penalty -> 100% DENSE!):
w_krr = np.linalg.solve(Phi.T @ Phi + 0.05 * np.eye(M), Phi.T @ y)
nnz_krr = int(np.sum(np.abs(w_krr[1:]) > 1e-4))

# 2. L1 Lasso Coordinate Descent on same Phi Basis -> Moderate Convex Sparsity!
w_l1 = np.zeros(M)
soft = lambda z, lam: np.sign(z) * max(0.0, abs(z) - lam)
norms2 = np.sum(Phi ** 2, axis=0)
for _ in range(300):
    for j in range(M):
        r = y - (Phi @ w_l1 - Phi[:, j] * w_l1[j])
        w_l1[j] = (np.dot(Phi[:, j], r) / norms2[j]) if j == 0 else (soft(float(np.dot(Phi[:, j], r)), 0.45) / norms2[j])
nnz_l1 = int(np.sum(np.abs(w_l1[1:]) > 1e-4))

# 3. Sparse Bayesian RVM ARD -> Extreme Prototype Sparsity!
alpha = np.ones(M); beta = 20.0; active = np.arange(M)
for _ in range(150):
    Pa = Phi[:, active]
    Sigma = np.linalg.inv(np.diag(alpha[active]) + beta * (Pa.T @ Pa))
    mu = beta * (Sigma @ Pa.T @ y)
    gamma = 1.0 - alpha[active] * np.diag(Sigma)
    alpha[active] = np.clip(np.where(np.abs(mu) > 1e-6, gamma / (mu ** 2 + 1e-12), 1e10), 1e-6, 1e10)
    beta = max(1e-3, (N - float(np.sum(gamma))) / max(1e-6, float(np.sum((y - Pa @ mu) ** 2))))
    keep = alpha[active] < 1e5
    if np.sum(keep) >= 2:
        active = active[keep]
w_rvm = np.zeros(M); w_rvm[active] = beta * (np.linalg.inv(np.diag(alpha[active]) + beta * (Phi[:, active].T @ Phi[:, active])) @ Phi[:, active].T @ y)
nnz_rvm = int(np.sum(active > 0))

rmse_krr = float(np.sqrt(np.mean((Phi @ w_krr - y_true) ** 2)))
rmse_l1 = float(np.sqrt(np.mean((Phi @ w_l1 - y_true) ** 2)))
rmse_rvm = float(np.sqrt(np.mean((Phi @ w_rvm - y_true) ** 2)))

assert nnz_krr == N                      # KRR stays 100% dense (50/50)!
assert nnz_rvm < nnz_l1 < nnz_krr        # RVM strictly sparsest (< L1 < Dense KRR)!
assert rmse_rvm <= rmse_l1 + 0.015       # RVM matches or beats L1 accuracy WITHOUT shrinkage bias!

print(f"SPARSITY COMPARISON (N={N} Candidates):")
print(f"  1. Kernel Ridge (L2)  : Active={nnz_krr:2d}/{N} (0% Sparse)   | Clean RMSE={rmse_krr:.4f}")
print(f"  2. Lasso Kernel (L1)  : Active={nnz_l1:2d}/{N} ({100*(1-nnz_l1/N):4.1f}% Sparse) | Clean RMSE={rmse_l1:.4f}")
print(f"  3. Sparse Bayes (RVM) : Active={nnz_rvm:2d}/{N} ({100*(1-nnz_rvm/N):4.1f}% Sparse) | Clean RMSE={rmse_rvm:.4f} | PASS")
