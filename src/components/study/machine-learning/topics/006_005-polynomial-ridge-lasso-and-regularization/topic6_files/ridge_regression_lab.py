import numpy as np

# Topic 6 Lab: Rescuing Singular/Collinear Twins + Protecting Intercept (I[0,0]=0) + SVD Shrinkage!
rng = np.random.default_rng(606)
n = 40
x1 = rng.normal(0, 1, size=n)
x2 = x1 + 1e-4 * rng.normal(0, 1, size=n)  # Nearly IDENTICAL collinear twin!
X = np.column_stack([x1, x2])
y = 4.0 * x1 + 5.0 + rng.normal(0, 0.25, size=n)  # True offset b = +5.0, sum weight = 4.0!

# 1. Compare Unregularized OLS (explodes opposite weights!) vs Centered Ridge (splits evenly ~2.0, ~2.0!)
X_c, y_c = X - X.mean(0), y - y.mean()
w_ols = np.linalg.solve(X_c.T @ X_c, X_c.T @ y_c)
lam = 1.0
w_ridge = np.linalg.solve(X_c.T @ X_c + lam * np.eye(2), X_c.T @ y_c)
b_ridge = float(y.mean() - X.mean(0) @ w_ridge)

assert abs(w_ols[0]) > 50.0 and np.sign(w_ols[0]) != np.sign(w_ols[1])  # Wild opposite explosion!
assert abs(w_ridge[0] - w_ridge[1]) < 0.05 and abs(b_ridge - 5.0) < 0.2  # Peaceful symmetric ~2 + ~2!

# 2. Prove BUG when accidentally penalizing intercept w0 (using np.eye(3) instead of I_reg[0,0]=0):
X_aug = np.column_stack([np.ones(n), X])
I_safe = np.eye(3); I_safe[0, 0] = 0.0
wb_safe = np.linalg.solve(X_aug.T @ X_aug + lam * I_safe, X_aug.T @ y)
wb_bug  = np.linalg.solve(X_aug.T @ X_aug + lam * np.eye(3), X_aug.T @ y)
assert np.isclose(wb_safe[0], b_ridge) and wb_bug[0] < wb_safe[0] - 0.05

print(f"Collinear Twins OLS = {np.round(w_ols, 1).tolist()} (EXPLODED!) -> Ridge = {np.round(w_ridge, 3).tolist()} (Calm Split!)")
print(f"Intercept Shield -> Proper I[0,0]=0 b={wb_safe[0]:.3f} == Centered {b_ridge:.3f} vs Buggy Penalized b={wb_bug[0]:.3f} | PASS")
