"""
TOPIC 6: CORRELATION (PEARSON, SPEARMAN & NON-LINEAR TRAP) — PURE PYTHON
Author: Sukanta Hui | Coder & AccoTax | Barrackpore, WB
"""
import math

def pearson_r(xs, ys):
    n = len(xs)
    mx, my = sum(xs) / n, sum(ys) / n
    cov = sum((x - mx) * (y - my) for x, y in zip(xs, ys))
    sx = math.sqrt(sum((x - mx) ** 2 for x in xs))
    sy = math.sqrt(sum((y - my) ** 2 for y in ys))
    return cov / (sx * sy) if sx * sy else 0.0

def demo():
    study_hrs = [4, 8, 12, 16, 20, 24]
    exam_scores = [52, 60, 69, 78, 86, 94]
    print(f"Positive Linear r (Study vs Score): {pearson_r(study_hrs, exam_scores):+.4f}")

    xs = [-3, -2, -1, 0, 1, 2, 3]
    ys_parabola = [x ** 2 for x in xs]
    print(f"Non-Linear Trap r (y = x^2)       : {pearson_r(xs, ys_parabola):+.4f}  <-- zero r despite exact formula!")

    # Monotonic exponential curve: Spearman rank r vs Pearson r
    exp_x = [1, 2, 3, 4, 5, 6]
    exp_y = [2, 4, 8, 16, 64, 1024]
    print(f"Skewed Exponential Pearson r      : {pearson_r(exp_x, exp_y):+.4f} (ranks would give +1.0000)")

if __name__ == "__main__":
    demo()
