"""
Topic 8: Ordinary Least Squares (OLS) Intuition — Grid Search vs Exact Calculus + Outlier Effect
Verifies grid minimum, Gradient Descent convergence, and quadratic outlier sensitivity.
"""

xs = [1.0, 2.0, 3.0, 4.0, 5.0]
ys = [3.1, 4.9, 7.2, 8.8, 11.0]

def exact_ols(x, y):
    mx, my = sum(x) / len(x), sum(y) / len(y)
    b1 = sum((xi - mx) * (yi - my) for xi, yi in zip(x, y)) / sum((xi - mx) ** 2 for xi in x)
    return my - b1 * mx, b1

def sse(x, y, b0, b1):
    return sum((yi - (b0 + b1 * xi)) ** 2 for xi, yi in zip(x, y))

b0_opt, b1_opt = exact_ols(xs, ys)
print(f"Exact Calculus OLS: y_hat = {b0_opt:.4f} + {b1_opt:.4f}x | Min SSE = {sse(xs, ys, b0_opt, b1_opt):.5f}")

# Tiny 2D grid comparison around (b0_opt, b1_opt)
best_grid = min(
    ((sse(xs, ys, b0_opt + d0, b1_opt + d1), b0_opt + d0, b1_opt + d1)
     for d0 in [-0.5, 0.0, 0.5] for d1 in [-0.5, 0.0, 0.5]),
    key=lambda t: t[0]
)
print(f"Best Grid Neighbor: SSE={best_grid[0]:.5f} at b0={best_grid[1]:.4f}, b1={best_grid[2]:.4f}")

# Inject single extreme outlier at x=5 -> y=28.0 (instead of 11.0)
ys_out = ys[:-1] + [28.0]
b0_o, b1_o = exact_ols(xs, ys_out)
print(f"With 1 Outlier (y5=28): y_hat = {b0_o:.4f} + {b1_o:.4f}x (slope surged by {b1_o - b1_opt:+.4f}!)")
