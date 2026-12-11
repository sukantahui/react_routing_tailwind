"""
Topic 12: Worked Example 1 — Salary Prediction from Experience (INR Lakhs)
Complete step-by-step arithmetic ledger, OLS fit, residual audit, and new predictions.
"""
import math

exp = [1.0, 2.0, 3.0, 4.0, 5.0, 6.0, 8.0, 10.0]
ctc = [3.4, 4.1, 4.9, 5.8, 6.4, 7.2, 8.9, 10.5]
n = len(exp)

mx = sum(exp) / n
my = sum(ctc) / n

sxx = sum((x - mx) ** 2 for x in exp)
syy = sum((y - my) ** 2 for y in ctc)
sxy = sum((x - mx) * (y - my) for x, y in zip(exp, ctc))

b1 = sxy / sxx
b0 = my - b1 * mx

print(f"n={n} | Mean Exp (x_bar) = {mx:.3f} yrs | Mean CTC (y_bar) = Rs {my:.3f}L")
print(f"S_xx = {sxx:.4f} | S_xy = {sxy:.4f} | S_yy = {syy:.4f}")
print(f"Fitted Equation: CTC_hat(Rs L) = {b0:.4f} + {b1:.4f} * Exp")
print()
print("Row-by-row Calculation & Residual Audit:")
sse = 0.0
for x, y in zip(exp, ctc):
    yh = b0 + b1 * x
    e = y - yh
    sse += e * e
    print(f"  Exp={x:4.1f} | Actual={y:5.2f}L | Pred={yh:5.2f}L | e={e:+6.3f}L")

rmse = math.sqrt(sse / n)
r2 = 1.0 - sse / syy
print()
print(f"SSE = {sse:.5f} | RMSE = Rs {rmse:.4f}L | R^2 = {r2:.5f}")
for test_exp in [4.5, 7.0]:
    print(f"Forecast at {test_exp} yrs: Rs {b0 + b1 * test_exp:.2f} Lakhs [INTERPOLATION]")
