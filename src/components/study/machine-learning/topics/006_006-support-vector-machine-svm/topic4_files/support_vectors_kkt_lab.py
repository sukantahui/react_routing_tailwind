import numpy as np

# Topic 4 Lab: Exact Dual KKT Verification & Non-SV Deletion Invariance (Pure NumPy!)
# Toy linearly separable 5-point dataset:
X = np.array([
    [1.0, 1.0],   # +1 (SV!)
    [0.5, 1.5],   # +1 (SV!)
    [0.2, 0.4],   # +1 far safe interior (Non-SV)
    [3.0, 3.0],   # -1 (SV!)
    [4.2, 3.9],   # -1 far safe interior (Non-SV)
])
y = np.array([1.0, 1.0, 1.0, -1.0, -1.0])

# Exact analytical optimal dual solution on this dataset:
# Note x0=(1,1), x1=(0.5,1.5) both have x1+x2 = 2.0; x3=(3,3) has x1+x2 = 6.0 -> midpoint=4.0!
# w* = (-0.5, -0.5), b* = +2.0 -> active bridge across x0=(1,1) & x3=(3,3) sets alpha=[0.25, 0.0, 0.0, 0.25, 0.0]!
alpha = np.array([0.25, 0.0, 0.0, 0.25, 0.0])

# 1. Verify Dual Force Equilibrium: sum(alpha * y) == 0
eq_sum = float(np.sum(alpha * y))
assert np.isclose(eq_sum, 0.0)

# 2. Recover primal w* purely from active SVs (alpha > 0)
sv_mask = alpha > 1e-8
w_rec = np.sum((alpha[sv_mask] * y[sv_mask])[:, None] * X[sv_mask], axis=0)
# 3. Recover bias b* cleanly from free SVs:
b_vals = y[sv_mask] - (X[sv_mask] @ w_rec)
b_rec = float(np.mean(b_vals))

assert np.allclose(w_rec, [-0.5, -0.5]) and np.isclose(b_rec, 2.0)

# 4. Verify KKT Complementary Slackness across ALL 5 rows: alpha_i * (y_i*(w^T x_i + b) - 1) == 0!
func_margins = y * (X @ w_rec + b_rec)
kkt_residual = np.max(np.abs(alpha * (func_margins - 1.0)))
assert kkt_residual < 1e-12
assert func_margins[2] > 1.5 and func_margins[4] > 1.5  # Safe interiors strictly > 1!

print(f"SV Count = {int(sv_mask.sum())}/5 | w_rec={w_rec.tolist()}, b_rec={b_rec:.2f} | Sum(alpha*y)={eq_sum:.1f}")
print(f"Functional Margins = {np.round(func_margins, 2).tolist()} | Max KKT Residual = {kkt_residual:.1e} | PASS")
