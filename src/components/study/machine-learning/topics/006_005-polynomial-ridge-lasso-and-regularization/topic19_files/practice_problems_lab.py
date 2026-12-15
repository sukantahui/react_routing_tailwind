import numpy as np
from itertools import combinations_with_replacement

# Topic 19 Lab: Var(Z^3)=15 Double-Scaling Check + Twin Fault Resilience + Deg-2 Sparse Interaction Recovery!
rng = np.random.default_rng(1919)

# 1. Verify Var(Z^3) ~= 15 on N(0, 1) standardized inputs -> proves post-Poly StandardScaler is vital!
Z_check = rng.normal(0, 1, size=50000)
Z_check = (Z_check - Z_check.mean()) / Z_check.std()
assert abs(float(np.var(Z_check ** 2)) - 2.0) < 0.25 and abs(float(np.var(Z_check ** 3)) - 15.0) < 1.2

# 2. Sparse Interaction Discovery out of all Deg-2 features of n=4 cols (14 monomials):
# True signal: y = 3.0 * x0*x1 + 2.0 * x2^2 + noise
X_raw = rng.normal(0, 1, size=(120, 4))
X_s1 = (X_raw - X_raw.mean(0)) / X_raw.std(0)
# Build all 14 degree <= 2 terms cleanly
names, cols = [], []
for d_cur in [1, 2]:
    for comb_idx in combinations_with_replacement(range(4), d_cur):
        col = np.ones(len(X_s1))
        for idx_c in comb_idx: col *= X_s1[:, idx_c]
        cols.append(col)
        names.append("*".join(f"x{k}" for k in comb_idx))
Phi = np.column_stack(cols)
Phi_s2 = (Phi - Phi.mean(0)) / Phi.std(0)  # Scale AFTER PolyFeatures!

y_true = 3.0 * (X_s1[:, 0] * X_s1[:, 1]) + 2.0 * (X_s1[:, 2] ** 2) + rng.normal(0, 0.25, len(X_s1))
yc = y_true - y_true.mean()

# Fit Coordinate Descent Lasso on the 14 scaled monomials:
w = np.zeros(14)
for _ in range(250):
    for j in range(14):
        r = yc - (Phi_s2 @ w - Phi_s2[:, j] * w[j])
        z_j = float(np.dot(Phi_s2[:, j], r)) / len(Phi_s2)
        w[j] = np.sign(z_j) * max(0.0, abs(z_j) - 0.35)

surviving = [(names[i], round(float(w[i]), 2)) for i in range(14) if abs(w[i]) > 1e-4]
surv_names = {nm for nm, _ in surviving}
assert "x0*x1" in surv_names and "x2*x2" in surv_names and len(surviving) <= 4

# 3. Twin Sensor Fault Tolerance: Ridge/ElasticNet splits weight symmetrically vs Lasso arbitrary zero!
x_a = rng.normal(0, 1, 60); x_b = x_a + 1e-4 * rng.normal(size=60)
X_tw = np.column_stack([x_a, x_b]); y_tw = 4.0 * x_a
w_ridge_tw = np.linalg.solve(X_tw.T @ X_tw + 1.0 * np.eye(2), X_tw.T @ y_tw)
assert abs(w_ridge_tw[0] - w_ridge_tw[1]) < 0.05  # Shared ~2.0, ~2.0 backup!

print(f"Gaussian Power Check: Var(Z^2)={np.var(Z_check**2):.2f} (~2.0), Var(Z^3)={np.var(Z_check**3):.2f} (~15.0 -> MUST re-scale!)")
print(f"Lasso Monomial Discovery (out of 14 Deg-2 terms): {surviving}")
print(f"Twin Sensor Ridge Sharing = {np.round(w_ridge_tw, 3).tolist()} (Graceful fault redundancy!) | PASS")
