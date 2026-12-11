"""
Topic 16: Numerical Exercises — Worked Pen-and-Paper Verifier
Solves (1) 5-point table, (2) summary-statistics set, (3) dual regression line recovery, (4) SD+r conversion.
"""
import math

print("=== EXERCISE 1: Raw Table (X=[2,4,6,8,10], Y=[5,9,10,15,16]) ===")
xs, ys = [2, 4, 6, 8, 10], [5, 9, 10, 15, 16]
n = len(xs)
mx, my = sum(xs)/n, sum(ys)/n
sxx = sum((x-mx)**2 for x in xs)
syy = sum((y-my)**2 for y in ys)
sxy = sum((x-mx)*(y-my) for x, y in zip(xs, ys))
b1 = sxy / sxx
b0 = my - b1 * mx
sse = syy - b1 * sxy
r2 = 1 - sse / syy
print(f"x_bar={mx}, y_bar={my}, Sxx={sxx}, Sxy={sxy}, Syy={syy}")
print(f"y_hat = {b0:.2f} + {b1:.2f}x | SSE={sse:.2f} | R^2={r2:.4f} | y_hat(7)={b0+b1*7:.2f}")
print()

print("=== EXERCISE 2: From Summary Sums (n=10, Sx=50, Sy=120, Sxx=80, Sxy=200, Syy=625) ===")
b1_e2 = 200.0 / 80.0
b0_e2 = (120.0 / 10.0) - b1_e2 * (50.0 / 10.0)
r2_e2 = (200.0 ** 2) / (80.0 * 625.0)
print(f"y_hat = {b0_e2:.2f} + {b1_e2:.2f}x | R^2 = {r2_e2:.4f}")
print()

print("=== EXERCISE 3: Dual Regression Lines (8x - 10y + 66 = 0, 40x - 18y = 214) ===")
# Solve linear system: 8x - 10y = -66  &  40x - 18y = 214
# Multiply eq1 by 5: 40x - 50y = -330; subtract from eq2: 32y = 544 -> y_bar = 17
y_bar = (214.0 - 5 * (-66.0)) / (-18.0 - 5 * (-10.0))
x_bar = (-66.0 + 10.0 * y_bar) / 8.0
# Candidate assignment: Eq1 as Y on X (y = 0.8x + 6.6) & Eq2 as X on Y (x = 0.45y + 5.35)
byx, bxy = 8.0 / 10.0, 18.0 / 40.0
r = math.sqrt(byx * bxy)  # positive since both slopes > 0
print(f"Centroid: x_bar = {x_bar:.1f}, y_bar = {y_bar:.1f}")
print(f"Slopes: b_yx = {byx:.2f}, b_xy = {bxy:.2f} | Product r^2 = {byx*bxy:.2f} -> r = +{r:.2f}")
