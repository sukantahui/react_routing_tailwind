import numpy as np

# Topic 9 Lab: Complete 5-Problem Multilayer Perceptron Capstone Suite!
rng = np.random.default_rng(779)

# P1: [784, 512, 256, 10] Parameter & AdamW Memory Budget
w_p1 = [784, 512, 256, 10]
params_p1 = sum(w_p1[i] * w_p1[i + 1] + w_p1[i + 1] for i in range(3))
mb_weights = (params_p1 * 4) / (1024 ** 2)
mb_adam    = (params_p1 * 16) / (1024 ** 2)
assert params_p1 == 535818 and 2.0 < mb_weights < 2.1 and 8.1 < mb_adam < 8.3

# P2: 2-3-1 Manual Trace: x=[2, 1], W1_row=[[1,0,-1],[-1,2,1]], b1=[0,-1,1], w2=[1,-1,2], b2=-1
x_p2 = np.array([2.0, 1.0])
W1_p2 = np.array([[1.0, 0.0, -1.0], [-1.0, 2.0, 1.0]])
b1_p2 = np.array([0.0, -1.0, 1.0])
w2_p2 = np.array([1.0, -1.0, 2.0])
b2_p2 = -1.0
z1_p2 = x_p2 @ W1_p2 + b1_p2
a1_p2 = np.maximum(0.0, z1_p2)
z2_p2 = float(a1_p2 @ w2_p2 + b2_p2)
y_p2  = float(1.0 / (1.0 + np.exp(-z2_p2)))
assert np.allclose(z1_p2, [1.0, 1.0, 0.0], atol=1e-12)
assert np.isclose(z2_p2, -1.0, atol=1e-12)
assert np.isclose(y_p2, 0.26894142, atol=1e-6)

# P3: Regularized Multi-Class Objective: z=[1, 2, -1], y=1, sum||W||^2=20, lam=0.1
z_p3 = np.array([1.0, 2.0, -1.0])
m3 = float(np.max(z_p3))
ce_p3 = m3 + float(np.log(np.sum(np.exp(z_p3 - m3)))) - float(z_p3[1])
reg_p3 = 0.5 * 0.1 * 20.0
J_p3 = ce_p3 + reg_p3
assert np.isclose(ce_p3, 0.349015, atol=1e-5) and np.isclose(J_p3, 1.349015, atol=1e-5)

# P5: Full Train/Val/Test Standardized 2-Hidden [2, 24, 16, 1] Ring Classifier with Early Stopping (.copy())!
N = 450
ang = rng.uniform(0, 2 * np.pi, N)
r0 = rng.uniform(0.0, 0.55, N // 2)
r1 = rng.uniform(0.95, 1.45, N // 2)
X_all = np.vstack([
    np.column_stack([r0 * np.cos(ang[:N//2]), r0 * np.sin(ang[:N//2])]),
    np.column_stack([r1 * np.cos(ang[N//2:]), r1 * np.sin(ang[N//2:])])
])
y_all = np.hstack([np.zeros(N // 2), np.ones(N // 2)])
idx = rng.permutation(N)
X_tr, X_va, X_te = X_all[idx[:270]], X_all[idx[270:360]], X_all[idx[360:]]
y_tr, y_va, y_te = y_all[idx[:270]], y_all[idx[270:360]], y_all[idx[360:]]

mu, sd = X_tr.mean(0), X_tr.std(0)
X_tr_s, X_va_s, X_te_s = (X_tr - mu)/sd, (X_va - mu)/sd, (X_te - mu)/sd

W1 = rng.normal(0, np.sqrt(2/2), (2, 24));   b1 = np.zeros(24)
W2 = rng.normal(0, np.sqrt(2/24), (24, 16)); b2 = np.zeros(16)
W3 = rng.normal(0, np.sqrt(1/16), (16, 1));  b3 = np.zeros(1)
relu = lambda z: np.maximum(0.0, z)
sig  = lambda z: 1.0 / (1.0 + np.exp(-np.clip(z, -30, 30)))

best_val = 1e9
best_ckpt = None
for epoch in range(900):
    Z1 = X_tr_s @ W1 + b1; A1 = relu(Z1)
    Z2 = A1 @ W2 + b2;     A2 = relu(Z2)
    P  = sig((A2 @ W3 + b3).ravel())
    dZ3 = (P - y_tr)[:, None] / len(X_tr_s)
    dW3 = A2.T @ dZ3 + 1e-4 * W3; db3 = dZ3.sum(0)
    dZ2 = (dZ3 @ W3.T) * (Z2 > 0)
    dW2 = A1.T @ dZ2 + 1e-4 * W2; db2 = dZ2.sum(0)
    dZ1 = (dZ2 @ W2.T) * (Z1 > 0)
    dW1 = X_tr_s.T @ dZ1 + 1e-4 * W1; db1 = dZ1.sum(0)
    W3 -= 0.4 * dW3; b3 -= 0.4 * db3; W2 -= 0.4 * dW2; b2 -= 0.4 * db2; W1 -= 0.4 * dW1; b1 -= 0.4 * db1

    if epoch % 20 == 0:
        P_v = sig((relu(relu(X_va_s @ W1 + b1) @ W2 + b2) @ W3 + b3).ravel())
        bce_v = float(-np.mean(y_va * np.log(P_v + 1e-15) + (1 - y_va) * np.log(1 - P_v + 1e-15)))
        if bce_v < best_val:
            best_val = bce_v
            best_ckpt = (W1.copy(), b1.copy(), W2.copy(), b2.copy(), W3.copy(), b3.copy())

W1b, b1b, W2b, b2b, W3b, b3b = best_ckpt
P_te = sig((relu(relu(X_te_s @ W1b + b1b) @ W2b + b2b) @ W3b + b3b).ravel())
acc_te = float(np.mean((P_te >= 0.5) == y_te))
assert acc_te >= 0.96

print(f"P1={params_p1} ({mb_adam:.2f}MB Adam) | P2 y={y_p2:.4f} | P3 J={J_p3:.4f} | P5 EarlyStop Test Acc={acc_te*100:.1f}% | PASS")
