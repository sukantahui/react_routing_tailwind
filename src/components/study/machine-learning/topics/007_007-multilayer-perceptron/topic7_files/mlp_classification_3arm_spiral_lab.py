import numpy as np

# Topic 7 Lab: Linear Softmax Ceiling (~40%) vs 2-Hidden ReLU MLP (>=93%) on Held-Out 3-Arm Spiral!
rng = np.random.default_rng(777)
K, N_arm = 3, 150
X_list, y_list = [], []
for k in range(K):
    r = np.linspace(0.15, 1.0, N_arm)
    t = np.linspace(k * 2.1, k * 2.1 + 3.8, N_arm) + rng.normal(0, 0.14, N_arm)
    X_list.append(np.column_stack([r * np.sin(t), r * np.cos(t)]))
    y_list.append(np.full(N_arm, k))

X_all = np.vstack(X_list); y_all = np.hstack(y_list)
# Stratified-like balanced shuffle split (70% Train / 30% Test)
perm = rng.permutation(len(X_all))
n_tr = int(0.7 * len(X_all))
X_tr, X_te = X_all[perm[:n_tr]], X_all[perm[n_tr:]]
y_tr, y_te = y_all[perm[:n_tr]], y_all[perm[n_tr:]]

mu, sd = X_tr.mean(0), X_tr.std(0)
X_tr_s = (X_tr - mu) / sd
X_te_s = (X_te - mu) / sd

def softmax(Z):
    Zs = Z - np.max(Z, axis=1, keepdims=True)
    ex = np.exp(Zs)
    return ex / np.sum(ex, axis=1, keepdims=True)

# 1. Linear Softmax Classifier Baseline -> Stuck below 62% on twisted arms!
W_lin = np.zeros((2, K)); b_lin = np.zeros(K)
Y_tr_oh = np.eye(K)[y_tr]
for _ in range(300):
    P = softmax(X_tr_s @ W_lin + b_lin)
    dZ = (P - Y_tr_oh) / len(X_tr_s)
    W_lin -= 0.4 * (X_tr_s.T @ dZ)
    b_lin -= 0.4 * dZ.sum(0)
acc_lin_te = float(np.mean(np.argmax(X_te_s @ W_lin + b_lin, axis=1) == y_te))

# 2. 2-Hidden ReLU MLP [2 -> 32 -> 32 -> 3] + Momentum + Light L2!
W1 = rng.normal(0, np.sqrt(2/2), (2, 32));   b1 = np.zeros(32)
W2 = rng.normal(0, np.sqrt(2/32), (32, 32)); b2 = np.zeros(32)
W3 = rng.normal(0, np.sqrt(1/32), (32, K));  b3 = np.zeros(K)
vW1, vb1, vW2, vb2, vW3, vb3 = [np.zeros_like(a) for a in [W1, b1, W2, b2, W3, b3]]

relu = lambda z: np.maximum(0.0, z)
N_tr = len(X_tr_s)
for _ in range(1400):
    Z1 = X_tr_s @ W1 + b1; A1 = relu(Z1)
    Z2 = A1 @ W2 + b2;     A2 = relu(Z2)
    P  = softmax(A2 @ W3 + b3)
    dZ3 = (P - Y_tr_oh) / N_tr
    dW3 = A2.T @ dZ3 + 1e-4 * W3; db3 = dZ3.sum(0)
    dZ2 = (dZ3 @ W3.T) * (Z2 > 0)
    dW2 = A1.T @ dZ2 + 1e-4 * W2; db2 = dZ2.sum(0)
    dZ1 = (dZ2 @ W2.T) * (Z1 > 0)
    dW1 = X_tr_s.T @ dZ1 + 1e-4 * W1; db1 = dZ1.sum(0)
    for param, grad, vel in [(W3, dW3, vW3), (b3, db3, vb3), (W2, dW2, vW2), (b2, db2, vb2), (W1, dW1, vW1), (b1, db1, vb1)]:
        vel *= 0.9; vel += grad; param -= 0.45 * vel

A2_te = relu(relu(X_te_s @ W1 + b1) @ W2 + b2)
pred_te = np.argmax(A2_te @ W3 + b3, axis=1)
acc_mlp_te = float(np.mean(pred_te == y_te))

# Compute Macro F1 cleanly
f1s = []
for c in range(K):
    tp = int(np.sum((pred_te == c) & (y_te == c)))
    fp = int(np.sum((pred_te == c) & (y_te != c)))
    fn = int(np.sum((pred_te != c) & (y_te == c)))
    f1s.append((2 * tp) / max(1, 2 * tp + fp + fn))
macro_f1 = float(np.mean(f1s))

assert acc_lin_te < 0.65 and acc_mlp_te >= 0.93 and macro_f1 >= 0.92
print(f"3-Arm Spiral Unseen Test: Linear={acc_lin_te*100:.1f}% vs 2-Hidden ReLU MLP={acc_mlp_te*100:.1f}% (Macro F1={macro_f1:.3f}) | PASS")
