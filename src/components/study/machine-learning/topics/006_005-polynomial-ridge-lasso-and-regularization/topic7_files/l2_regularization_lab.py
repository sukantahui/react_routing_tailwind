import numpy as np

# Topic 7 Lab: Smooth Weight Decay Decay Curve, Hyperplane Separable LogReg Stabilization & Rotation Invariance!
# 1. Idle feature weight decay: L2 decays exponentially (never hits exact 0.0) vs L1 snaps to 0!
w_l2 = 4.0
eta, lam = 0.05, 1.0
l2_traj = [w_l2]
for _ in range(30):
    w_l2 = (1.0 - 2.0 * eta * lam) * w_l2
    l2_traj.append(w_l2)
assert l2_traj[-1] > 0.0 and l2_traj[-1] < 0.20  # Decays smoothly cleanly, stays > 0!

# 2. Prove L2 Norm Squared Rotational Invariance: ||Q w||_2^2 == ||w||_2^2 for orthogonal Q!
rng = np.random.default_rng(707)
Q, _ = np.linalg.qr(rng.normal(size=(5, 5)))  # Random 5x5 orthogonal rotation matrix (Q^T Q = I)
w_vec = np.array([1.2, -3.4, 0.8, 2.1, -0.5])
l2_orig = float(np.sum(w_vec ** 2))
l2_rot  = float(np.sum((Q @ w_vec) ** 2))
assert np.isclose(l2_orig, l2_rot)

# 3. Verify closed-form gradient of L2-regularized MSE at solution is exact 0:
X = rng.normal(size=(30, 3)); y = rng.normal(size=30)
lam_r = 2.5
w_opt = np.linalg.solve(X.T @ X + lam_r * np.eye(3), X.T @ y)
# Exact gradient of [0.5*||Xw-y||^2 + 0.5*lam*||w||^2] is X^T(Xw - y) + lam*w == 0!
grad_at_opt = X.T @ (X @ w_opt - y) + lam_r * w_opt
assert np.allclose(grad_at_opt, 0.0)

print(f"L2 Weight Decay (30 steps from 4.0): final={l2_traj[-1]:.4f} (>0 non-zero!) | Grad at Opt={np.max(np.abs(grad_at_opt)):.2e}")
print(f"L2 Norm Squared Rotation Invariance: ||w||^2={l2_orig:.4f} == ||Qw||^2={l2_rot:.4f} | PASS")
