import numpy as np

# Topic 4 Lab: Proving Origin Lock Failure (b=0) on Positive 1D Split + AND/OR Bias-Only Toggle
X_1d = np.array([[1.0], [2.0], [4.0], [5.0]])
y_1d = np.array([0, 0, 1, 1])

# Any zero-bias classifier w*x >= 0 outputs ALL 1s (if w>=0) or ALL 0s (if w<0) on strictly positive X!
best_no_bias_acc = 0.0
for w_try in np.linspace(-10, 10, 201):
    preds = (X_1d[:, 0] * w_try >= 0.0).astype(int)
    best_no_bias_acc = max(best_no_bias_acc, float(np.mean(preds == y_1d)))
assert best_no_bias_acc == 0.5  # Stuck at 50%!

# Enabling bias b = -3.0 with w = 1.0 shifts cutoff cleanly to x = 3.0 -> 100%!
preds_with_bias = ((X_1d[:, 0] * 1.0 - 3.0) >= 0.0).astype(int)
assert np.mean(preds_with_bias == y_1d) == 1.0

# Identical weights w=[1, 1] switch seamlessly from AND -> OR using ONLY bias b!
X_gate = np.array([[0, 0], [0, 1], [1, 0], [1, 1]], dtype=float)
w_fixed = np.array([1.0, 1.0])
pred_and = ((X_gate @ w_fixed - 1.5) >= 0).astype(int)
pred_or  = ((X_gate @ w_fixed - 0.5) >= 0).astype(int)
assert np.array_equal(pred_and, [0, 0, 0, 1]) and np.array_equal(pred_or, [0, 1, 1, 1])

print(f"1D Positive Split Acc -> Zero-Bias Max = {best_no_bias_acc*100:.0f}% vs With Bias (b=-3) = 100%!")
print(f"Fixed w=[1,1] -> b=-1.5 gives AND {pred_and.tolist()} | b=-0.5 gives OR {pred_or.tolist()} | PASS")
