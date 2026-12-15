import numpy as np

# Topic 10 Lab: Geometric Verification of Worked Example 2 (Linear Hyperplane + QDA Ellipse!)
# Part A: Linear Boundary g_L(x) = 2*x1 - 3*x2 + 6 = 0
w = np.array([2.0, -3.0]); b = 6.0
g_L = lambda x: float(w @ x + b)

P = np.array([4.0, 1.0])
Q = np.array([-5.0, 2.0])
dist_P = g_L(P) / np.linalg.norm(w)         # +11 / sqrt(13) = +3.05085
dist_Q = g_L(Q) / np.linalg.norm(w)         # -10 / sqrt(13) = -2.77350

# Counterfactual Orthogonal Projections onto g_L = 0
Q_proj = Q - (g_L(Q) / np.dot(w, w)) * w    # (-3.4615, -0.3077)
assert abs(g_L(Q_proj)) < 1e-12
assert abs(np.linalg.norm(Q - Q_proj) - abs(dist_Q)) < 1e-12
assert g_L(np.array([0.0, 0.0])) == 6.0     # Origin strictly in C1 side!

# Part B: Quadratic QDA Ellipse g_Q(x) = x1^2 + 4*x2^2 - 16 = 0
g_Q = lambda x: float(x[0]**2 + 4.0 * (x[1]**2) - 16.0)
grad_Q = lambda x: np.array([2.0 * x[0], 8.0 * x[1]])

pt_in = np.array([2.0, 1.0])                # g = -8 < 0 (Inside)
pt_out = np.array([3.0, 1.5])               # g = +2 > 0 (Outside)
pt_on = np.array([2.0 * np.sqrt(2), np.sqrt(2)])  # g = 0 exact boundary!

assert g_Q(pt_in) < 0 and g_Q(pt_out) > 0 and abs(g_Q(pt_on)) < 1e-12
# Verify Gradient orthogonality to small tangent step along ellipse!
tang = np.array([-4.0 * pt_on[1], pt_on[0]]) # satisfies x1*dx1 + 4*x2*dx2 = 0
assert abs(np.dot(grad_Q(pt_on), tang)) < 1e-12

print(f"Linear P=(4,1): g={g_L(P):+.1f}, Euclidean Dist={dist_P:+.4f} | Q_proj={np.round(Q_proj, 4)}")
print(f"Ellipse (2,1) g={g_Q(pt_in):+.1f} (IN) | (3,1.5) g={g_Q(pt_out):+.1f} (OUT) | Tangent.Grad = {np.dot(grad_Q(pt_on), tang):.1e} | PASS")
