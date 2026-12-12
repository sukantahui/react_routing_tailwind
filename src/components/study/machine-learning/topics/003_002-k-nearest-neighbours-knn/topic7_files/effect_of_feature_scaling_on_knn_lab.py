"""
Topic 7: Feature Scaling Trap Lab — Unscaled Rupees vs Z-Score Standardized KNN
Proves numerically how raw Rupee spread hides a 33-year Age mismatch until scaled!
"""
import math

data = [
    ("Twin A (Same Age, Modest Pay)", 25, 30000, "Starter"),
    ("B (Different Age, Exact ₹40k)", 58, 40000, "Senior"),
    ("Twin C (Same Age, Slight Raise)", 26, 45000, "Starter"),
]
query = ("Query Applicant", 25, 40000)

print("--- UNSCALED EUCLIDEAN DISTANCE (BROKEN!) ---")
for name, age, inc, cls in data:
    d = math.hypot(age - query[1], inc - query[2])
    print(f"  {name:<32} -> d_raw = {d:>9.2f} ({cls})")

# Compute StandardScaler on all reference points
ages = [r[1] for r in data]
incs = [r[2] for r in data]
m_a, m_i = sum(ages) / len(ages), sum(incs) / len(incs)
s_a = math.sqrt(sum((x - m_a) ** 2 for x in ages) / len(ages))
s_i = math.sqrt(sum((x - m_i) ** 2 for x in incs) / len(incs))

print("\n--- STANDARDIZED (Z-SCORE) EUCLIDEAN DISTANCE (FAIR!) ---")
q_sa, q_si = (query[1] - m_a) / s_a, (query[2] - m_i) / s_i
for name, age, inc, cls in data:
    sa, si = (age - m_a) / s_a, (inc - m_i) / s_i
    d = math.hypot(sa - q_sa, si - q_si)
    print(f"  {name:<32} -> d_scaled = {d:>6.3f} ({cls})")
