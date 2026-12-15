import numpy as np

# Topic 10 Lab: Convex Hull Intersection Test on XOR, VC-Dim 3-Point Shattering & 1D Sandwich Check!
# 1. Prove ALL 2^3 = 8 arbitrary binary labelings of 3 non-collinear 2D points are linearly separable!
X3 = np.array([[0.0, 0.0], [1.0, 0.0], [0.0, 1.0]])
def solve_small(X_in, y_in):
    w = np.zeros(X_in.shape[1]); b = 0.0
    for _ in range(100):
        errs = 0
        for xi, yi in zip(X_in, y_in):
            e = int(yi) - (1 if (np.dot(w, xi) + b) >= 0 else 0)
            if e != 0: w += 0.5 * e * xi; b += 0.5 * e; errs += 1
        if errs == 0: return True
    return False

shatter_ok = sum(solve_small(X3, [(m >> i) & 1 for i in range(3)]) for m in range(8))
assert shatter_ok == 8  # All 8/8 binary labelings shatter cleanly!

# 2. Convex Hull Intersection Counterexample for 4-Point XOR:
# Average of XOR=0 points [(0,0), (1,1)] EQUALS average of XOR=1 points [(0,1), (1,0)]!
hull_mid_neg = 0.5 * np.array([0.0, 0.0]) + 0.5 * np.array([1.0, 1.0])
hull_mid_pos = 0.5 * np.array([0.0, 1.0]) + 0.5 * np.array([1.0, 0.0])
assert np.allclose(hull_mid_neg, hull_mid_pos) and np.allclose(hull_mid_neg, [0.5, 0.5])

# 3. Verify 1D Sandwich A-B-A fails 1D Perceptron yet passes when lifted to [x, x^2]!
X1d = np.array([[-2.0], [0.0], [2.0]])
y_sand = np.array([0, 1, 0])
X1d_lift = np.column_stack([X1d, X1d ** 2])  # [-2,4], [0,0], [2,4] -> linear z = -x^2 + 2 separates 0 vs 4!
assert (not solve_small(X1d, y_sand)) and solve_small(X1d_lift, y_sand)

print(f"VC-Dim Test: All {shatter_ok}/8 labelings of 3 non-collinear 2D points linearly separable!")
print(f"XOR Convex Hull Overlap Proof: Mid_0 = {hull_mid_neg.tolist()} == Mid_1 = {hull_mid_pos.tolist()}!")
print(f"1D Sandwich A-B-A: 1D Linear={solve_small(X1d, y_sand)} vs 2D Lift [x, x^2]={solve_small(X1d_lift, y_sand)} | PASS")
