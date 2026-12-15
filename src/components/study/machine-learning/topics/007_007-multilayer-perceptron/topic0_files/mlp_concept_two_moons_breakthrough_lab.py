import numpy as np

# Topic 0 Lab: Single Perceptron Linear Ceiling (~84%) vs Multilayer Perceptron (2-16-1 ReLU -> >=98%) on Two-Moons!
rng = np.random.default_rng(770)
N_half = 150
t = np.linspace(0, np.pi, N_half)
moon0 = np.column_stack([np.cos(t), np.sin(t)]) + rng.normal(0, 0.08, (N_half, 2))
moon1 = np.column_stack([1.0 - np.cos(t), 1.0 - np.sin(t) - 0.5]) + rng.normal(0, 0.08, (N_half, 2))
X = np.vstack([moon0, moon1])
X = (X - X.mean(0)) / X.std(0)
y = np.hstack([np.zeros(N_half), np.ones(N_half)])
N = len(X)

sig  = lambda z: 1.0 / (1.0 + np.exp(-np.clip(z, -30, 30)))
relu = lambda z: np.maximum(0.0, z)

# 1. Single-Layer Linear Baseline: strictly 1 flat hyperplane -> stalls below 90%!
w0, b0 = np.zeros(2), 0.0
for _ in range(400):
    p = sig(X @ w0 + b0)
    w0 -= 0.5 * (X.T @ (p - y)) / N
    b0 -= 0.5 * float(np.mean(p - y))
acc_linear = float(np.mean((sig(X @ w0 + b0) >= 0.5) == y))
assert acc_linear < 0.91

# 2. MLP (2 -> 16 ReLU -> 1 Sigmoid) Trained with Backprop + Momentum!
W1 = rng.normal(0, np.sqrt(2.0 / 2.0), (2, 16)); b1 = np.zeros(16)
W2 = rng.normal(0, np.sqrt(1.0 / 16.0), (16, 1)); b2 = 0.0
vW1, vb1, vW2, vb2 = np.zeros_like(W1), np.zeros_like(b1), np.zeros_like(W2), 0.0

for _ in range(900):
    Z1 = X @ W1 + b1
    H  = relu(Z1)
    P  = sig((H @ W2 + b2).ravel())
    dZ2 = (P - y)[:, None] / N
    dW2 = H.T @ dZ2
    db2 = float(np.sum(dZ2))
    dZ1 = (dZ2 @ W2.T) * (Z1 > 0)
    dW1 = X.T @ dZ1
    db1 = dZ1.sum(axis=0)
    vW2 = 0.85 * vW2 + dW2; vb2 = 0.85 * vb2 + db2
    vW1 = 0.85 * vW1 + dW1; vb1 = 0.85 * vb1 + db1
    W2 -= 0.8 * vW2; b2 -= 0.8 * vb2
    W1 -= 0.8 * vW1; b1 -= 0.8 * vb1

acc_mlp = float(np.mean((sig((relu(X @ W1 + b1) @ W2 + b2).ravel()) >= 0.5) == y))
assert acc_mlp >= 0.98

print(f"Two-Moons Acc: 0-Hidden Linear={acc_linear*100:.1f}% vs 2-16-1 ReLU MLP={acc_mlp*100:.1f}% | PASS")
