import numpy as np

# Topic 9 Lab: Boundary Intercepts, Vertical Edge Guard & Seed Sensitivity vs Max-Margin Corridor!
w = np.array([2.0, 3.0]); b = -6.0  # 2*x1 + 3*x2 - 6 = 0

# Compute intercepts cleanly
x1_int = -b / w[0]   # (3.0, 0.0)
x2_int = -b / w[1]   # (0.0, 2.0)
p_mid = 0.5 * np.array([x1_int, 0.0]) + 0.5 * np.array([0.0, x2_int])  # (1.5, 1.0)
assert np.isclose(np.dot(w, p_mid) + b, 0.0)

# Test vertical boundary edge-case guard cleanly (w2 == 0):
w_vert = np.array([1.0, 0.0]); b_vert = -4.0
if abs(w_vert[1]) < 1e-9:
    x1_line = -b_vert / w_vert[0]  # x1 = 4.0!
assert np.isclose(x1_line, 4.0)

# Prove non-uniqueness under two distinct scan orders on identical separable dataset!
X = np.array([[0.0, 0.0], [0.5, 0.2], [2.0, 2.0], [2.2, 1.8]])
y = np.array([0, 0, 1, 1])

def fit_order(order):
    wt = np.zeros(2); bt = 0.0
    for _ in range(50):
        errs = 0
        for i in order:
            pr = 1 if (np.dot(wt, X[i]) + bt) >= 0 else 0
            e = y[i] - pr
            if e != 0: wt += 0.5 * e * X[i]; bt += 0.5 * e; errs += 1
        if errs == 0: break
    return wt, bt

w_a, b_a = fit_order([0, 1, 2, 3])
w_b, b_b = fit_order([3, 1, 2, 0])
# Both achieve 100% accuracy yet converge to genuinely distinct slopes!
assert np.all(((X @ w_a + b_a) >= 0) == y) and np.all(((X @ w_b + b_b) >= 0) == y)
slope_a, slope_b = -w_a[0] / w_a[1], -w_b[0] / w_b[1]
assert not np.isclose(slope_a, slope_b)

print(f"2x1 + 3x2 - 6 = 0 -> Intercepts ({x1_int:.1f}, 0) & (0, {x2_int:.1f}), Midpoint {p_mid.tolist()} on line!")
print(f"Non-Uniqueness Check: Order A Slope={slope_a:.2f} vs Order B Slope={slope_b:.2f} (Both 100% separable!) | PASS")
