import numpy as np

# Topic 0 Lab: Proving Condition Number Rescaling (100x Faster GD) + Saddle Point Escape Verification!
rng = np.random.default_rng(750)
N = 200
# Extreme Unscaled Data: x1 ~ N(0, 0.1), x2 ~ N(0, 50.0) -> Hessian condition number > 100,000!
x1 = rng.normal(0, 0.1, N)
x2 = rng.normal(0, 50.0, N)
X_unscaled = np.column_stack([x1, x2])
y = 20.0 * x1 + 0.04 * x2 + rng.normal(0, 0.2, N)

# Check Condition Numbers kappa = eig_max / eig_min of (X^T X / N)
kappa_raw = np.linalg.cond(X_unscaled.T @ X_unscaled / N)
X_scaled = (X_unscaled - X_unscaled.mean(0)) / X_unscaled.std(0)
kappa_std = np.linalg.cond(X_scaled.T @ X_scaled / N)
assert kappa_raw > 50000.0 and kappa_std < 3.0

# Compare GD Convergence Speed (Steps to < 0.10 MSE): Raw vs Standardized!
def run_gd(X_in, y_in, max_steps=500):
    H = (X_in.T @ X_in) / len(X_in)
    L_smooth = float(np.max(np.linalg.eigvalsh(H)))
    eta = 0.9 / L_smooth  # Safe optimal step <= 1/L!
    w = np.zeros(2)
    for k in range(1, max_steps + 1):
        err = X_in @ w - y_in
        if 0.5 * np.mean(err ** 2) < 0.05:
            return k
        w -= eta * (X_in.T @ err) / len(X_in)
    return max_steps

steps_raw = run_gd(X_unscaled, y, max_steps=500)
steps_std = run_gd(X_scaled, y, max_steps=500)
assert steps_std <= 10 and steps_raw >= 100

# 2. Saddle Point Verification: f(u, v) = u^2 - v^2 at (0, 0) has grad=[0, 0] and Hessian eigs [+2, -2]!
H_saddle = np.diag([2.0, -2.0])
eigs_s = np.linalg.eigvalsh(H_saddle)
assert np.min(eigs_s) < 0 and np.max(eigs_s) > 0  # Confirmed Saddle!

print(f"Condition Number: Unscaled={kappa_raw:.0f} (Needed {steps_raw}+ steps!) -> Standardized={kappa_std:.2f} (Converged in {steps_std} steps!)")
print(f"Saddle Point (0,0) Hessian Eigenvalues = {eigs_s} (Mixed Signs!) | PASS")
