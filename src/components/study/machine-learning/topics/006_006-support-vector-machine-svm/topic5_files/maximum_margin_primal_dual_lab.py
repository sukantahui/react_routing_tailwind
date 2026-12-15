import numpy as np

# Topic 5 Lab: Projected Dual Ascent Solving Exact Wolfe Dual & Verifying Zero Duality Gap!
X = np.array([
    [1.0, 1.0],
    [0.5, 1.5],
    [0.1, 0.2],
    [3.0, 3.0],
    [3.8, 3.4],
])
y = np.array([1.0, 1.0, 1.0, -1.0, -1.0])
n = len(X)
Q = (y[:, None] * y[None, :]) * (X @ X.T)

# Solve Dual: min 0.5 * a^T Q a - sum(a) s.t. a >= 0 and sum(a * y) = 0
# Use Augmented Lagrangian / Coordinate Updates cleanly in pure NumPy!
a = np.zeros(n)
lam = 0.0
rho = 40.0
for _ in range(1500):
    # Coordinate-wise step on 0.5 a^T Q a - sum(a) + 0.5*rho*(sum(a*y))^2 + lam*sum(a*y)
    for i in range(n):
        Q_ii = Q[i, i] + rho * (y[i] ** 2)
        others_sum = np.sum(a * y) - a[i] * y[i]
        grad_rest = float(np.dot(Q[i], a) - Q[i, i] * a[i])
        rhs = 1.0 - grad_rest - y[i] * (lam + rho * others_sum)
        a[i] = max(0.0, rhs / Q_ii)
    lam += rho * float(np.sum(a * y))

w_dual = np.sum((a * y)[:, None] * X, axis=0)
sv_idx = np.where(a > 1e-4)[0]
b_dual = float(np.mean(y[sv_idx] - X[sv_idx] @ w_dual))

primal_val = 0.5 * float(np.dot(w_dual, w_dual))
dual_val = float(np.sum(a) - 0.5 * (a @ Q @ a))
duality_gap = abs(primal_val - dual_val)

assert duality_gap < 1e-4
assert np.isclose(np.dot(w_dual, w_dual), np.sum(a), atol=1e-3)
assert np.all(y * (X @ w_dual + b_dual) >= 0.999)

print(f"w_dual = {np.round(w_dual, 4).tolist()}, b_dual = {b_dual:.4f}, Street Width = {2.0/np.linalg.norm(w_dual):.4f}")
print(f"Primal Obj = {primal_val:.5f} == Dual Obj = {dual_val:.5f} | Duality Gap = {duality_gap:.2e} | PASS")
