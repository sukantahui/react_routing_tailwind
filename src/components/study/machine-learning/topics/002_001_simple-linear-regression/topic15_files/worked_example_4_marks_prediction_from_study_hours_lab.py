"""
Topic 15: Worked Example 4 — Marks Prediction from Study Hours
Full Barrackpore student table, ceiling-cap audit x_ceiling=(100-b0)/b1, and residual feedback.
"""
import math

cohort = [
    ("Debangshu", 1.5, 37.0),
    ("Swadeep",   3.0, 45.0),
    ("Mamata",    4.5, 57.0),
    ("Susmita",   6.0, 68.0),
    ("Abhronila", 7.5, 76.0),
    ("Tuhina",    9.0, 88.0),
    ("Mahima",   10.5, 96.0),
]

xs = [row[1] for row in cohort]
ys = [row[2] for row in cohort]
n = len(cohort)

mx, my = sum(xs) / n, sum(ys) / n
sxx = sum((x - mx) ** 2 for x in xs)
syy = sum((y - my) ** 2 for y in ys)
sxy = sum((x - mx) * (y - my) for x, y in zip(xs, ys))

b1 = sxy / sxx
b0 = my - b1 * mx
x_ceil = (100.0 - b0) / b1

sse = 0.0
print(f"Fitted: Marks = {b0:.2f} + {b1:.2f} * Weekly_Hours | Ceiling (100 marks) crossed at {x_ceil:.2f} hrs/wk")
print()
for name, x, y in cohort:
    yh = b0 + b1 * x
    e = y - yh
    sse += e * e
    print(f"  {name:<10} | Hrs={x:4.1f} | Actual={y:5.1f} | Pred={yh:5.2f} | Residual={e:+5.2f}")

rmse = math.sqrt(sse / n)
r2 = 1.0 - sse / syy
print()
print(f"RMSE = {rmse:.2f} marks | R^2 = {r2:.4f}")
raw_13 = b0 + b1 * 13.0
print(f"Extrapolation Check (13 hrs/wk): raw={raw_13:.2f} marks -> EXCEEDS 100 CAP! Warning issued.")
