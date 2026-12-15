import numpy as np

# Topic 7 Lab: Exact Verification of Worked Example 1 (4-Point Hinge + L2 Objective + Gradient Step!)
X = np.array([[2.0, 2.0], [1.0, 2.0], [-0.5, -2.0], [-2.0, -1.0]])
y = np.array([+1.0, +1.0, -1.0, -1.0])
w = np.array([1.0, -0.5])
b = 0.2
C = 2.0

f = X @ w + b
m = y * f
hinges = np.maximum(0.0, 1.0 - m)
sum_hinge = float(np.sum(hinges))
J_old = float(0.5 * np.dot(w, w) + C * sum_hinge)

assert np.allclose(f, [1.2, 0.2, 0.7, -1.3])
assert np.allclose(hinges, [0.0, 0.8, 1.7, 0.0])
assert abs(sum_hinge - 2.50) < 1e-12 and abs(J_old - 5.625) < 1e-12

# Analytical Subgradient & Update lr = 0.05
act = m < 1.0
grad_w = w - C * (X[act].T @ y[act])
grad_b = -C * float(np.sum(y[act]))
assert np.allclose(grad_w, [-2.0, -8.5]) and abs(grad_b) < 1e-12

w_new = w - 0.05 * grad_w
b_new = b - 0.05 * grad_b
f_new = X @ w_new + b_new
hinges_new = np.maximum(0.0, 1.0 - y * f_new)
J_new = float(0.5 * np.dot(w_new, w_new) + C * np.sum(hinges_new))

assert np.allclose(w_new, [1.10, -0.075])
assert abs(J_new - 2.2078125) < 1e-6 and J_new < J_old

print(f"Before: f={f} | Hinges={hinges} | Sum={sum_hinge:.2f} | J_old={J_old:.3f}")
print(f"Grad_w={grad_w}, Grad_b={grad_b:.1f} -> w_new={w_new} | Hinges_new={np.round(hinges_new, 3)} | J_new={J_new:.4f} | PASS")
