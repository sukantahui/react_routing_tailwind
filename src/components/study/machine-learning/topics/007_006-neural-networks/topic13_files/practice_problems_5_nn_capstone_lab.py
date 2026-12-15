import numpy as np

# Topic 13 Lab: Complete 5-Problem Neural Network Foundations Verification Suite!
rng = np.random.default_rng(773)

# P1: Architecture Count [32, 64, 16, 5] -> Depth=3, Params=3237
widths = [32, 64, 16, 5]
depth = len(widths) - 1
total_params = sum(widths[i] * widths[i + 1] + widths[i + 1] for i in range(depth))
assert depth == 3 and total_params == 3237

# P2: PyTorch-style Transpose Alignment (X (16, 10) @ W_col(20, 10).T + b(20,) -> (16, 20))
X_p2 = rng.normal(0, 1.0, (16, 10))
W_p2 = rng.normal(0, 0.1, (20, 10))
b_p2 = np.zeros(20)
Z_p2 = X_p2 @ W_p2.T + b_p2
assert Z_p2.shape == (16, 20)

# P3: Exact 3-Class Softmax Ratios on [2.0, 1.0, 0.0] + Hint Check [20.0, 10.0, 0.0]
def softmax_1d(z):
    zs = z - np.max(z)
    ex = np.exp(zs)
    return ex / np.sum(ex)

p_p3 = softmax_1d(np.array([2.0, 1.0, 0.0]))
assert np.allclose(p_p3, [0.66524096, 0.24472847, 0.09003057], atol=1e-6)
assert np.isclose(np.sum(p_p3), 1.0, atol=1e-12)
p_hot = softmax_1d(np.array([20.0, 10.0, 0.0]))
assert np.argmax(p_hot) == 0 and p_hot[0] > 0.9999  # Same class, sharp confidence!

# P4 & P5: Train Pure-NumPy 2-4-1 Tanh -> Sigmoid Net on XOR to 100% Accuracy & BCE < 0.05!
X_xor = np.array([[0., 0.], [0., 1.], [1., 0.], [1., 1.]])
y_xor = np.array([0., 1., 1., 0.])

W1 = rng.normal(0, 1.2, (2, 4))
b1 = np.zeros(4)
W2 = rng.normal(0, 0.8, (4, 1))
b2 = 0.0
sig = lambda z: 1.0 / (1.0 + np.exp(-np.clip(z, -30, 30)))

for _ in range(900):
    Z1 = X_xor @ W1 + b1
    H  = np.tanh(Z1)
    Z2 = (H @ W2 + b2).ravel()
    P  = sig(Z2)
    dZ2 = (P - y_xor)[:, None] / 4.0
    dW2 = H.T @ dZ2
    db2 = float(np.sum(dZ2))
    dZ1 = (dZ2 @ W2.T) * (1.0 - H ** 2)
    dW1 = X_xor.T @ dZ1
    db1 = dZ1.sum(axis=0)
    W2 -= 0.8 * dW2; b2 -= 0.8 * db2
    W1 -= 0.8 * dW1; b1 -= 0.8 * db1

P_final = sig((np.tanh(X_xor @ W1 + b1) @ W2 + b2).ravel())
bce_xor = float(-np.mean(y_xor * np.log(P_final + 1e-15) + (1.0 - y_xor) * np.log(1.0 - P_final + 1e-15)))
acc_xor = float(np.mean((P_final >= 0.5) == y_xor))
assert acc_xor == 1.0 and bce_xor < 0.05

print(f"P1=3237 | P2={Z_p2.shape} | P3={np.round(p_p3, 4)} (Hot={p_hot[0]:.5f}) | P5 XOR Acc={acc_xor*100:.0f}% (BCE={bce_xor:.4f}) | PASS")
