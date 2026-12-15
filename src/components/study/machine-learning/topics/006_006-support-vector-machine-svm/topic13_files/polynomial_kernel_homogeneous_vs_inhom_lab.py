import numpy as np

# Topic 13 Lab: Verifying Exact 6D Inhomogeneous Poly Kernel & Proving coef0=1 Solves Off-Center Circle!
def phi_poly2_inhom(u, r=1.0):
    # (u^T v + r)^2 in 2D = r^2 + 2*r*u1*v1 + 2*r*u2*v2 + u1^2*v1^2 + 2*u1*u2*v1*v2 + u2^2*v2^2
    return np.array([
        r,
        np.sqrt(2.0 * r) * u[0],
        np.sqrt(2.0 * r) * u[1],
        u[0] ** 2,
        np.sqrt(2.0) * u[0] * u[1],
        u[1] ** 2,
    ])

x = np.array([2.0, -1.5])
z = np.array([-0.5, 3.0])
explicit_6d = float(np.dot(phi_poly2_inhom(x, r=1.0), phi_poly2_inhom(z, r=1.0)))
poly_kern = float((np.dot(x, z) + 1.0) ** 2)
assert np.isclose(explicit_6d, poly_kern)

# 2. Show WHY Homogeneous (r=0) struggles on an off-center circle (x1 - 3)^2 + (x2 - 2)^2 <= 1.2!
rng = np.random.default_rng(1313)
X = rng.uniform([0.0, -1.0], [6.0, 5.0], size=(240, 2))
dist2_off = (X[:, 0] - 3.0) ** 2 + (X[:, 1] - 2.0) ** 2
y = np.where(dist2_off <= 2.2, 1.0, -1.0)

def fit_feat_svm(Z, y, C=20.0, steps=3000):
    w = np.zeros(Z.shape[1]); b = 0.0
    for ep in range(1, steps + 1):
        lr = 0.015 / (1.0 + 0.005 * ep)
        viol = (y * (Z @ w + b)) < 1.0
        w -= lr * (w - C * np.sum((y[viol])[:, None] * Z[viol], axis=0))
        b -= lr * (-C * np.sum(y[viol]))
    return float(np.mean(np.where(Z @ w + b >= 0, 1.0, -1.0) == y))

# Homogeneous deg-2 only has [x1^2, sqrt2*x1*x2, x2^2] -> NO linear shift -6*x1 - 4*x2!
Phi_hom = np.column_stack([X[:, 0]**2, np.sqrt(2)*X[:, 0]*X[:, 1], X[:, 1]**2])
Phi_inh = np.array([phi_poly2_inhom(row, r=1.0) for row in X])
# Standardize columns for fast stable SGD fit:
Phi_hom_s = (Phi_hom - Phi_hom.mean(0)) / (Phi_hom.std(0) + 1e-8)
Phi_inh_s = (Phi_inh - Phi_inh.mean(0)) / (Phi_inh.std(0) + 1e-8)

acc_hom = fit_feat_svm(Phi_hom_s, y)
acc_inh = fit_feat_svm(Phi_inh_s, y)

assert acc_hom < 0.85
assert acc_inh > 0.96

print(f"Exact Identity (6D Explicit == (x.z+1)^2): {explicit_6d:.4f} == {poly_kern:.4f}")
print(f"Off-Center Circle Acc: Homogeneous(r=0)={acc_hom:.2%} vs Inhomogeneous(r=1)={acc_inh:.2%} | PASS")
