import numpy as np

# Topic 16 Lab: End-to-End Analytical + Numerical Solve of Worked Example 2 (x1, x2, x3) + Query Prediction!
X = np.array([
    [1.0, 1.0],    # x1: +1
    [2.0, 0.0],    # x2: +1
    [0.0, -2.0],   # x3: -1
])
y = np.array([1.0, 1.0, -1.0])

# Method A: Closed-Form 2-Point Bridge between closest opposite pair (x2, x3):
diff = X[1] - X[2]
w_bridge = 2.0 * diff / float(np.dot(diff, diff))
mid = 0.5 * (X[1] + X[2])
b_bridge = -float(np.dot(w_bridge, mid))

# Check ALL 3 points satisfy y_i(w^T x_i + b) >= 1.0 cleanly!
margins_all = y * (X @ w_bridge + b_bridge)
assert np.all(margins_all >= 1.0 - 1e-12)

# Method B: Verify independently with Augmented Dual QP Solver (same answer!):
n = len(X)
Q = (y[:, None] * y[None, :]) * (X @ X.T)
a = np.zeros(n); lam = 0.0; rho = 50.0
for _ in range(2000):
    for i in range(n):
        Q_ii = Q[i, i] + rho * (y[i] ** 2)
        others = np.sum(a * y) - a[i] * y[i]
        grad_r = float(np.dot(Q[i], a) - Q[i, i] * a[i])
        a[i] = max(0.0, (1.0 - grad_r - y[i] * (lam + rho * others)) / Q_ii)
    lam += rho * float(np.sum(a * y))

w_dual = np.sum((a * y)[:, None] * X, axis=0)
svs = np.where(a > 1e-4)[0]
b_dual = float(np.mean(y[svs] - X[svs] @ w_dual))

assert np.allclose(w_bridge, w_dual, atol=1e-3)
assert np.isclose(b_bridge, b_dual, atol=1e-3)

# Query Classification Tests:
q1 = np.array([1.5, -0.5])  # f = +0.50 (+1 inside corridor)
q2 = np.array([-2.0, -4.0]) # f = -3.00 (-1 confident)
s1, s2 = float(np.dot(w_bridge, q1) + b_bridge), float(np.dot(w_bridge, q2) + b_bridge)
assert np.isclose(s1, 0.5) and np.isclose(s2, -3.0)

print(f"Analytical Bridge: w={w_bridge.tolist()}, b={b_bridge:.2f} == Dual QP: w={np.round(w_dual,4).tolist()}, b={b_dual:.4f}")
print(f"Dual Alphas = {np.round(a, 4).tolist()} | Street Width = {2.0/np.linalg.norm(w_bridge):.4f}")
print(f"Query (1.5,-0.5): score={s1:+.2f} (+1 inside street) | Query (-2,-4): score={s2:+.2f} (-1 safe) | PASS")
