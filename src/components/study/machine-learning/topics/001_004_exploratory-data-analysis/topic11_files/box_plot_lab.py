"""
TOPIC 11: BOX PLOT (5-NUMBER SUMMARY & TUKEY FENCES) — PURE PYTHON LAB
Author: Sukanta Hui | Coder & AccoTax | Barrackpore, WB
"""
import math

DELIVERY_MINS = [18, 20, 21, 22, 23, 24, 25, 27, 29, 31, 68]

def quantile(sorted_vals, q):
    pos = (len(sorted_vals) - 1) * q
    lo = math.floor(pos)
    hi = math.ceil(pos)
    if lo == hi:
        return float(sorted_vals[lo])
    return sorted_vals[lo] + (pos - lo) * (sorted_vals[hi] - sorted_vals[lo])

def boxplot_summary(values, whis=1.5):
    s = sorted(values)
    q1, med, q3 = quantile(s, 0.25), quantile(s, 0.50), quantile(s, 0.75)
    iqr = q3 - q1
    f_lo, f_hi = q1 - whis * iqr, q3 + whis * iqr
    inliers = [x for x in s if f_lo <= x <= f_hi]
    outliers = [x for x in s if x < f_lo or x > f_hi]
    print(f"5-Num Summary (whis={whis}): MinInlier={min(inliers)}, Q1={q1:.2f}, Med={med:.2f}, Q3={q3:.2f}, MaxInlier={max(inliers)}")
    print(f"IQR={iqr:.2f} | Fences=[{f_lo:.2f}, {f_hi:.2f}] | Outliers={outliers}")

if __name__ == "__main__":
    boxplot_summary(DELIVERY_MINS, whis=1.5)
