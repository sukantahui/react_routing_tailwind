import numpy as np
from math import comb

# Topic 18 Lab: Verifying All 6 Numerical Exam Archetypes in NumPy!
# 1. Combinatorial feature budget: n=5, d=3 -> C(8,3)-1 = 55; n=6, d=2 -> C(8,2)-1 = 27
assert comb(5 + 3, 3) - 1 == 55 and comb(6 + 2, 2) - 1 == 27

# 2. Closed 1D Ridge: sum(xc^2)=12, sum(xc*yc)=36, lam=6 -> w=2.0
w_r1 = 36.0 / (12.0 + 6.0)
assert np.isclose(w_r1, 2.0) and np.isclose(12 * w_r1 - 36 + 6 * w_r1, 0.0)

# 3. Orthogonal Lasso soft-thresholding: rho=[-2.5, 0.8, 1.5], alpha=1.0 -> [-1.5, 0.0, +0.5]
rho = np.array([-2.5, 0.8, 1.5])
w_las = np.sign(rho) * np.maximum(0.0, np.abs(rho) - 1.0)
assert np.allclose(w_las, [-1.5, 0.0, 0.5]) and np.isclose(np.max(np.abs(rho)), 2.5)

# 4. L1 vs L2 Norm & Cauchy Bound Verification: w = [2, -1, 0, 3]
wv = np.array([2.0, -1.0, 0.0, 3.0])
l1, l2_sq = float(np.sum(np.abs(wv))), float(np.sum(wv ** 2))
assert np.isclose(l1, 6.0) and np.isclose(l2_sq, 14.0) and (l1 >= np.sqrt(l2_sq))

# 5. Effective DoF (sigma=[4, 2], lam=4): 16/20 + 4/8 = 1.30
sigs = np.array([4.0, 2.0])
dof = float(np.sum((sigs ** 2) / (sigs ** 2 + 4.0)))
assert np.isclose(dof, 1.30)

# 6. Unscale Scaled Slope back to raw coordinates:
w_s, sd_x, mu_x, y_bar = 6.0, 2.0, 10.0, 50.0
w_raw = w_s / sd_x
b_raw = y_bar - w_raw * mu_x
assert np.isclose(w_raw, 3.0) and np.isclose(b_raw, 20.0) and np.isclose(w_raw * mu_x + b_raw, y_bar)

print(f"Drills 1..6 Verified: Poly(5,3)={comb(8,3)-1}, Ridge={w_r1:.1f}, Lasso={w_las.tolist()}, L1={l1:.0f}/L2^2={l2_sq:.0f}, DoF={dof:.2f}, Raw=({w_raw:.1f}, {b_raw:.1f}) | PASS")
