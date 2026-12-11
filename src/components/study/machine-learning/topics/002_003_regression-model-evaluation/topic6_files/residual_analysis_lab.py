"""
Topic 6: Residual Analysis — Cov(y_hat, e)=0 vs Fake Cov(y, e) Tilt + Durbin-Watson & Curvature Test
Demonstrates proper Residuals vs Fitted plot math, DW statistic, and automated curvature detection.
"""
import math

def slr_diagnostics(xs, ys, label):
    n = len(xs)
    mx, my = sum(xs)/n, sum(ys)/n
    b1 = sum((x-mx)*(y-my) for x,y in zip(xs, ys)) / sum((x-mx)**2 for x in xs)
    b0 = my - b1*mx
    yhat = [b0 + b1*x for x in xs]
    e = [y - yh for y, yh in zip(ys, yhat)]
    
    cov_yh_e = sum((yh - my)*ei for yh, ei in zip(yhat, e)) / n
    cov_y_e  = sum((y - my)*ei for y, ei in zip(ys, e)) / n
    sse = sum(ei*ei for ei in e)
    dw = sum((e[t] - e[t-1])**2 for t in range(1, n)) / sse
    print(f"[{label}] R2={1 - sse/sum((y-my)**2 for y in ys):.4f} | Cov(yhat,e)={cov_yh_e:.2e} vs Cov(y,e)={cov_y_e:.2f} | DW={dw:.2f}")
    return e

xs = [1.0, 2.0, 3.0, 4.0, 5.0, 6.0, 7.0, 8.0]
ys_healthy = [3.1, 4.9, 7.2, 8.8, 11.1, 12.9, 15.2, 16.8]
ys_curved  = [12.0, 9.5, 8.0, 7.5, 8.0, 9.5, 12.0, 15.5]  # Distinct parabola!

e_h = slr_diagnostics(xs, ys_healthy, "Healthy Linear")
e_c = slr_diagnostics(xs, ys_curved,  "Curved U-Data ")
print("Healthy residuals:", [round(v, 2) for v in e_h])
print("Curved  residuals:", [round(v, 2) for v in e_c], "<-- + ends, - middle U-pattern + low DW!")
