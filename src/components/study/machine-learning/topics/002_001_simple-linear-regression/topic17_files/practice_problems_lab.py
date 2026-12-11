"""
Topic 17: Practice Problems — Linearization, Leave-One-Out Audit & Train/Test Split
Solves 3 multi-step challenges in pure Python comparing naive vs fixed SLR fits.
"""
import math

def fit_slr(xs, ys):
    n = len(xs)
    mx, my = sum(xs)/n, sum(ys)/n
    sxx = sum((x-mx)**2 for x in xs)
    syy = sum((y-my)**2 for y in ys)
    sxy = sum((x-mx)*(y-my) for x, y in zip(xs, ys))
    b1 = sxy / sxx
    b0 = my - b1 * mx
    sse = sum((y - (b0 + b1*x))**2 for x, y in zip(xs, ys))
    return b0, b1, math.sqrt(sse / n), 1.0 - sse / syy

# CHALLENGE 1: Braking Distance (m) vs Speed (km/h) -> Curvature Fix via Speed^2
speeds = [20, 30, 40, 50, 60, 70, 80, 90]
dists = [6.0, 12.2, 20.5, 31.8, 45.0, 60.5, 79.0, 99.5]

_, _, rmse_raw, r2_raw = fit_slr(speeds, dists)
b0_sq, b1_sq, rmse_sq, r2_sq = fit_slr([v*v for v in speeds], dists)
print(f"Challenge 1 (Raw Speed)  : RMSE={rmse_raw:.3f}m | R2={r2_raw:.4f} (Curved U-residuals!)")
print(f"Challenge 1 (Speed^2 OLS): RMSE={rmse_sq:.3f}m | R2={r2_sq:.5f} | Dist = {b0_sq:.2f} + {b1_sq:.5f}*v^2")
print()

# CHALLENGE 2: Leave-One-Out Typo Audit
exp_x = [1, 2, 3, 4, 5, 6, 12]
sal_y = [3.2, 4.0, 4.8, 5.5, 6.4, 7.1, 1.8]  # Typo: 12 yrs recorded as 1.8L instead of 11.8L!
b0_all, b1_all, _, r2_all = fit_slr(exp_x, sal_y)
b0_clean, b1_clean, _, r2_clean = fit_slr(exp_x[:-1], sal_y[:-1])
print(f"Challenge 2 (With typo row 12->1.8L)  : b1={b1_all:+.3f}L/yr | R2={r2_all:.4f}")
print(f"Challenge 2 (Without extreme outlier) : b1={b1_clean:+.3f}L/yr | R2={r2_clean:.4f}")
print()

# CHALLENGE 3: Out-of-Sample Test Evaluation (No Leakage)
train_x, train_y = [2, 3, 4, 5, 6, 7], [40, 48, 55, 64, 71, 79]
test_x, test_y = [2.5, 5.5, 8.0], [44.0, 67.0, 87.5]
b0_t, b1_t, tr_rmse, _ = fit_slr(train_x, train_y)
test_preds = [b0_t + b1_t * x for x in test_x]
test_rmse = math.sqrt(sum((y - yp)**2 for y, yp in zip(test_y, test_preds)) / len(test_x))
print(f"Challenge 3 Train RMSE={tr_rmse:.2f} vs Held-Out Test RMSE={test_rmse:.2f} marks")
