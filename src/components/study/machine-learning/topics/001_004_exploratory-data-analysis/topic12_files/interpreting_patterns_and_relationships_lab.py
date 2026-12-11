"""
TOPIC 12: INTERPRETING PATTERNS & SIMPSON'S PARADOX LAB — PURE PYTHON
Author: Sukanta Hui | Coder & AccoTax | Barrackpore, WB
"""
import math

# Two subgroups where EACH has a clear POSITIVE correlation (+X -> +Y),
# yet Group B starts much lower on Y despite higher X -> pooled correlation turns NEGATIVE!
GROUP_A = [(1, 80), (2, 85), (3, 90), (4, 95)]   # Beginner morning track
GROUP_B = [(6, 40), (7, 45), (8, 50), (9, 55)]   # Advanced Olympic difficulty track

def corr(pts):
    xs = [p[0] for p in pts]
    ys = [p[1] for p in pts]
    mx, my = sum(xs)/len(xs), sum(ys)/len(ys)
    num = sum((x-mx)*(y-my) for x, y in pts)
    den = math.sqrt(sum((x-mx)**2 for x in xs) * sum((y-my)**2 for y in ys))
    return num / den if den else 0.0

if __name__ == "__main__":
    print(f"Within Group A r : {corr(GROUP_A):+.3f}  (Positive!)")
    print(f"Within Group B r : {corr(GROUP_B):+.3f}  (Positive!)")
    print(f"Pooled Combined r: {corr(GROUP_A + GROUP_B):+.3f}  <-- SIMPSON'S PARADOX REVERSAL!")
