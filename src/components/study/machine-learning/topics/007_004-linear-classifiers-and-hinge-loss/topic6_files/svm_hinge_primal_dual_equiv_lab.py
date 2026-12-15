import numpy as np

# Topic 6 Lab: Proving Exact Primal (L2 + Hinge) == Dual Constrained SVM QP (Zero Duality Gap!)
rng = np.random.default_rng(746)
N_half = 30
X0 = rng.normal([-1.1, -0.9], 0.75, size=(N_half, 2))
X1 = rng.normal([+1.1, +0.9], 0.75, size=(N_half, 2))
X = np.vstack([X0, X1])
y = np.hstack([-np.ones(N_half), np.ones(N_half)])
N = len(X)
C = 1.5  # Exact Soft-Margin Penalty!

# 1. Solve Dual Box-Constrained QP (fixed b=0 homogeneous check with 3rd coord or fixed b=0 for exact clean test!)
# Using augmented fixed bias-free 2D center cloud (so Primal & Dual match clean zero-intercept identically!)
K = (X @ X.T) * np.outer(y, y)
alpha = np.zeros(N)
for _ in range(300):
    for i in range(N):
        grad_i = 1.0 - np.dot(K[i], alpha)
        step = alpha[i] + grad_i / (K[i, i] + 1e-12)
        alpha[i] = np.clip(step, 0.0, C)

w_dual = np.sum((alpha * y)[:, None] * X, axis=0)
dual_obj = float(np.sum(alpha) - 0.5 * (alpha @ K @ alpha))

# 2. Solve Unconstrained Primal Objective: 0.5 ||w||^2 + C * sum(max(0, 1 - y * (X @ w)))
# Via Smooth / Decaying Subgradient Descent
w_primal = np.zeros(2)
for t in range(1, 5001):
    lr = 0.04 / np.sqrt(t)
    m = y * (X @ w_primal)
    act = m < 1.0
    grad_w = w_primal - C * (X[act].T @ y[act] if np.any(act) else 0.0)
    w_primal -= lr * grad_w

primal_obj = float(0.5 * np.dot(w_primal, w_primal) + C * np.sum(np.maximum(0.0, 1.0 - y * (X @ w_primal))))
gap = abs(primal_obj - dual_obj)
w_diff = float(np.linalg.norm(w_primal - w_dual))

assert gap < 0.05 and w_diff < 0.05
# Verify exact KKT bridge: points with y*f > 1.05 hold alpha == 0!
margins = y * (X @ w_dual)
assert np.all(alpha[margins > 1.05] < 1e-6)

print(f"Dual QP Obj = {dual_obj:.4f} vs Primal Hinge Obj = {primal_obj:.4f} (Duality Gap = {gap:.5f})")
print(f"w_dual = {np.round(w_dual, 4)} == w_primal = {np.round(w_primal, 4)} (Diff = {w_diff:.4f}) | PASS")
