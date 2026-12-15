import numpy as np

# Topic 16 Lab (Worked Example 2): Exact Closed-Form Ridge Trace (det 4 -> 36, w=[1, 2/3], b=2.0)!
X = np.array([[1.0, 1.0], [-1.0, -1.0], [2.0, 1.0], [-2.0, -1.0]])
y = np.array([4.0, 0.0, 5.0, -1.0])
y_c = y - y.mean()  # [2, -2, 3, -3], mean=2.0

G = X.T @ X
rhs = X.T @ y_c
assert np.allclose(G, [[10, 6], [6, 4]]) and np.isclose(np.linalg.det(G), 4.0)
assert np.allclose(rhs, [16, 10])

w_ols = np.linalg.solve(G, rhs)
lam = 2.0
A = G + lam * np.eye(2)
w_ridge = np.linalg.solve(A, rhs)
b_ridge = float(y.mean() - X.mean(0) @ w_ridge)

assert np.isclose(np.linalg.det(A), 36.0)
assert np.allclose(w_ols, [1.0, 1.0])
assert np.allclose(w_ridge, [1.0, 2.0 / 3.0]) and np.isclose(b_ridge, 2.0)

# Verify KKT gradient == [0, 0] and sum(residuals) == 0.0!
grad_opt = X.T @ (X @ w_ridge - y_c) + lam * w_ridge
resid_sum = float(np.sum(y - (X @ w_ridge + b_ridge)))
assert np.allclose(grad_opt, 0.0) and np.isclose(resid_sum, 0.0)

print(f"det(X^T X) = {np.linalg.det(G):.1f} -> det(X^T X + 2I) = {np.linalg.det(A):.1f} (9x Stable!)")
print(f"w_OLS={w_ols.tolist()} -> w_Ridge={np.round(w_ridge, 4).tolist()}, b={b_ridge:.1f} | grad={np.round(grad_opt, 12).tolist()}, sum(r)={resid_sum:.1e} | PASS")
