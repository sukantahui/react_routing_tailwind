"""
Topic 4: Regression Equation — Normal Equations & Formula Equivalence
Proves deviation formula matches raw-sum formula and centroid property holds exactly.
"""

xs = [2, 4, 6, 8, 10]
ys = [15, 22, 27, 34, 42]
n = len(xs)

# Method 1: Deviation-centered form
mx = sum(xs) / n
my = sum(ys) / n
sxx = sum((x - mx) ** 2 for x in xs)
sxy = sum((x - mx) * (y - my) for x, y in zip(xs, ys))
b1_dev = sxy / sxx
b0_dev = my - b1_dev * mx

# Method 2: Raw-sum Normal Equations formula
sx = sum(xs)
sy = sum(ys)
sxx_raw = sum(x * x for x in xs)
sxy_raw = sum(x * y for x, y in zip(xs, ys))
b1_raw = (n * sxy_raw - sx * sy) / (n * sxx_raw - sx * sx)
b0_raw = (sy - b1_raw * sx) / n

print(f"Deviation Form  : y_hat = {b0_dev:.4f} + {b1_dev:.4f} * x")
print(f"Normal Eqns Form: y_hat = {b0_raw:.4f} + {b1_raw:.4f} * x")
print(f"Difference in slope: {abs(b1_dev - b1_raw):.2e}")
print(f"Centroid check at x_bar={mx}: y_hat = {b0_dev + b1_dev * mx:.4f} vs y_bar = {my:.4f}")
