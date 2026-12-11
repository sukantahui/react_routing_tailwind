"""
TOPIC 13: DETECTING UNUSUAL OBSERVATIONS (Z-SCORE MASKING vs MAD) — PYTHON
Author: Sukanta Hui | Coder & AccoTax | Barrackpore, WB
"""
import math

# Dirty sensor readings with one 5000 spike on small N=7 -> plain Z-score stays < sqrt(N-1)=2.45!
READINGS = [24, 25, 26, 25, 27, 26, 5000]

def median(vals):
    s = sorted(vals)
    m = len(s) // 2
    return s[m] if len(s) % 2 else (s[m - 1] + s[m]) / 2.0

def detect_anomalies(vals):
    n = len(vals)
    mu = sum(vals) / n
    std = math.sqrt(sum((x - mu) ** 2 for x in vals) / (n - 1))
    med = median(vals)
    mad = median([abs(x - med) for x in vals]) or 1e-6

    print("Val  | Plain Z-Score (|z|>3?) | Modified Z-Score MAD (|M|>3.5?)")
    print("-" * 65)
    for x in vals:
        z = (x - mu) / std
        mod_z = 0.6745 * (x - med) / mad
        print(f"{x:4d} | z={z:+6.2f} ({'FLAG' if abs(z)>3 else 'missed!'}) | M={mod_z:+8.2f} ({'ANOMALY!' if abs(mod_z)>3.5 else 'normal'})")

if __name__ == "__main__":
    detect_anomalies(READINGS)
