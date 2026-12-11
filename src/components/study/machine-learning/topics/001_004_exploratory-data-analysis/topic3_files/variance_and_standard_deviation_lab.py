"""
TOPIC 3: VARIANCE AND STANDARD DEVIATION — PURE PYTHON LAB
Author: Sukanta Hui | Coder & AccoTax | Barrackpore, WB
"""
import math

BATCH_A = [70, 71, 72, 72, 73, 74]
BATCH_B = [42, 58, 72, 72, 86, 102]

def analyze_dispersion(label, values):
    n = len(values)
    mu = sum(values) / n
    ss = sum((x - mu) ** 2 for x in values)
    pop_var = ss / n
    sample_var = ss / (n - 1)
    pop_std = math.sqrt(pop_var)
    sample_std = math.sqrt(sample_var)
    z_last = (values[-1] - mu) / sample_std
    print(f"[{label}] Mean={mu:.2f} | PopVar={pop_var:.2f} | SampleVar(N-1)={sample_var:.2f}")
    print(f"          PopStd={pop_std:.2f} | SampleStd={sample_std:.2f} | Z(last)={z_last:+.2f}")

if __name__ == "__main__":
    analyze_dispersion("Batch A (Consistent)", BATCH_A)
    analyze_dispersion("Batch B (Dispersed) ", BATCH_B)
