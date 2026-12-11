"""
TOPIC 17: PRACTICE PROBLEMS & VERIFICATION BENCH — PURE PYTHON LAB
Author: Sukanta Hui | Coder & AccoTax | Barrackpore, WB
"""
import math

def verify_practice_problems():
    # Problem 1: Sample Variance of [2, 4, 6, 8, 10]
    p1 = [2, 4, 6, 8, 10]
    mu1 = sum(p1) / len(p1)
    s2 = sum((x - mu1) ** 2 for x in p1) / (len(p1) - 1)
    assert math.isclose(s2, 10.0)
    print(f"Problem 1 Verified: Sample Variance s^2 = {s2:.1f}")

    # Problem 2: Linear Scaling Y = 2*X + 1000
    p2 = [2 * x + 1000 for x in p1]
    s2_scaled = sum((x - (2 * mu1 + 1000)) ** 2 for x in p2) / (len(p2) - 1)
    assert math.isclose(math.sqrt(s2_scaled), 2 * math.sqrt(s2))
    print(f"Problem 2 Verified: Scaled Std Dev = {math.sqrt(s2_scaled):.4f} == 2 * OldStd")

    # Problem 3: Tukey Upper Fence when Q1=40, Q3=68
    q1, q3 = 40, 68
    iqr = q3 - q1
    upper_fence = q3 + 1.5 * iqr
    assert upper_fence == 110.0
    print(f"Problem 3 Verified: IQR={iqr}, Upper Fence={upper_fence}")

    # Problem 4: Exact Pearson r on (x, -3*x + 50)
    xs = [1, 2, 3, 4, 5]
    ys = [-3 * x + 50 for x in xs]
    mx, my = sum(xs)/5, sum(ys)/5
    r = sum((x-mx)*(y-my) for x,y in zip(xs,ys)) / math.sqrt(sum((x-mx)**2 for x in xs)*sum((y-my)**2 for y in ys))
    assert math.isclose(r, -1.0)
    print(f"Problem 4 Verified: Exact Negative Linear r = {r:+.2f}")

if __name__ == "__main__":
    verify_practice_problems()
