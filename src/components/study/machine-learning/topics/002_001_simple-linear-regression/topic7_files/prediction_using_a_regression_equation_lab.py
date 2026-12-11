"""
Topic 7: Prediction, Interpolation, Extrapolation & Interval Widths
Demonstrates safe prediction checks, SE(mean CI) vs SE(single PI), and boundary flags.
"""
import math

hours = [2.0, 3.0, 4.0, 5.0, 6.0, 7.0, 8.0, 9.0]
marks = [41.0, 49.0, 55.0, 63.0, 70.0, 77.0, 83.0, 90.0]
n = len(hours)
mx, my = sum(hours) / n, sum(marks) / n
sxx = sum((x - mx) ** 2 for x in hours)
b1 = sum((x - mx) * (y - my) for x, y in zip(hours, marks)) / sxx
b0 = my - b1 * mx

sse = sum((y - (b0 + b1 * x)) ** 2 for x, y in zip(hours, marks))
se_res = math.sqrt(sse / (n - 2))
x_min, x_max = min(hours), max(hours)

def predict_with_audit(x_new):
    y_hat = b0 + b1 * x_new
    zone = "INTERPOLATION" if x_min <= x_new <= x_max else "EXTRAPOLATION WARNING"
    se_mean = se_res * math.sqrt(1.0 / n + ((x_new - mx) ** 2) / sxx)
    se_ind = se_res * math.sqrt(1.0 + 1.0 / n + ((x_new - mx) ** 2) / sxx)
    return y_hat, zone, se_mean, se_ind

print(f"Fitted Rule: Marks = {b0:.2f} + {b1:.2f}*Hours | Range=[{x_min}, {x_max}] | s_e={se_res:.2f}")
print()
for h in [5.5, 8.5, 14.0]:
    yh, z, sem, sei = predict_with_audit(h)
    note = " (>100 impossible!)" if yh > 100 else ""
    print(f"Hours={h:4.1f} -> Pred={yh:6.2f}{note} | SE(mean)={sem:.2f} | SE(single)={sei:.2f} | [{z}]")
