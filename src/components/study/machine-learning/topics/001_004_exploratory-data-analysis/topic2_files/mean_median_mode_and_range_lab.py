"""
TOPIC 2: MEAN, MEDIAN, MODE AND RANGE — PURE PYTHON LAB
Author: Sukanta Hui | Coder & AccoTax | Barrackpore, WB
"""
from collections import Counter

SALARIES_LPA = [4.2, 4.8, 5.0, 5.0, 5.4, 5.8, 6.2, 6.5, 42.0]

def compute_location_and_range(values):
    s = sorted(values)
    n = len(s)
    mean_v = sum(s) / n
    mid = n // 2
    median_v = s[mid] if n % 2 == 1 else (s[mid - 1] + s[mid]) / 2.0
    counts = Counter(s)
    max_freq = max(counts.values())
    modes = [k for k, v in counts.items() if v == max_freq]
    rng = s[-1] - s[0]

    print(f"Sorted Values : {s}")
    print(f"Mean          : ₹{mean_v:.2f} LPA (distorted by ₹42.0 LPA outlier)")
    print(f"Median        : ₹{median_v:.2f} LPA (true typical salary)")
    print(f"Mode(s)       : {modes} (freq={max_freq})")
    print(f"Range         : ₹{rng:.2f} LPA")

if __name__ == "__main__":
    compute_location_and_range(SALARIES_LPA)
