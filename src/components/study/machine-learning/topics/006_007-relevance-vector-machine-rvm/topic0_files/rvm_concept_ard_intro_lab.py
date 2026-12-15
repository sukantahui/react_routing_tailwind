import numpy as np

# Topic 0 Lab: Demonstrating Tipping RVM ARD Sparsity vs Ridge & Non-Zero Prototype Count (Pure NumPy!)
rng = np.random.default_rng(700)
X = np.linspace(-3.0, 3.0, 45)
y_true = np.sinc(X)
y = y_true + rng.normal(0, 0.08, size=len(X))

# Build RBF Kernel Matrix Phi (45 x 46 with bias column):
sq = (X[:, None] - X[None, :]) ** 2
Phi_k = np.exp(-0.8 * sq)
Phi = np.column_stack([np.ones(len(X)), Phi_k])  # col 0 = bias + 45 candidate centers!
N, M = Phi.shape

# Tipping's Iterative Type-II Evidence Maximization (Regression EM):
alpha = np.ones(M) * 1.0
beta = 20.0  # initial noise precision (1 / sigma^2)
for _ in range(180):
    A = np.diag(alpha) + beta * (Phi.T @ Phi)
    Sigma = np.linalg.inv(A)
    mu = beta * (Sigma @ Phi.T @ y)
    gamma = 1.0 - alpha * np.diag(Sigma)
    # Safeguard numerical division:
    alpha = np.where(np.abs(mu) > 1e-6, gamma / (mu ** 2 + 1e-12), 1e12)
    alpha = np.clip(alpha, 1e-6, 1e12)
    resid = y - Phi @ mu
    denom = max(1e-6, N - np.sum(gamma))
    beta = denom / float(np.dot(resid, resid))

active_rvs = np.where(alpha[1:] < 1e4)[0]  # exclude bias col 0 when counting sample RVs!
y_pred = Phi @ mu
rmse_rvm = float(np.sqrt(np.mean((y_pred - y_true) ** 2)))

# Compare dense L2 Ridge (keeps ALL 45 basis weights nonzero!):
w_ridge = np.linalg.solve(Phi.T @ Phi + 0.05 * np.eye(M), Phi.T @ y)
active_ridge = int(np.sum(np.abs(w_ridge[1:]) > 1e-3))

assert len(active_rvs) <= 10             # Ultra-sparse! <= 10 out of 45 centers kept!
assert len(active_rvs) < active_ridge    # Dramatically sparser than dense Ridge!
assert rmse_rvm < 0.06                   # Matches clean sinc curve tightly!

print(f"RVM Kept Strictly {len(active_rvs)}/{N} Relevance Vectors (vs Dense Ridge {active_ridge}/{N})!")
print(f"Learned Noise std = {1/np.sqrt(beta):.4f} (True=0.0800) | True Sinc RMSE = {rmse_rvm:.4f} | PASS")
