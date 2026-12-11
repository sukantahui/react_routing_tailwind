"""
TOPIC 16: WORKED EXAMPLE 3 — STEP-BY-STEP BOX PLOT OUTLIER PROOF
Author: Sukanta Hui | Coder & AccoTax | Barrackpore, WB
"""
import math

DATA = [28, 15, 62, 22, 19, 12, 24, 25, 16, 21, 18]  # Unsorted raw latencies (ms)

def linear_quantile(s, q):
    pos = (len(s) - 1) * q
    lo, hi = math.floor(pos), math.ceil(pos)
    return float(s[lo]) if lo == hi else s[lo] + (pos - lo) * (s[hi] - s[lo])

def step_by_step_proof(raw):
    s = sorted(raw)
    print("Step 1 (Sorted):", s)
    q1 = linear_quantile(s, 0.25)
    med = linear_quantile(s, 0.50)
    q3 = linear_quantile(s, 0.75)
    iqr = q3 - q1
    mild_lo, mild_hi = q1 - 1.5 * iqr, q3 + 1.5 * iqr
    ext_lo, ext_hi = q1 - 3.0 * iqr, q3 + 3.0 * iqr
    inliers = [x for x in s if mild_lo <= x <= mild_hi]
    outliers = [x for x in s if x < mild_lo or x > mild_hi]

    print(f"Step 2 (Quartiles): Q1={q1:.2f}, Median={med:.2f}, Q3={q3:.2f}, IQR={iqr:.2f}")
    print(f"Step 3 (1.5x Fences): [{mild_lo:.2f}, {mild_hi:.2f}] | 3.0x Fences: [{ext_lo:.2f}, {ext_hi:.2f}]")
    print(f"Step 4 (Whiskers): Lower={min(inliers)}, Upper={max(inliers)} | Flagged Outliers={outliers}")

if __name__ == "__main__":
    step_by_step_proof(DATA)
