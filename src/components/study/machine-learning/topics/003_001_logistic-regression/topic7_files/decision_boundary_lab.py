"""
Topic 7: Decision Boundary Geometry & Non-Linear Radial Feature Expansion
Pure Python demonstration computing 2D boundary intersections, margins, and circle split.
"""
import math

w1, w2, b = 0.9, 0.8, -8.8
norm_w = math.hypot(w1, w2)

points = [
    ("Debangshu", 3.0, 4.0, 0),
    ("Tuhina",    4.5, 5.0, 0),
    ("Susmita",   6.0, 6.5, 1),
    ("Mahima",    8.5, 7.5, 1),
]

print(f"2D Boundary: {w1}*x1 + {w2}*x2 + ({b}) = 0")
print(f"Slope-Intercept Form: x2 = {-w1/w2:.3f}*x1 + {-b/w2:.2f}\n")
for name, x1, x2, actual in points:
    z = w1 * x1 + w2 * x2 + b
    dist = z / norm_w
    p = 1.0 / (1.0 + math.exp(-z))
    print(f"{name:<10} ({x1},{x2}) | z={z:>+5.2f} | Signed Margin={dist:>+5.2f} | p={p:.3f} | y={actual}")

# Non-linear circular split using x1^2 + x2^2 <= R^2 (R = 5.0)
print("\nRadial Feature Expansion Check (Inside Circle R=5 -> Pass=1):")
for x1, x2 in [(2, 3), (4, 4)]:
    z_rad = 25.0 - (x1**2 + x2**2)
    print(f"Point ({x1},{x2}) -> r^2={x1**2+x2**2} -> z={z_rad:+.1f} -> Class={1 if z_rad >= 0 else 0}")
