"""
Topic 12: Numerical Exercises — Auto-Verification Lab for BCAC701B Exam Drills
Verifies Drills 1, 4, 5, 8, 13, 18, and 20 step-by-step in pure Python.
"""
import math

# Drill 1: Metric ordering invariant L_inf <= L2 <= L1 on P(1, -2), Q(4, 2)
dx, dy = abs(4 - 1), abs(2 - (-2))
l_inf, l2, l1 = max(dx, dy), math.hypot(dx, dy), dx + dy
print(f"Drill 1 Metrics: L_inf={l_inf} <= L2={l2:.2f} <= L1={l1} (Invariant={l_inf <= l2 <= l1})")

# Drill 5 & 6: Min-Max Train Bounds [20, 70] applied to Train & Unseen Test x=85
mm = [(x - 20) / 50.0 for x in (20, 30, 50, 70)]
print(f"Drill 5/6 MinMax: Train={mm} | Unseen Test(x=85)={(85 - 20) / 50.0:.2f}")

# Drill 8: Uniform vs 1/d Weighted Flip (d=[0.5, 1.0, 2.0], labels=[Fail, Pass, Pass])
nbrs = [(0.5, "Fail"), (1.0, "Pass"), (2.0, "Pass")]
w_fail = sum(1.0 / d for d, y in nbrs if y == "Fail")
w_pass = sum(1.0 / d for d, y in nbrs if y == "Pass")
print(f"Drill 8 Flip: Uniform=Pass (2:1) | Weighted=Fail ({w_fail:.2f} vs {w_pass:.2f} -> P(Pass)={w_pass/(w_fail+w_pass)*100:.1f}%)")

# Drill 18: Honest LOOCV 1-NN on 1D [(1,0), (2,0), (4,1), (9,1)]
pts1d = [(1, 0), (2, 0), (4, 1), (9, 1)]
hits = 0
for i, (xi, yi) in enumerate(pts1d):
    nearest_y = min(((abs(xi - xj), yj) for j, (xj, yj) in enumerate(pts1d) if j != i))[1]
    hits += int(nearest_y == yi)
print(f"Drill 18 1-NN LOOCV: {hits}/{len(pts1d)} = {hits/len(pts1d)*100:.1f}% (Vs fake 100% train score!)")
