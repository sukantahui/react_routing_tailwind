import numpy as np

# Topic 11 Capstone Lab: 3-Way Regression & Probability Exercise (Kernel Ridge vs SVM/SVR vs RVM) (Pure NumPy!)
rng = np.random.default_rng(1111)
x = np.linspace(-3.5, 3.5, 65)
f_clean = lambda z: np.sin(1.4 * z) + 0.35 * np.cos(2.5 * z)
y = f_clean(x) + rng.normal(0, 0.12, size=len(x))

Phi_k = np.exp(-0.6 * (x[:, None] - x[None, :]) ** 2)
Phi = np.column_stack([np.ones(len(x)), Phi_k])
N, M = Phi.shape

# 1. Dense Kernel Ridge (KRR): keeps ALL 65 vectors nonzero!
w_krr = np.linalg.solve(Phi.T @ Phi + 0.08 * np.eye(M), Phi.T @ y)
act_krr = int(np.sum(np.abs(w_krr[1:]) > 1e-4))

# 2. Sparse-Margin SVR Proxy via Hinge/Epsilon-Insensitive Subgradient (eps = 0.10, C = 4.0):
w_svr = np.zeros(M); eps_tube = 0.10; C_svr = 4.0
for ep in range(1, 1600):
    lr = 0.002 / (1.0 + 0.002 * ep)
    err = (Phi @ w_svr) - y
    grad_eps = np.where(err > eps_tube, C_svr, np.where(err < -eps_tube, -C_svr, 0.0))
    grad_w = np.hstack([[0.0], w_svr[1:]]) + Phi.T @ grad_eps
    w_svr -= lr * grad_w
act_svr = int(np.sum(np.abs((Phi @ w_svr) - y) >= eps_tube - 0.02))  # points hugging/outside tube act as SVs!

# 3. Sparse Bayesian RVM Regression: auto noise beta + extreme ARD pruning!
alpha = np.ones(M); beta = 15.0; active = np.arange(M)
for _ in range(160):
    Pa = Phi[:, active]
    Sigma = np.linalg.inv(np.diag(alpha[active]) + beta * (Pa.T @ Pa))
    mu = beta * (Sigma @ Pa.T @ y)
    gamma = 1.0 - alpha[active] * np.diag(Sigma)
    alpha[active] = np.clip(np.where(np.abs(mu) > 1e-6, gamma / (mu ** 2 + 1e-12), 1e10), 1e-6, 1e10)
    beta = max(1e-3, (N - float(np.sum(gamma))) / max(1e-6, float(np.sum((y - Pa @ mu) ** 2))))
    keep = alpha[active] < 1e5
    if np.sum(keep) >= 2: active = active[keep]
Pa_f = Phi[:, active]
mu_f = beta * (np.linalg.inv(np.diag(alpha[active]) + beta * (Pa_f.T @ Pa_f)) @ Pa_f.T @ y)
w_rvm = np.zeros(M); w_rvm[active] = mu_f
act_rvm = int(np.sum(active > 0))

x_te = np.linspace(-3.3, 3.3, 180)
Phi_te = np.column_stack([np.ones(len(x_te)), np.exp(-0.6 * (x_te[:, None] - x[None, :]) ** 2)])
rmse = lambda w_v: float(np.sqrt(np.mean((Phi_te @ w_v - f_clean(x_te)) ** 2)))
r_krr, r_svr, r_rvm = rmse(w_krr), rmse(w_svr), rmse(w_rvm)

assert act_krr == N
assert act_rvm < act_svr < act_krr        # Strict compression ladder: RVM << SVR << Dense KRR!
assert r_rvm < 0.08                       # High clean recovery accuracy!

print("CAPSTONE 3-WAY BENCHMARK ON N=65 NOISY COMPOUND WAVE (Evaluated over 180 Clean Test Pts):")
print(f"  1. Dense Kernel Ridge (KRR) : Kept={act_krr:2d}/{N} Vectors | Test RMSE={r_krr:.4f}")
print(f"  2. Support Vector Reg (SVR) : Kept={act_svr:2d}/{N} Vectors | Test RMSE={r_svr:.4f}")
print(f"  3. Sparse Bayes (RVM)       : Kept={act_rvm:2d}/{N} Vectors | Test RMSE={r_rvm:.4f} (Sigma_noise_hat={1/np.sqrt(beta):.4f}) | PASS")
