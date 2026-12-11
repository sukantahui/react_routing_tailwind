"""
Topic 3: Simple Linear Regression Population vs Sample Estimation
Simulates drawing two independent samples from a known population truth (beta0=25, beta1=7.5).
"""
import random

random.seed(42)
TRUE_B0, TRUE_B1, NOISE_SD = 25.0, 7.5, 4.0

def fit_slr(xs, ys):
    mx, my = sum(xs) / len(xs), sum(ys) / len(ys)
    sxx = sum((x - mx) ** 2 for x in xs)
    b1 = sum((x - mx) * (y - my) for x, y in zip(xs, ys)) / sxx
    b0 = my - b1 * mx
    return b0, b1

def draw_sample(x_grid):
    ys = [TRUE_B0 + TRUE_B1 * x + random.gauss(0.0, NOISE_SD) for x in x_grid]
    return fit_slr(x_grid, ys)

narrow_x = [4.5, 4.8, 5.0, 5.1, 5.2, 5.4, 5.5]
wide_x = [1.0, 2.5, 4.0, 5.5, 7.0, 8.5, 10.0]

print(f"Population Truth: beta0 = {TRUE_B0}, beta1 = {TRUE_B1}")
print()
for label, grid in [("Narrow X spread", narrow_x), ("Wide X spread", wide_x)]:
    slopes = [draw_sample(grid)[1] for _ in range(5)]
    print(f"{label:<16} -> 5 sample slope estimates b1: {[round(s, 2) for s in slopes]}")
