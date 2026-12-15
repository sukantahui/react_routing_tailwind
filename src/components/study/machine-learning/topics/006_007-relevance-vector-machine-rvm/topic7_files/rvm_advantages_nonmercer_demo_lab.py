import numpy as np

# Topic 7 Lab: Demonstrating Non-Mercer Kernel Basis Compatibility (Indefinite Sigmoid Kernel) Inside RVM (Pure NumPy!)
rng = np.random.default_rng(707)
x = np.linspace(-3.0, 3.0, 50)
y_true = np.tanh(1.5 * x) + 0.3 * np.sin(2.0 * x)
y = y_true + rng.normal(0, 0.06, size=len(x))

# Build a strictly NON-MERCER / Indefinite Sigmoid Basis Matrix: K(x_i, x_j) = tanh(1.2 * x_i * x_j - 0.8)
K_non_mercer = np.tanh(1.2 * (x[:, None] * x[None, :]) - 0.8)
min_eig_kernel = float(np.min(np.linalg.eigvalsh(K_non_mercer)))
assert min_eig_kernel < -0.5  # Strictly NON-PSD! Standard Dual SVM QP loses convexity here!

# Feed the Non-Mercer Basis directly into RVM Regression: Hessian (beta Phi^T Phi + A) stays 100% Positive Definite!
Phi = np.column_stack([np.ones(len(x)), K_non_mercer])
N, M = Phi.shape
alpha = np.ones(M); beta = 50.0; active = np.arange(M)

for _ in range(150):
    Pa = Phi[:, active]
    H = np.diag(alpha[active]) + beta * (Pa.T @ Pa)
    # Confirm Hessian stays strictly Positive Definite EVERY step despite non-Mercer K!
    assert float(np.min(np.linalg.eigvalsh(H))) > 0.0
    Sigma = np.linalg.inv(H)
    mu = beta * (Sigma @ Pa.T @ y)
    gamma = 1.0 - alpha[active] * np.diag(Sigma)
    alpha[active] = np.clip(np.where(np.abs(mu) > 1e-6, gamma / (mu ** 2 + 1e-12), 1e10), 1e-6, 1e10)
    beta = max(1e-3, (N - float(np.sum(gamma))) / max(1e-6, float(np.sum((y - Pa @ mu) ** 2))))
    keep = alpha[active] < 1e3
    if np.sum(keep) >= 2:
        active = active[keep]

Pa_f = Phi[:, active]
mu_f = beta * (np.linalg.inv(np.diag(alpha[active]) + beta * (Pa_f.T @ Pa_f)) @ Pa_f.T @ y)
rmse = float(np.sqrt(np.mean((Pa_f @ mu_f - y_true) ** 2)))
n_rvs = int(np.sum(active > 0))

assert rmse < 0.05 and n_rvs <= 12

print(f"Non-Mercer Tanh Basis Min Eigenvalue = {min_eig_kernel:.3f} (INVALID for Dual SVM QP!)")
print(f"RVM Converged Smoothly -> Retained {n_rvs}/{N} Bases | Clean Fit RMSE = {rmse:.4f} | PASS")
