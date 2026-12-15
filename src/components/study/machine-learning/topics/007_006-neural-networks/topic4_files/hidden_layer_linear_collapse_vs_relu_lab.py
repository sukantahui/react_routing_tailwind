import numpy as np

# Topic 4 Lab: Proving Concentric Ring Classification (0-Hidden ~50%, Deep Linear Collapse ~50% vs 1-Hidden ReLU >96%!)
rng = np.random.default_rng(764)
N = 300
angles = rng.uniform(0, 2 * np.pi, N)
r0 = rng.uniform(0.0, 0.55, N // 2)
r1 = rng.uniform(0.95, 1.45, N // 2)
X_pos = np.column_stack([r1 * np.cos(angles[:N // 2]), r1 * np.sin(angles[:N // 2])])
X_neg = np.column_stack([r0 * np.cos(angles[N // 2:]), r0 * np.sin(angles[N // 2:])])
X = np.vstack([X_neg, X_pos])
y = np.hstack([np.zeros(N // 2), np.ones(N // 2)])

sig = lambda z: 1.0 / (1.0 + np.exp(-np.clip(z, -30, 30)))
relu = lambda z: np.maximum(0.0, z)

# 1. 0-Hidden Logistic Regression: Linear Plane can't separate inner disk from outer ring (~50-65% ceiling!)
w_lin, b_lin = np.zeros(2), 0.0
for _ in range(300):
    p = sig(X @ w_lin + b_lin)
    w_lin -= 0.5 * (X.T @ (p - y)) / N
    b_lin -= 0.5 * float(np.mean(p - y))
acc_linear = float(np.mean((sig(X @ w_lin + b_lin) >= 0.5) == y))
assert acc_linear < 0.72

# 2. 3-Layer Deep LINEAR Collapse (No nonlinear hidden activations -> mathematically equals 1 matrix!)
W1_c = rng.normal(0, 0.5, (2, 10))
W2_c = rng.normal(0, 0.5, (10, 10))
W3_c = rng.normal(0, 0.5, (10, 1))
W_eff = W1_c @ W2_c @ W3_c
assert np.allclose(((X @ W1_c) @ W2_c) @ W3_c, X @ W_eff, atol=1e-12)  # Proven linear collapse!

# 3. 1-Hidden Layer ReLU (Width = 10): Folds space into convex octagon -> separates rings cleanly!
W1 = rng.normal(0, np.sqrt(2.0 / 2.0), (2, 10))
b1 = np.zeros(10)
W2 = rng.normal(0, np.sqrt(1.0 / 10.0), (10, 1))
b2 = 0.0
for _ in range(800):
    Z1 = X @ W1 + b1
    H  = relu(Z1)
    Z2 = (H @ W2 + b2).ravel()
    P  = sig(Z2)
    dZ2 = (P - y)[:, None] / N
    dW2 = H.T @ dZ2
    db2 = float(np.sum(dZ2))
    dH  = dZ2 @ W2.T
    dZ1 = dH * (Z1 > 0)
    dW1 = X.T @ dZ1
    db1 = dZ1.sum(axis=0)
    W2 -= 0.8 * dW2; b2 -= 0.8 * db2
    W1 -= 0.8 * dW1; b1 -= 0.8 * db1

acc_hidden_relu = float(np.mean((sig((relu(X @ W1 + b1) @ W2 + b2).ravel()) >= 0.5) == y))
assert acc_hidden_relu >= 0.96

print(f"Concentric Rings Acc: Linear={acc_linear*100:.1f}% | 3-Layer Linear Diff=0 (Collapsed!) | 1-Hidden ReLU(10)={acc_hidden_relu*100:.1f}% | PASS")
