import numpy as np

# Topic 0 Lab: Proving 5-Layer Linear Collapse Fails XOR While a 2-Layer ReLU Deep Net Solves XOR 100%! (Pure NumPy)
rng = np.random.default_rng(71)
# Noisy XOR quadrants (N=120):
X = rng.uniform(-1.5, 1.5, size=(120, 2))
# Remove thin axes gap +-0.15 for clean quadrant margin:
mask = (np.abs(X[:, 0]) > 0.15) & (np.abs(X[:, 1]) > 0.15)
X = X[mask]
y = ((X[:, 0] * X[:, 1]) > 0).astype(float)[:, None]  # 1 when signs match, 0 when opposite!

sigmoid = lambda z: 1.0 / (1.0 + np.exp(-np.clip(z, -25.0, 25.0)))

# 1. Naive 3-Layer LINEAR Stack (NO Activation between layers -> collapses to 1 hyperplane!):
W1_l = rng.normal(0, 0.5, (2, 8)); W2_l = rng.normal(0, 0.5, (8, 8)); W3_l = rng.normal(0, 0.5, (8, 1))
for _ in range(400):
    h1 = X @ W1_l
    h2 = h1 @ W2_l
    p = sigmoid(h2 @ W3_l)
    err = (p - y) / len(X)
    W3_l -= 0.5 * (h2.T @ err)
    W2_l -= 0.5 * (h1.T @ (err @ W3_l.T))
    W1_l -= 0.5 * (X.T @ ((err @ W3_l.T) @ W2_l.T))
acc_linear_deep = float(np.mean((sigmoid((X @ W1_l @ W2_l) @ W3_l) >= 0.5) == y))

# 2. Proper 2-Layer ReLU Neural Network (Linear -> ReLU -> Linear -> Sigmoid):
W1 = rng.normal(0, 0.8, (2, 12)); b1 = np.zeros((1, 12))
W2 = rng.normal(0, 0.8, (12, 1)); b2 = np.zeros((1, 1))
for _ in range(1500):
    z1 = X @ W1 + b1
    a1 = np.maximum(0.0, z1)            # Non-linear ReLU hinges space!
    p = sigmoid(a1 @ W2 + b2)
    dz2 = (p - y) / len(X)
    dW2 = a1.T @ dz2; db2 = np.sum(dz2, axis=0, keepdims=True)
    da1 = dz2 @ W2.T
    dz1 = da1 * (z1 > 0.0)              # ReLU chain-rule mask!
    dW1 = X.T @ dz1; db1 = np.sum(dz1, axis=0, keepdims=True)
    W2 -= 0.6 * dW2; b2 -= 0.6 * db2
    W1 -= 0.6 * dW1; b1 -= 0.6 * db1

acc_relu_nn = float(np.mean((sigmoid(np.maximum(0.0, X @ W1 + b1) @ W2 + b2) >= 0.5) == y))

assert acc_linear_deep < 0.65          # Pure stacked linear matrices stay stuck near 50%!
assert acc_relu_nn >= 0.96             # ReLU hidden layer bends space cleanly to solve XOR!

print(f"3-Layer Linear Stack (No Activation!) XOR Acc = {acc_linear_deep:.2%} (Collapsed Linear!)")
print(f"2-Layer ReLU Neural Net XOR Acc             = {acc_relu_nn:.2%} (Hierarchical Bending!) | PASS")
