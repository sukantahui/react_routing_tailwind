import numpy as np

# Topic 3 Lab: Proving Normal Orthogonality (w perp Boundary), Distance Formula & Scale Invariance
w = np.array([3.0, 4.0])
b = -12.0  # Line: 3*x1 + 4*x2 - 12 = 0 (intercepts (4, 0) and (0, 3))

# Pick two points strictly ON the boundary line: p1=(4, 0) and p2=(0, 3)
p1 = np.array([4.0, 0.0])
p2 = np.array([0.0, 3.0])
assert np.isclose(np.dot(w, p1) + b, 0.0) and np.isclose(np.dot(w, p2) + b, 0.0)

# Direction vector tangent along the boundary line: d_line = p2 - p1 = (-4, 3)
d_line = p2 - p1
dot_normal = float(np.dot(w, d_line))
assert np.isclose(dot_normal, 0.0)  # Exact 90-degree orthogonality!

# Check shortest Euclidean distance from origin (0,0): |b| / ||w|| = 12 / 5 = 2.4
dist_origin = abs(float(np.dot(w, [0.0, 0.0]) + b)) / float(np.linalg.norm(w))
assert np.isclose(dist_origin, 2.4)

# Verify positive scaling invariance: multiplying (w, b) by 5 preserves predictions & geometry!
X_test = np.array([[0.0, 0.0], [5.0, 5.0], [4.0, 0.0], [1.0, 2.0]])
preds_1 = ((X_test @ w + b) >= 0).astype(int)
preds_5 = ((X_test @ (5 * w) + (5 * b)) >= 0).astype(int)
dist_scaled = abs(float(np.dot(5 * w, [0.0, 0.0]) + 5 * b)) / float(np.linalg.norm(5 * w))
assert np.array_equal(preds_1, preds_5) and np.isclose(dist_scaled, dist_origin)

print(f"Orthogonality Check w·(p2-p1) = {dot_normal:.1f} (Exact 90 deg!) | Origin Distance = {dist_origin:.2f} == Scaled {dist_scaled:.2f} | PASS")
