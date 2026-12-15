import numpy as np

# Topic 12 Lab: Worked Example 2 - Exact 2-2-1 Simple Neural Network Forward Prediction Trace!
W1_row = np.array([[1.0, 0.5],
                   [-0.5, 1.0]])  # Column 0 = Hidden Unit 1 [1.0, -0.5]; Column 1 = Hidden Unit 2 [0.5, 1.0]
b1 = np.array([0.5, -3.0])
W2_row = np.array([[2.0], [-1.0]])
b2 = 0.0

relu = lambda z: np.maximum(0.0, z)
sig  = lambda z: 1.0 / (1.0 + np.exp(-z))

# 1. Sample 1: x = [1.0, 2.0] -> Exact Hand Trace Verification
x1 = np.array([1.0, 2.0])
z1 = x1 @ W1_row + b1
a1 = relu(z1)
z2 = float((a1 @ W2_row + b2).item())
y_hat1 = float(sig(z2))

assert np.allclose(z1, [0.50, -0.50], atol=1e-12)
assert np.allclose(a1, [0.50,  0.00], atol=1e-12)
assert np.isclose(z2, 1.00, atol=1e-12)
assert np.isclose(y_hat1, 0.731059, atol=1e-5)

# 2. Prove Dropping ReLU Corrupts Output (Linear Collapse Bug: 0.7311 -> 0.8176!)
y_hat_norelu = float(sig(float((z1 @ W2_row + b2).item())))
assert np.isclose(y_hat_norelu, 0.817574, atol=1e-5)

# 3. Sample 2 Hint Check: x_flip = [0.0, 4.0] -> Unit 1 OFF (z1=-1.5 -> 0), Unit 2 ON (z2=+1.0 -> 1.0) -> Class 0!
X_batch = np.array([[1.0, 2.0], [0.0, 4.0]])
Z1_b = X_batch @ W1_row + b1
A1_b = relu(Z1_b)
Z2_b = (A1_b @ W2_row + b2).ravel()
Y_b  = sig(Z2_b)

assert np.allclose(A1_b[1], [0.0, 1.0], atol=1e-12)
assert np.isclose(Z2_b[1], -1.0, atol=1e-12)
assert np.isclose(Y_b[1], 0.268941, atol=1e-5)  # Flips cleanly to Class 0!

print(f"x=[1,2]: z1={z1} -> a1={a1} -> z2={z2:.2f} -> y_hat={y_hat1:.4f} (vs NoReLU={y_hat_norelu:.4f}) | x=[0,4]: y_hat={Y_b[1]:.4f} (Class 0!) | PASS")
