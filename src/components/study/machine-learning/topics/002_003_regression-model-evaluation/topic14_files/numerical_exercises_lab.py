"""
Topic 14: Numerical Exercises — Automated Solutions for Exam Drills A, B, C, D
Verifies error tables, negative Test R2, Adjusted R2, and pooled multi-batch RMSE.
"""
import math

# Exercise A: Errors [-3, +1, +5, -3]
errs_a = [-3.0, 1.0, 5.0, -3.0]
mae_a = sum(abs(e) for e in errs_a) / len(errs_a)
mse_a = sum(e * e for e in errs_a) / len(errs_a)
rmse_a = math.sqrt(mse_a)
print(f"Exercise A -> MAE={mae_a:.2f}, MSE={mse_a:.2f}, RMSE={rmse_a:.4f} (Check: {mae_a} <= {rmse_a:.2f} <= {max(abs(e) for e in errs_a)})")

# Exercise B: Negative Test R2 (TSS=400, SSE=480)
tss_b, sse_b = 400.0, 480.0
r2_b = 1.0 - sse_b / tss_b
print(f"Exercise B -> Test R^2 = 1 - {sse_b}/{tss_b} = {r2_b:.2f} (Worse than constant y_bar!)")

# Exercise C: Adjusted R2 (n=21, p=4, R2=0.84)
n_c, p_c, r2_c = 21, 4, 0.84
adj_r2_c = 1.0 - ((1.0 - r2_c) * (n_c - 1)) / (n_c - p_c - 1)
print(f"Exercise C -> Adj R^2 = {adj_r2_c:.4f} (strictly <= plain R^2 {r2_c})")

# Exercise D: Pooling Unequal Batches (n1=10 RMSE1=2.0, n2=30 RMSE2=4.0)
n1, r1, n2, r2 = 10, 2.0, 30, 4.0
sse_tot = n1 * (r1 ** 2) + n2 * (r2 ** 2)
pooled_mse = sse_tot / (n1 + n2)
pooled_rmse = math.sqrt(pooled_mse)
print(f"Exercise D -> Pooled SSE={sse_tot:.1f}, MSE={pooled_mse:.2f}, Pooled RMSE={pooled_rmse:.4f}")
