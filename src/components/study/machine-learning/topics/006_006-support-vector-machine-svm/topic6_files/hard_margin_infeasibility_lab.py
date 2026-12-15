import numpy as np

# Topic 6 Lab: Hard-Margin 1-Outlier Collapse vs Clean Disjoint Hull Separation (Pure NumPy!)
def solve_hard_vs_large_C(X, y, C_val=50.0, steps=6000):
    n, d = X.shape
    w = np.zeros(d); b = 0.0
    for ep in range(1, steps + 1):
        lr = 0.002 / (1.0 + 0.001 * ep)
        # Batch hinge subgradient:
        margins = y * (X @ w + b)
        viol = margins < 1.0
        grad_w = w - C_val * np.sum((y[viol])[:, None] * X[viol], axis=0) / n
        grad_b = -C_val * np.sum(y[viol]) / n
        w -= lr * grad_w
        b -= lr * grad_b
    return w, b

# 1. Clean linearly separable dataset (Wide street = 4.0):
X_clean = np.array([[2.0, 0.0], [2.5, 1.0], [2.5, -1.0], [-2.0, 0.0], [-2.5, 1.0], [-2.5, -1.0]])
y_clean = np.array([1.0, 1.0, 1.0, -1.0, -1.0, -1.0])
w_cl, b_cl = solve_hard_vs_large_C(X_clean, y_clean, C_val=50.0)
width_clean = 2.0 / float(np.linalg.norm(w_cl))

# 2. Add ONE borderline noise dot at (+1.5, 0) labeled -1! (Still separable between 1.5 and 2.0!)
X_out = np.vstack([X_clean, [[1.5, 0.0]]])
y_out = np.hstack([y_clean, [-1.0]])
w_out, b_out = solve_hard_vs_large_C(X_out, y_out, C_val=500.0)
width_collapsed = 2.0 / float(np.linalg.norm(w_out))

# 3. Verify outlier collapsed street width from ~4.0 down cleanly below ~0.6!
assert width_clean > 3.5
assert width_collapsed < 0.7

# 4. Also demonstrate XOR intersection (convex hull overlap): 100% impossible cleanly (< 1.0 train acc!)
X_xor = np.array([[0.0, 0.0], [1.0, 1.0], [0.0, 1.0], [1.0, 0.0]])
y_xor = np.array([-1.0, -1.0, 1.0, 1.0])
w_x, b_x = solve_hard_vs_large_C(X_xor, y_xor, C_val=500.0)
acc_xor = float(np.mean(np.where(X_xor @ w_x + b_x >= 0, 1.0, -1.0) == y_xor))
assert acc_xor < 0.8

print(f"Clean Separable Street Width = {width_clean:.2f} -> 1-Outlier Near-Hard Street = {width_collapsed:.2f} (Collapsed!)")
print(f"XOR Non-Separable Linear Best Acc = {acc_xor:.2%} (Intersecting Hulls!) | PASS")
