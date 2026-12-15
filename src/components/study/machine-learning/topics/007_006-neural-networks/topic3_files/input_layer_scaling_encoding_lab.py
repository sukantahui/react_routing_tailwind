import numpy as np

# Topic 3 Lab: Input Layer 0-Param Count Verification + Unscaled Saturation vs Train-Only Z-Score Fix!
rng = np.random.default_rng(763)

# 1. Exact Parameter Architecture Check: 784 -> 128 -> 10 (Input holds 0 weights/biases!)
D_in, H, K_out = 784, 128, 10
params_input = 0
params_l1 = D_in * H + H        # 100,480
params_l2 = H * K_out + K_out   # 1,290
assert params_input == 0 and (params_l1 + params_l2) == 101770

# 2. Unscaled Huge Column Saturation vs Standardized Input Recovery on 2-Layer Tanh Net!
N_tr, N_te = 240, 80
x_sig = rng.normal(0, 1.0, (N_tr + N_te, 2))
X_raw = np.column_stack([x_sig[:, 0], 1500.0 + 400.0 * x_sig[:, 1]])
y_all = ((x_sig[:, 0] * x_sig[:, 1]) > 0).astype(float)  # Non-linear XOR quadrant!

X_tr_raw, X_te_raw = X_raw[:N_tr], X_raw[N_tr:]
y_tr, y_te = y_all[:N_tr], y_all[N_tr:]

# Train-only Z-score standardization!
mu_tr = X_tr_raw.mean(axis=0)
sd_tr = X_tr_raw.std(axis=0)
X_tr_std = (X_tr_raw - mu_tr) / sd_tr
X_te_std = (X_te_raw - mu_tr) / sd_tr  # Apply TRAIN stats cleanly to test!

def train_tanh_net(X_in, y_in, X_val, y_val, steps=350, lr=0.5):
    r = np.random.default_rng(10)
    W1 = r.normal(0, 1.0, (2, 12))
    b1 = np.zeros(12)
    W2 = r.normal(0, 0.5, (12, 1))
    b2 = 0.0
    for _ in range(steps):
        Z1 = np.clip(X_in @ W1 + b1, -40, 40)
        A1 = np.tanh(Z1)
        Z2 = np.clip((A1 @ W2 + b2).ravel(), -30, 30)
        P  = 1.0 / (1.0 + np.exp(-Z2))
        dZ2 = (P - y_in)[:, None] / len(X_in)
        dW2 = A1.T @ dZ2
        db2 = float(np.sum(dZ2))
        dZ1 = (dZ2 @ W2.T) * (1.0 - A1 ** 2)
        dW1 = X_in.T @ dZ1
        db1 = dZ1.sum(axis=0)
        W1 -= lr * dW1; b1 -= lr * db1
        W2 -= lr * dW2; b2 -= lr * db2
    P_val = 1.0 / (1.0 + np.exp(-np.clip((np.tanh(np.clip(X_val @ W1 + b1, -40, 40)) @ W2 + b2).ravel(), -30, 30)))
    return float(np.mean((P_val >= 0.5) == y_val))

acc_raw = train_tanh_net(X_tr_raw, y_tr, X_te_raw, y_te, lr=0.05)
acc_std = train_tanh_net(X_tr_std, y_tr, X_te_std, y_te, lr=0.5)
assert acc_std >= 0.90 and acc_std > acc_raw + 0.15

print(f"784-128-10 Params: Input={params_input}, L1+L2={params_l1+params_l2} | Unscaled Test Acc={acc_raw*100:.1f}% vs Z-Score Standardized={acc_std*100:.1f}% | PASS")
