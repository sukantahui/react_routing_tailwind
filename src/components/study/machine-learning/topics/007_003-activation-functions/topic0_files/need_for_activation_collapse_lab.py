import numpy as np

# Topic 0 Lab: Proving 3-Layer Pure Linear Collapse == 1-Layer OLS + ReLU Unlocking 100% XOR!
rng = np.random.default_rng(730)

# 1. Algebraic Associative Collapse Check: Random 3-Layer Linear Chain vs Equivalent Single Matrix
W1, W2, W3 = rng.normal(size=(4, 6)), rng.normal(size=(6, 5)), rng.normal(size=(5, 2))
X_test = rng.normal(size=(20, 4))
y_3layer_lin = ((X_test @ W1) @ W2) @ W3
W_eq = W1 @ W2 @ W3
y_1layer_eq = X_test @ W_eq
assert np.allclose(y_3layer_lin, y_1layer_eq, atol=1e-12)

# 2. XOR Training Benchmark: 3-Layer Linear Stack vs 2-Layer ReLU Activated Net!
X_xor = np.vstack([
    rng.normal([-1, -1], 0.22, (50, 2)), rng.normal([+1, +1], 0.22, (50, 2)),
    rng.normal([-1, +1], 0.22, (50, 2)), rng.normal([+1, -1], 0.22, (50, 2))
])
y_xor = np.hstack([np.zeros(100), np.ones(100)])[:, None]
sigmoid = lambda z: 1.0 / (1.0 + np.exp(-np.clip(z, -25.0, 25.0)))

# Linear Stack (Identity activation!)
Wl1 = rng.normal(0, 0.4, (2, 12)); bl1 = np.zeros((1, 12))
Wl2 = rng.normal(0, 0.4, (12, 1)); bl2 = np.zeros((1, 1))
for _ in range(1200):
    h = X_xor @ Wl1 + bl1
    p = sigmoid(h @ Wl2 + bl2)
    dz = (p - y_xor) / len(X_xor)
    Wl2 -= 0.3 * (h.T @ dz); bl2 -= 0.3 * np.sum(dz, 0, keepdims=True)
    dh = dz @ Wl2.T
    Wl1 -= 0.3 * (X_xor.T @ dh); bl1 -= 0.3 * np.sum(dh, 0, keepdims=True)
acc_lin = float(np.mean((sigmoid((X_xor @ Wl1 + bl1) @ Wl2 + bl2) > 0.5) == y_xor))

# Non-Linear ReLU Hidden Net
Wr1 = rng.normal(0, 0.8, (2, 12)); br1 = rng.normal(0, 0.2, (1, 12))
Wr2 = rng.normal(0, 0.5, (12, 1)); br2 = np.zeros((1, 1))
for _ in range(1500):
    z1 = X_xor @ Wr1 + br1; h = np.maximum(0.0, z1)
    p = sigmoid(h @ Wr2 + br2)
    dz = (p - y_xor) / len(X_xor)
    Wr2 -= 0.6 * (h.T @ dz); br2 -= 0.6 * np.sum(dz, 0, keepdims=True)
    dz1 = (dz @ Wr2.T) * (z1 > 0.0)
    Wr1 -= 0.6 * (X_xor.T @ dz1); br1 -= 0.6 * np.sum(dz1, 0, keepdims=True)
acc_relu = float(np.mean((sigmoid(np.maximum(0.0, X_xor @ Wr1 + br1) @ Wr2 + br2) > 0.5) == y_xor))

assert acc_lin < 0.60 and acc_relu > 0.98

print(f"3-Layer Linear Associative Equivalence Max Diff = {np.max(np.abs(y_3layer_lin - y_1layer_eq)):.2e} (IDENTICAL!)")
print(f"XOR Acc: Pure Linear Stack={acc_lin:.2%} vs ReLU Non-Linear={acc_relu:.2%} | PASS")
