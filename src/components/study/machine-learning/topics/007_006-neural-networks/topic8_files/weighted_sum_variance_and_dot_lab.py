import numpy as np

# Topic 8 Lab: Sum Variance Scaling Law (D=10 vs D=2000) + Row-vs-Column Equivalence & Cosine Overlap!
rng = np.random.default_rng(768)

# 1. Exact Sum Variance Proof: Var(X @ w) = D * Var(w) for unit inputs!
for D in [10, 2000]:
    X_u = rng.normal(0, 1.0, (2000, D))
    w_unscaled = rng.normal(0, 1.0, D)
    w_scaled   = rng.normal(0, 1.0 / np.sqrt(D), D)
    std_un = float(np.std(X_u @ w_unscaled))
    std_sc = float(np.std(X_u @ w_scaled))
    if D == 2000:
        assert std_un > 35.0 and 0.90 < std_sc < 1.12

# 2. Exact Translation Between Column-Form W_col @ x + b and Row-Batch X @ W_row + b!
B, D_in, H_out = 12, 5, 4
X_b = rng.normal(0, 1.0, (B, D_in))
W_row = rng.normal(0, 0.5, (D_in, H_out))
b_vec = rng.normal(0, 0.2, H_out)
Z_row_batch = X_b @ W_row + b_vec

W_col = W_row.T  # Shape (H_out, D_in) as used in W_col @ x_col + b!
Z_col_loop = np.array([(W_col @ X_b[i] + b_vec) for i in range(B)])
assert np.allclose(Z_row_batch, Z_col_loop, atol=1e-13)

# 3. Cosine Template Alignment: Same norm vectors score strictly highest along parallel direction!
w_tmpl = np.array([3.0, 4.0])  # norm = 5
x_par  = np.array([6.0, 8.0])  # norm = 10, angle 0 deg -> dot = +50
x_orth = np.array([-8.0, 6.0]) # norm = 10, angle 90 deg -> dot = 0
x_opp  = np.array([-6.0, -8.0])# norm = 10, angle 180 deg -> dot = -50
assert float(w_tmpl @ x_par) == 50.0 and float(w_tmpl @ x_orth) == 0.0 and float(w_tmpl @ x_opp) == -50.0

print(f"D=2000 Unscaled Std={std_un:.1f} vs Scaled(1/sqrt(D))={std_sc:.3f} (~1.0) | Row/Col MaxDiff={np.max(np.abs(Z_row_batch-Z_col_loop)):.1e} | Dot=[50,0,-50] | PASS")
