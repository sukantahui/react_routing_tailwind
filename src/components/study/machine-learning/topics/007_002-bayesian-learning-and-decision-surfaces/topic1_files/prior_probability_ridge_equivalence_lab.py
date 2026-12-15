import numpy as np

# Topic 1 Lab: Proving Gaussian Prior == L2 Ridge + Comparing Weak vs Strong Prior Resistance!
rng = np.random.default_rng(101)
# Underdetermined collinear regression (N=12 rows, P=5 correlated features -> OLS blows up!)
N, P = 12, 5
z = rng.normal(0, 1, size=(N, 1))
X = z + rng.normal(0, 0.08, size=(N, P))
true_w = np.array([1.2, -0.5, 0.8, 0.0, 0.4])
sigma_noise = 0.5
y = X @ true_w + rng.normal(0, sigma_noise, size=N)

# Prior w ~ N(0, sigma_w^2 I) => Effective Ridge lambda = sigma_noise^2 / sigma_w^2
sigma_w = 0.7
lam = (sigma_noise ** 2) / (sigma_w ** 2)

# Way A: Closed-Form Bayesian MAP (Negative Log-Posterior minimizer)
w_bayes_map = np.linalg.solve(X.T @ X + lam * np.eye(P), X.T @ y)

# Way B: Numerical Gradient Descent directly maximizing [Log-Likelihood + Log-Prior]
w_gd = np.zeros(P)
for _ in range(4000):
    grad_ll = -(X.T @ (X @ w_gd - y)) / (sigma_noise ** 2)
    grad_prior = -w_gd / (sigma_w ** 2)
    w_gd += 0.002 * (grad_ll + grad_prior)

assert np.allclose(w_bayes_map, w_gd, atol=1e-4)

# Part 2: Weak Prior Beta(1,1) vs Informative Prior Beta(50,50) under 10/10 Heads
w_obs, n_obs = 10, 10
weak_post = (1 + w_obs) / (1 + 1 + n_obs)       # 11/12 = 0.9167
strong_post = (50 + w_obs) / (50 + 50 + n_obs)  # 60/110 = 0.5455
assert strong_post < 0.60 and weak_post > 0.90

print(f"Gaussian MAP vs Numerical Log-Posterior Max Diff = {np.max(np.abs(w_bayes_map - w_gd)):.2e} (IDENTICAL!)")
print(f"10/10 Heads -> Weak Beta(1,1)={weak_post:.4f} vs Strong Beta(50,50)={strong_post:.4f} | PASS")
