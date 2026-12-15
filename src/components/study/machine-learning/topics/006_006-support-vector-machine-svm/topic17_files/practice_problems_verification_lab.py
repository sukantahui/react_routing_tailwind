import numpy as np

# Topic 17 Lab: Self-Checking Verification Across Practice Problems P1..P6 (Pure NumPy!)
# P1: Hyperplane w=(0.3, 0.4), b=-1.2 -> norm, half-margin, full width, point distance (4, 3):
w1 = np.array([0.3, 0.4]); b1 = -1.2
norm1 = float(np.linalg.norm(w1))
width1 = 2.0 / norm1
dist_4_3 = abs(float(np.dot(w1, [4.0, 3.0]) + b1)) / norm1
assert np.isclose(norm1, 0.5) and np.isclose(width1, 4.0) and np.isclose(dist_4_3, 2.4)

# P2: Total Soft-Margin Primal Cost 0.5||w||^2 + C sum(xi_i) with w=(1,0), b=0, C=5:
w2 = np.array([1.0, 0.0]); b2 = 0.0; C2 = 5.0
X2 = np.array([[2.0, 0.0], [-0.5, 1.0], [0.4, 2.0]])
y2 = np.array([1.0, -1.0, 1.0])
xi2 = np.maximum(0.0, 1.0 - y2 * (X2 @ w2 + b2))
cost2 = 0.5 * float(np.dot(w2, w2)) + C2 * float(np.sum(xi2))
assert np.allclose(xi2, [0.0, 0.5, 0.6]) and np.isclose(cost2, 6.0)

# P3: Kernel Numerical Calculations on x=(1,-2), z=(-1,0):
x3 = np.array([1.0, -2.0]); z3 = np.array([-1.0, 0.0])
k_lin3 = float(np.dot(x3, z3))
k_poly3 = float((0.5 * np.dot(x3, z3) + 1.0) ** 2)
k_rbf3 = float(np.exp(-0.25 * np.sum((x3 - z3) ** 2)))
assert np.isclose(k_lin3, -1.0) and np.isclose(k_poly3, 0.25) and np.isclose(k_rbf3, np.exp(-2.0))

# P4: Dual sum alpha = 0.08 -> check balance [0.02, 0.02, 0.0, 0.04] & street width 2/sqrt(0.08):
al4 = np.array([0.02, 0.02, 0.0, 0.04]); y4 = np.array([1.0, 1.0, -1.0, -1.0])
assert np.isclose(np.sum(al4 * y4), 0.0)
width4 = 2.0 / np.sqrt(float(np.sum(al4)))
assert np.isclose(width4, 2.0 / np.sqrt(0.08))

# P5/P6: Multiclass OvO vs OvR classifier counts for K=8:
K_cls = 8
ovo_cnt = K_cls * (K_cls - 1) // 2
ovr_cnt = K_cls
assert ovo_cnt == 28 and ovr_cnt == 8

print(f"P1: ||w||={norm1:.2f}, Width={width1:.2f}, Dist(4,3)={dist_4_3:.2f}")
print(f"P2: Slack={xi2.tolist()} -> Total Cost={cost2:.2f}")
print(f"P3: K_lin={k_lin3:.1f}, K_poly={k_poly3:.2f}, K_rbf={k_rbf3:.4f}")
print(f"P4: Width={width4:.3f} | P6: OvO(K=8)={ovo_cnt} vs OvR={ovr_cnt} | ALL 6 DRILLS PASS")
