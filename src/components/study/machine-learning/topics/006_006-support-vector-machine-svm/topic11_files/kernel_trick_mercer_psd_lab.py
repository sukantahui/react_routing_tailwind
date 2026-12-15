import numpy as np

# Topic 11 Lab: Verifying Exact <phi(x), phi(z)> == (x.z)^2 Identity + Mercer PSD Eigenvalue Check!
x = np.array([1.0, 2.0])
z = np.array([3.0, -1.0])

# Explicit 3D Quadratic Map: phi(u) = [u1^2, sqrt(2)*u1*u2, u2^2]
phi = lambda u: np.array([u[0]**2, np.sqrt(2.0)*u[0]*u[1], u[1]**2])
explicit_dot = float(np.dot(phi(x), phi(z)))
kernel_trick = float((np.dot(x, z)) ** 2)
assert np.isclose(explicit_dot, kernel_trick)

# 2. Verify Mercer Symmetry & PSD (min eigenvalue >= 0) across random dataset for K_sum, K_prod, vs Bad Subtraction!
rng = np.random.default_rng(1111)
X_pts = rng.normal(0, 1, size=(25, 4))

# Build RBF + Poly Gram matrices:
sq_dists = np.sum((X_pts[:, None, :] - X_pts[None, :, :]) ** 2, axis=-1)
K_rbf = np.exp(-0.5 * sq_dists)
K_poly = (X_pts @ X_pts.T + 1.0) ** 2

K_valid_blend = 0.7 * K_rbf + 0.3 * (K_poly * K_rbf)  # Positive weighted sum + Hadamard product -> Strictly PSD!
K_invalid_sub = K_rbf - 0.5 * K_poly                  # Subtracting can shatter PSD!

min_eig_valid = float(np.min(np.linalg.eigvalsh(K_valid_blend)))
min_eig_invalid = float(np.min(np.linalg.eigvalsh(K_invalid_sub)))

assert np.allclose(K_valid_blend, K_valid_blend.T)
assert min_eig_valid >= -1e-12
assert min_eig_invalid < -0.5  # Broken Mercer condition!

print(f"Identity Proof (<phi(x),phi(z)> vs (x.z)^2): explicit={explicit_dot:.1f} == kernel={kernel_trick:.1f}")
print(f"Mercer PSD Check: Valid Sum/Prod min_eig={min_eig_valid:.2e} (>=0) | Bad Subtraction min_eig={min_eig_invalid:.2f} (<0 BROKEN!) | PASS")
