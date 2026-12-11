"""
TOPIC 8: HISTOGRAM & KDE BIN ANALYSIS — PURE PYTHON LAB
Author: Sukanta Hui | Coder & AccoTax | Barrackpore, WB
"""
import math

SCORES = [44, 48, 51, 53, 55, 62, 65, 68, 70, 72, 74, 75, 76, 78, 80, 82, 85, 88, 91, 95]

def histogram(data, bins=5):
    lo, hi = min(data), max(data)
    w = (hi - lo) / bins
    print(f"Range=[{lo}, {hi}], Bins={bins}, Width={w:.2f}")
    for i in range(bins):
        a = lo + i * w
        b = a + w
        cnt = sum(1 for x in data if (a <= x <= b if i == bins - 1 else a <= x < b))
        density = cnt / (len(data) * w)
        print(f"[{a:5.1f}, {b:5.1f}{']' if i==bins-1 else ')'} | {'*' * cnt:12s} | cnt={cnt:2d} | density={density:.4f}")

if __name__ == "__main__":
    histogram(SCORES, bins=4)
    print()
    histogram(SCORES, bins=6)
