"""
Topic 18: Simple Linear Regression Master Quiz & Summary Verifier
Verifies key SLR numerical identities covered across Topics 0-17 in pure Python.
"""
import math

xs = [1, 2, 3, 4, 5, 6]
ys = [4, 7, 9, 12, 14, 17]
n = len(xs)
mx, my = sum(xs)/n, sum(ys)/n
sxx = sum((x-mx)**2 for x in xs)
syy = sum((y-my)**2 for y in ys)
sxy = sum((x-mx)*(y-my) for x, y in zip(xs, ys))

b1 = sxy / sxx
b0 = my - b1 * mx
sse = syy - b1 * sxy
r2 = 1.0 - sse / syy
se_res = math.sqrt(sse / (n - 2))
se_b1 = se_res / math.sqrt(sxx)
t_stat = b1 / se_b1

print(f"Master Verification Summary -> y_hat = {b0:.3f} + {b1:.3f}x")
print(f"R^2 = {r2:.5f} | F = {r2/(1-r2)*(n-2):.2f} == t^2 = {t_stat**2:.2f}")
