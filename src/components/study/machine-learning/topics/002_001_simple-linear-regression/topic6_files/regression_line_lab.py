"""
Topic 6: The Regression Line — Spring Energy & Uniqueness Verification
Verifies (x_bar, y_bar) anchor, sum(e)=0, sum(x*e)=0, and SSE minimum vs perturbed slopes.
"""

xs = [1, 2, 3, 4, 5, 6, 7, 8]
ys = [3.2, 4.9, 6.1, 8.4, 9.8, 12.1, 13.7, 16.0]

mx, my = sum(xs) / len(xs), sum(ys) / len(ys)
b1 = sum((x - mx) * (y - my) for x, y in zip(xs, ys)) / sum((x - mx) ** 2 for x in xs)
b0 = my - b1 * mx

def compute_sse(intercept, slope):
    return sum((y - (intercept + slope * x)) ** 2 for x, y in zip(xs, ys))

res = [y - (b0 + b1 * x) for x, y in zip(xs, ys)]
print(f"OLS Line: y_hat = {b0:.4f} + {b1:.4f} * x")
print(f"Centroid check: y_hat({mx}) = {b0 + b1 * mx:.4f} == y_bar = {my:.4f}")
print(f"Sum of residuals      = {sum(res):.2e}")
print(f"Torque sum sum(x * e) = {sum(x * e for x, e in zip(xs, res)):.2e}")
print()

print("Perturbing slope around OLS while pivoting through centroid (x_bar, y_bar):")
for delta in [-0.4, -0.2, 0.0, +0.2, +0.4]:
    s_try = b1 + delta
    i_try = my - s_try * mx
    tag = "<-- UNIQUE MINIMUM" if delta == 0.0 else ""
    print(f"  slope={s_try:.4f} | SSE={compute_sse(i_try, s_try):.5f} {tag}")
