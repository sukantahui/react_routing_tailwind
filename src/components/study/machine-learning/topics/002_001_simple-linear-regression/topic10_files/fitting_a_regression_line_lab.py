"""
Topic 10: Fitting a Regression Line — Closed-Form OLS vs Standardized Gradient Descent
Demonstrates exact S_xy / S_xx fitting AND iterative Gradient Descent convergence.
"""

xs = [800.0, 1000.0, 1200.0, 1400.0, 1600.0, 1800.0]
ys = [36.0, 43.0, 49.0, 58.0, 65.0, 72.0]  # Flat price (Lakhs) vs Area (sq ft)
n = len(xs)

# 1. Exact Closed-Form OLS
mx, my = sum(xs) / n, sum(ys) / n
sxx = sum((x - mx) ** 2 for x in xs)
sxy = sum((x - mx) * (y - my) for x, y in zip(xs, ys))
b1_ols = sxy / sxx
b0_ols = my - b1_ols * mx

# 2. Gradient Descent on standardized predictor z = (x - mx) / sx
sx = (sxx / n) ** 0.5
zs = [(x - mx) / sx for x in xs]
w0, w1 = 0.0, 0.0
lr = 0.1
for epoch in range(150):
    errs = [y - (w0 + w1 * z) for y, z in zip(ys, zs)]
    w0 += lr * (2.0 / n) * sum(errs)
    w1 += lr * (2.0 / n) * sum(e * z for e, z in zip(errs, zs))

# Convert standardized GD weights back to original sq ft coordinates
b1_gd = w1 / sx
b0_gd = w0 - b1_gd * mx

print(f"Exact Closed-Form : Price = {b0_ols:.5f} + {b1_ols:.6f} * Area")
print(f"Gradient Descent  : Price = {b0_gd:.5f} + {b1_gd:.6f} * Area")
print(f"Slope Difference  : {abs(b1_ols - b1_gd):.2e}")
