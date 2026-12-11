"""
Topic 9: Residuals, Prediction Errors & ANOVA Decomposition (TSS = SSR + SSE)
Computes individual residuals, checks orthogonality, and compares Linear vs Quadratic data residuals.
"""
import math

xs = [1, 2, 3, 4, 5, 6, 7, 8]
ys = [12, 19, 25, 31, 39, 44, 52, 58]
n = len(xs)
mx, my = sum(xs) / n, sum(ys) / n
b1 = sum((x - mx) * (y - my) for x, y in zip(xs, ys)) / sum((x - mx) ** 2 for x in xs)
b0 = my - b1 * mx

preds = [b0 + b1 * x for x in xs]
res = [y - yh for y, yh in zip(ys, preds)]

tss = sum((y - my) ** 2 for y in ys)
ssr = sum((yh - my) ** 2 for yh in preds)
sse = sum(e * e for e in res)
rmse = math.sqrt(sse / n)
rse = math.sqrt(sse / (n - 2))
mae = sum(abs(e) for e in res) / n
r2 = 1.0 - sse / tss

print(f"Fitted: y_hat = {b0:.3f} + {b1:.3f}*x | R^2 = {r2:.5f}")
print(f"ANOVA Check: TSS={tss:.3f} vs SSR+SSE = {ssr:.3f} + {sse:.3f} = {ssr+sse:.3f}")
print(f"Errors: RMSE={rmse:.3f} | RSE(n-2)={rse:.3f} | MAE={mae:.3f}")
print(f"Orthogonality: sum(e)={sum(res):.2e} | sum(y_hat*e)={sum(yh*e for yh,e in zip(preds,res)):.2e}")
print()
for x, y, yh, e in zip(xs, ys, preds, res):
    status = "under-pred" if e > 0 else "over-pred"
    print(f"x={x} | actual={y:2d} | pred={yh:5.2f} | e={e:+6.2f} ({status})")
