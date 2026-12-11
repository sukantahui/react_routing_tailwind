"""
TOPIC 1: DESCRIPTIVE STATISTICS — PURE PYTHON LAB
Author: Sukanta Hui | Coder & AccoTax | Barrackpore, WB
"""
import math

ORDER_AMOUNTS_INR = [320, 410, 450, 480, 510, 540, 590, 620, 740, 2450]

def percentile(sorted_vals, p):
    pos = (len(sorted_vals) - 1) * (p / 100.0)
    lo = math.floor(pos)
    hi = math.ceil(pos)
    if lo == hi:
        return float(sorted_vals[lo])
    return sorted_vals[lo] + (pos - lo) * (sorted_vals[hi] - sorted_vals[lo])

def describe(data):
    s = sorted(data)
    n = len(s)
    mu = sum(s) / n
    var = sum((x - mu) ** 2 for x in s) / (n - 1)
    std = math.sqrt(var)
    q1, med, q3 = percentile(s, 25), percentile(s, 50), percentile(s, 75)
    skew = (sum((x - mu) ** 3 for x in s) / n) / (std ** 3)
    print(f"Count={n}, Mean=₹{mu:.2f}, Std=₹{std:.2f}")
    print(f"Min=₹{s[0]}, Q1=₹{q1:.2f}, Median=₹{med:.2f}, Q3=₹{q3:.2f}, Max=₹{s[-1]}")
    print(f"IQR=₹{q3-q1:.2f}, Sample Skewness={skew:.2f}")

if __name__ == "__main__":
    describe(ORDER_AMOUNTS_INR)
