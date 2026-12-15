import numpy as np

# Pure NumPy Lab: Topic 6 - Bias Updates, Finite-Diff Verify, No-Decay & BatchNorm Cancel
rng = np.random.default_rng(606)
B, D, H, O = 16, 4, 8, 1
X = rng.normal(0, 1, (B, D))
# Shifted targets centered around +50.0 (shows why bias MUST NOT suffer heavy L2 decay!)
y_true = 50.0 + 0.5 * X[:, :1]

W1 = rng.normal(0, 0.3, (D, H)); b1 = np.zeros((1, H))
W2 = rng.normal(0, 0.3, (H, O)); b2 = np.zeros((1, O))

def forward_mse(W1_, b1_, W2_, b2_):
    Z1 = X @ W1_ + b1_; A1 = np.tanh(Z1)
    y_hat = A1 @ W2_ + b2_
    L = float(0.5 * np.mean((y_hat - y_true) ** 2))
    return L, (A1, y_hat)

# 1. Analytical Bias & Weight Gradients + Finite-Difference Check
L0, (A1, y_hat) = forward_mse(W1, b1, W2, b2)
dY = (y_hat - y_true) / B
dW2 = A1.T @ dY; db2 = np.sum(dY, axis=0, keepdims=True)
dZ1 = (dY @ W2.T) * (1.0 - A1 ** 2)
dW1 = X.T @ dZ1; db1 = np.sum(dZ1, axis=0, keepdims=True)

eps = 1e-5
for j in range(H):
    old = b1[0, j]
    b1[0, j] = old + eps; Lp, _ = forward_mse(W1, b1, W2, b2)
    b1[0, j] = old - eps; Lm, _ = forward_mse(W1, b1, W2, b2)
    b1[0, j] = old
    g_num = (Lp - Lm) / (2 * eps)
    assert abs(g_num - db1[0, j]) < 1e-7

# 2. Prove Pre-BatchNorm Bias Cancellation: (Z + b) centered is identical to Z centered!
Z_pre = X @ W1
b_any = rng.normal(0, 5.0, (1, H))
def bn_norm(Z):
    return (Z - Z.mean(axis=0, keepdims=True)) / np.sqrt(Z.var(axis=0, keepdims=True) + 1e-8)

assert np.allclose(bn_norm(Z_pre + b_any), bn_norm(Z_pre), atol=1e-12), "BN must cancel additive bias!"

# 3. Demonstrate Bias Adaptation vs L2 Decay Penalty on Shifted Offset Target (+50.0)
def train_bias(decay_bias: bool):
    r_loc = np.random.default_rng(606)
    w1, bb1 = r_loc.normal(0, 0.2, (D, H)), np.zeros((1, H))
    w2, bb2 = r_loc.normal(0, 0.2, (H, O)), np.zeros((1, O))
    eta, lam = 0.08, 0.5
    for _ in range(200):
        Z1 = X @ w1 + bb1; A1 = np.tanh(Z1); yh = A1 @ w2 + bb2
        dy = (yh - y_true) / B
        dw2 = A1.T @ dy; dbb2 = np.sum(dy, axis=0, keepdims=True)
        dz1 = (dy @ w2.T) * (1.0 - A1 ** 2)
        dw1 = X.T @ dz1; dbb1 = np.sum(dz1, axis=0, keepdims=True)
        w2 -= eta * (dw2 + lam * w2); w1 -= eta * (dw1 + lam * w1)
        bb2 -= eta * (dbb2 + (lam * bb2 if decay_bias else 0.0))
        bb1 -= eta * (dbb1 + (lam * bb1 if decay_bias else 0.0))
    return float(0.5 * np.mean((np.tanh(X @ w1 + bb1) @ w2 + bb2 - y_true) ** 2))

loss_nodecay = train_bias(False)
loss_decayed = train_bias(True)
assert loss_nodecay < loss_decayed * 0.2, f"Skipping bias decay must fit shifted targets much better ({loss_nodecay} vs {loss_decayed})"
print(f"Bias Check <1e-7 PASS | BN Cancellation EXACT | Loss(no_decay)={loss_nodecay:.4f} << Loss(decayed_bias)={loss_decayed:.4f}")
