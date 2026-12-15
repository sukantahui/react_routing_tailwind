import numpy as np

# Topic 7 Lab: Full Batch GD (B=N) Zero-Variance Monotonic Descent to Exact Optimal w*!
rng = np.random.default_rng(707)
N, D = 150, 3
X = rng.normal(0, 1.0, (N, D))
w_true = np.array([2.5, -1.8, 0.9])
y = X @ w_true + 0.05 * rng.normal(0, 1.0, N)

# Closed-form Normal Eq optimum for reference verification
w_ols = np.linalg.solve(X.T @ X, X.T @ y)

H = (X.T @ X) / N
L_max = float(np.max(np.linalg.eigvalsh(H)))
eta = 0.95 / L_max  # Strictly inside safe (0, 1/L] -> GUARANTEED monotonic BGD descent!

w = np.zeros(D)
losses = []
grad_norms = []
for epoch in range(60):
    err = X @ w - y
    loss = float(0.5 * np.mean(err ** 2))
    grad = (X.T @ err) / N
    losses.append(loss)
    grad_norms.append(float(np.linalg.norm(grad)))
    w = w - eta * grad

# Assert strict monotonic descent (ZERO noise spikes!) & near-exact OLS match!
diffs = np.diff(losses)
assert np.all(diffs <= 1e-15), f"Expected strict monotonic descent! max diff={np.max(diffs)}"
assert grad_norms[-1] < 1e-7
assert np.allclose(w, w_ols, atol=1e-7)

print(f"Full Batch GD (60 exact updates): Monotonic violations=0 | Final ||grad||={grad_norms[-1]:.2e} | ||w - w_ols||={np.linalg.norm(w - w_ols):.2e} | PASS")
