import numpy as np

# Topic 1 Lab: Hyperplane Normal Orthogonality, Signed Distance & Scale Invariance
w = np.array([3.0, 4.0])   # ||w|| = 5.0 cleanly!
b = -15.0                  # Plane: 3*x1 + 4*x2 = 15

# Pick two points strictly ON the plane: xA=(5, 0), xB=(1, 3)
xA = np.array([5.0, 0.0])
xB = np.array([1.0, 3.0])
assert np.isclose(np.dot(w, xA) + b, 0.0)
assert np.isclose(np.dot(w, xB) + b, 0.0)

# Prove tangent vector (xA - xB) is 100% orthogonal to normal w:
dot_orth = float(np.dot(w, xA - xB))
assert np.isclose(dot_orth, 0.0)

# Query x0 = (4, 3) -> verify foot projection & exact distance:
x0 = np.array([4.0, 3.0])
signed_dist = float((np.dot(w, x0) + b) / np.linalg.norm(w))
u = w / np.linalg.norm(w)
x_foot = x0 - signed_dist * u
assert np.isclose(np.dot(w, x_foot) + b, 0.0)
assert np.isclose(np.linalg.norm(x0 - x_foot), abs(signed_dist))

# Verify positive scaling (7*w, 7*b) leaves physical Euclidean distance invariant!
signed_scaled = float((np.dot(7 * w, x0) + 7 * b) / np.linalg.norm(7 * w))
assert np.isclose(signed_dist, signed_scaled)

print(f"Tangent dot w = {dot_orth:.1f} (Orthogonal) | Dist from (4,3) = {signed_dist:.2f} | Foot = {x_foot.tolist()}")
print(f"Scale invariance check: original={signed_dist:.4f}, 7x scaled={signed_scaled:.4f} | PASS")
