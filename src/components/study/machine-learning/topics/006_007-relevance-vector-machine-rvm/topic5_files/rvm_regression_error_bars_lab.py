import numpy as np

# Topic 5 Lab: Exact RVM Conjugate Regression on Noisy Sinc Curve + Predictive Uncertainty Coverage (Pure NumPy!)
rng = np.random.default_rng(505)
x_tr = np.linspace(-8.0, 8.0, 75)
f_sinc = lambda t: np.where(np.abs(t) < 1e-8, 1.0, np.sin(t) / t)
true_sigma = 0.08
y_tr = f_sinc(x_tr) + rng.normal(0, true_sigma, size=len(x_tr))

# Basis matrix (gamma = 0.25 RBF):
rbf = lambda A, B: np.column_stack([np.ones(len(A)), np.exp(-0.25 * (A[:, None] - B[None, :]) ** 2)])
Phi_tr = rbf(x_tr, x_tr)
N, M = Phi_tr.shape

alpha = np.ones(M) * 1.0
beta = 10.0
active = np.arange(M)

for _ in range(180):
    Pa = Phi_tr[:, active]
    Sigma = np.linalg.inv(np.diag(alpha[active]) + beta * (Pa.T @ Pa))
    mu = beta * (Sigma @ Pa.T @ y_tr)
    gamma = 1.0 - alpha[active] * np.diag(Sigma)
    alpha[active] = np.clip(np.where(np.abs(mu) > 1e-6, gamma / (mu ** 2 + 1e-12), 1e10), 1e-6, 1e10)
    resid = y_tr - Pa @ mu
    beta = max(1e-3, (N - float(np.sum(gamma))) / max(1e-6, float(np.dot(resid, resid))))
    keep = alpha[active] < 1e6
    if np.sum(keep) >= 2:
        active = active[keep]

# Final posterior covariance on strictly pruned active RVs:
Pa_f = Phi_tr[:, active]
Sigma_f = np.linalg.inv(np.diag(alpha[active]) + beta * (Pa_f.T @ Pa_f))
mu_f = beta * (Sigma_f @ Pa_f.T @ y_tr)

# Evaluate dense unseen test grid + 95% credible band coverage [mean - 1.96*std, mean + 1.96*std]:
x_te = np.linspace(-7.8, 7.8, 200)
y_te_noisy = f_sinc(x_te) + rng.normal(0, true_sigma, size=len(x_te))
Phi_te = rbf(x_te, x_tr)[:, active]
pred_mean = Phi_te @ mu_f
pred_std = np.sqrt((1.0 / beta) + np.sum((Phi_te @ Sigma_f) * Phi_te, axis=1))

rmse_clean = float(np.sqrt(np.mean((pred_mean - f_sinc(x_te)) ** 2)))
coverage_95 = float(np.mean(np.abs(y_te_noisy - pred_mean) <= 1.96 * pred_std))
learned_noise = 1.0 / np.sqrt(beta)
n_rvs = int(np.sum(active > 0))

assert n_rvs <= 12
assert rmse_clean < 0.045
assert 0.88 <= coverage_95 <= 0.99          # Well-calibrated 95% error bars!
assert abs(learned_noise - true_sigma) < 0.03

print(f"Noisy Sinc RVM Regression: Kept {n_rvs}/{N} RVs | Learned Sigma={learned_noise:.4f} (True={true_sigma:.4f})")
print(f"Dense 200-pt Test Clean RMSE = {rmse_clean:.4f} | 95% Error-Bar Empirical Coverage = {coverage_95:.2%} | PASS")
