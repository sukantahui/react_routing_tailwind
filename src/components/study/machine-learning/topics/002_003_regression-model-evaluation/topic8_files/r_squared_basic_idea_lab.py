"""
Topic 8: R-Squared (R^2) — ANOVA Partition, Cor(Y, Y_hat)^2 & Negative Test R^2 Demo
Verifies train R^2 = SSR/TSS = Cor(y, yhat)^2 and shows how bad out-of-sample extrapolation gives R^2 < 0.
"""
import math

def r2_score_manual(y_true, y_pred):
    my = sum(y_true) / len(y_true)
    tss = sum((y - my) ** 2 for y in y_true)
    sse = sum((y - yp) ** 2 for y, yp in zip(y_true, y_pred))
    return 1.0 - sse / tss, sse, tss

# 1. Clean Training OLS verification
xs = [1, 2, 3, 4, 5, 6]
ys = [12, 18, 25, 31, 36, 44]
n = len(xs)
mx, my = sum(xs)/n, sum(ys)/n
b1 = sum((x-mx)*(y-my) for x,y in zip(xs, ys)) / sum((x-mx)**2 for x in xs)
b0 = my - b1*mx
yhat_tr = [b0 + b1*x for x in xs]
r2_tr, sse_tr, tss_tr = r2_score_manual(ys, yhat_tr)
ssr_tr = sum((yh - my)**2 for yh in yhat_tr)

# Cor(y, yhat)^2 check
sy = math.sqrt(tss_tr)
syh = math.sqrt(sum((yh - my)**2 for yh in yhat_tr))
cor_y_yh = sum((y-my)*(yh-my) for y, yh in zip(ys, yhat_tr)) / (sy * syh)

print(f"Train R^2 = {r2_tr:.5f} == SSR/TSS = {ssr_tr/tss_tr:.5f} == Cor(y, yhat)^2 = {cor_y_yh**2:.5f}")

# 2. Out-of-sample failure giving NEGATIVE Test R^2 (extrapolation into flat saturated plateau!)
test_x = [20, 22, 24, 26]
test_y = [50.0, 51.0, 49.5, 50.5]  # True output leveled off near 50!
bad_preds = [b0 + b1*x for x in test_x]  # Extrapolates wildly up to ~130..165!
r2_te, sse_te, tss_te = r2_score_manual(test_y, bad_preds)
print(f"Extrapolated Test SSE={sse_te:,.1f} >> Test TSS={tss_te:.1f} -> Test R^2 = {r2_te:.2f} (NEGATIVE!)")
