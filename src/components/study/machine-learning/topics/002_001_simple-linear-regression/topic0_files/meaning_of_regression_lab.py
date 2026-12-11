"""
Topic 0: Meaning of Regression — Pure Python Exploration
Demonstrates signal + noise and variance reduction over mean baseline.
"""

def mean(vals):
    return sum(vals) / len(vals)

def fit_trend(x_vals, y_vals):
    mx, my = mean(x_vals), mean(y_vals)
    num = sum((x - mx) * (y - my) for x, y in zip(x_vals, y_vals))
    den = sum((x - mx) ** 2 for x in x_vals)
    slope = num / den
    intercept = my - slope * mx
    return intercept, slope

# Study hours (X) vs Exam marks (Y) — Barrackpore cohort
students = ["Mamata", "Susmita", "Debangshu", "Swadeep", "Abhronila", "Tuhina", "Mahima"]
hours = [2.0, 3.5, 4.5, 5.5, 6.5, 8.0, 9.0]
marks = [42.0, 51.0, 58.0, 66.0, 72.0, 84.0, 89.0]

y_bar = mean(marks)
b0, b1 = fit_trend(hours, marks)

tss = sum((y - y_bar) ** 2 for y in marks)
sse = sum((y - (b0 + b1 * x)) ** 2 for x, y in zip(hours, marks))
explained_pct = (1.0 - sse / tss) * 100.0

print(f"Naive baseline (predict mean y_bar): {y_bar:.2f} marks | TSS = {tss:.2f}")
print(f"Regression rule: Marks = {b0:.2f} + {b1:.2f} * Hours | SSE = {sse:.2f}")
print(f"Uncertainty reduced by regression: {explained_pct:.2f}%")
print()

for name, x, y in zip(students, hours, marks):
    pred = b0 + b1 * x
    print(f"{name:<10} | Hours={x:4.1f} | Actual={y:5.1f} | Expected={pred:5.2f} | Diff={y - pred:+5.2f}")
