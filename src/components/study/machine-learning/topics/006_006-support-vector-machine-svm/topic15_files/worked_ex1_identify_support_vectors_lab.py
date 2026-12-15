import numpy as np

# Topic 15 Lab: Complete Numerical Audit of Worked Example 1 (A..F + Soft G + Non-Canonical Rescaling!)
X = np.array([
    [1.0, 1.0],   # A: +1 SV
    [0.5, 1.5],   # B: +1 SV
    [0.2, 0.2],   # C: +1 Non-SV interior
    [3.0, 3.0],   # D: -1 SV
    [2.5, 3.5],   # E: -1 SV
    [5.0, 5.0],   # F: -1 Non-SV interior
])
y = np.array([1.0, 1.0, 1.0, -1.0, -1.0, -1.0])
names = ["A(1,1)", "B(0.5,1.5)", "C(0.2,0.2)", "D(3,3)", "E(2.5,3.5)", "F(5,5)"]

# Suppose someone hands us UNNORMALIZED separator: w_raw = (-2, -2), b_raw = +8
w_raw = np.array([-2.0, -2.0]); b_raw = 8.0
raw_margins = y * (X @ w_raw + b_raw)
scale_s = float(np.min(raw_margins))  # == 4.0!
w_can = w_raw / scale_s
b_can = b_raw / scale_s

func_m = y * (X @ w_can + b_can)
geom_m = func_m / float(np.linalg.norm(w_can))
sv_indices = np.where(func_m <= 1.0 + 1e-9)[0]

# Exact dual alphas check:
alpha = np.array([0.125, 0.125, 0.0, 0.125, 0.125, 0.0])
w_rebuilt = np.sum((alpha * y)[:, None] * X, axis=0)
dual_obj = float(np.sum(alpha)) * 0.5
primal_obj = 0.5 * float(np.dot(w_can, w_can))

assert np.isclose(scale_s, 4.0)
assert list(sv_indices) == [0, 1, 3, 4]  # A, B, D, E ONLY!
assert np.allclose(w_rebuilt, w_can) and np.isclose(dual_obj, primal_obj)

print("WORKED EXAMPLE 1 AUDIT TABLE (Street Width = {:.4f}):".format(2.0 / np.linalg.norm(w_can)))
for nm, yi, fm, gm, al in zip(names, y, func_m, geom_m, alpha):
    tag = "SUPPORT_VECTOR" if fm <= 1.0 + 1e-9 else "Non-SV (alpha=0)"
    print(f"  {nm:11s} | y={int(yi):+2d} | y*f={fm:4.2f} | geom={gm:5.3f} | alpha={al:5.3f} -> {tag}")
print(f"Rebuilt w={w_rebuilt.tolist()} | Primal={primal_obj:.4f} == Dual={dual_obj:.4f} | PASS")
