"""
Worked Example 2: Student Classification (Safe vs At-Risk) With Z-Score Standardization
Pure Python calculation matching Barrackpore cohort statistics & 1/d breakdown.
"""
import math

cohort = [
    ("Swadeep",   2.0, 55.0, "At-Risk"),
    ("Debangshu", 3.5, 65.0, "At-Risk"),
    ("Tuhina",    5.5, 80.0, "Safe"),
    ("Abhronila", 6.5, 85.0, "Safe"),
    ("Mahima",    7.5, 92.0, "Safe"),
]
query = (4.8, 74.0)

n = len(cohort)
m_h = sum(r[1] for r in cohort) / n
m_a = sum(r[2] for r in cohort) / n
s_h = math.sqrt(sum((r[1] - m_h) ** 2 for r in cohort) / n)
s_a = math.sqrt(sum((r[2] - m_a) ** 2 for r in cohort) / n)

zq = ((query[0] - m_h) / s_h, (query[1] - m_a) / s_a)
print(f"Stats: mu=({m_h:.1f}h, {m_a:.1f}%) | sigma=({s_h:.2f}h, {s_a:.2f}%)")
print(f"Query {query} -> Z-score=({zq[0]:+.3f}, {zq[1]:+.3f})\n")

ranked = []
for name, hrs, att, lbl in cohort:
    zh, za = (hrs - m_h) / s_h, (att - m_a) / s_a
    d = math.hypot(zh - zq[0], za - zq[1])
    ranked.append((d, name, lbl))
ranked.sort()

for rank, (d, name, lbl) in enumerate(ranked, start=1):
    mark = "<-- TOP 3" if rank <= 3 else ""
    print(f"  #{rank} {name:<10} ({lbl:<7}) | d_z={d:.3f} {mark}")

top3 = ranked[:3]
safe_votes = sum(1 for _, _, lbl in top3 if lbl == "Safe")
print(f"\nK=3 Uniform Vote: {safe_votes}/3 Safe ({safe_votes/3*100:.1f}%) => Predicted: {'Safe' if safe_votes >= 2 else 'At-Risk'}")
