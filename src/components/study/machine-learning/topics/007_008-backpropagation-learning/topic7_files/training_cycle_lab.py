import numpy as np

# Pure NumPy Lab: Topic 7 - Full 6-Stage Backprop Training Cycle on Non-Linear XOR + Micro-Batch Proof
rng = np.random.default_rng(707)
X = np.array([[0., 0.], [0., 1.], [1., 0.], [1., 1.]])
Y = np.array([[0.], [1.], [1.], [0.]])  # Non-linear XOR!

# 1. Prove K=2 Micro-Batch Accumulation matches Full-Batch B=4 Gradient EXACTLY!
W1 = rng.normal(0, 1.0, (2, 8)); b1 = np.zeros((1, 8))
W2 = rng.normal(0, 0.8, (8, 1)); b2 = np.zeros((1, 1))

def compute_batch_grads(Xb, Yb, w1, bb1, w2, bb2):
    B = len(Xb)
    Z1 = Xb @ w1 + bb1; A1 = np.tanh(Z1)
    Z2 = A1 @ w2 + bb2
    P = 1.0 / (1.0 + np.exp(-np.clip(Z2, -30, 30)))
    L = float(-np.mean(Yb * np.log(P + 1e-12) + (1 - Yb) * np.log(1 - P + 1e-12)))
    dZ2 = (P - Yb) / B
    dW2 = A1.T @ dZ2; db2 = dZ2.sum(0, keepdims=True)
    dZ1 = (dZ2 @ w2.T) * (1.0 - A1 ** 2)
    dW1 = Xb.T @ dZ1; db1 = dZ1.sum(0, keepdims=True)
    return L, (dW1, db1, dW2, db2), P

_, full_g, _ = compute_batch_grads(X, Y, W1, b1, W2, b2)
_, m1_g, _ = compute_batch_grads(X[:2], Y[:2], W1, b1, W2, b2)
_, m2_g, _ = compute_batch_grads(X[2:], Y[2:], W1, b1, W2, b2)
acc_g = [0.5 * (a + b) for a, b in zip(m1_g, m2_g)]
for gf, ga in zip(full_g, acc_g):
    assert np.allclose(gf, ga, atol=1e-14), "Micro-batch accumulation must match full-batch exactly!"

# 2. Execute 500 Full 6-Stage Cycles (Zero -> Forward -> Loss -> Backward -> Clip -> Momentum Step)
v_W1 = np.zeros_like(W1); v_b1 = np.zeros_like(b1)
v_W2 = np.zeros_like(W2); v_b2 = np.zeros_like(b2)
eta, beta, clip_tau = 0.4, 0.8, 5.0
loss_hist = []

for step in range(500):
    # Stage 1 (Zero) -> Stage 2 & 3 (Forward + Loss) -> Stage 4 (Backward)
    L, (dW1, db1, dW2, db2), P = compute_batch_grads(X, Y, W1, b1, W2, b2)
    loss_hist.append(L)
    # Stage 5: Global Gradient Norm Clipping
    gnorm = float(np.sqrt(sum(np.sum(g ** 2) for g in (dW1, db1, dW2, db2))))
    if gnorm > clip_tau:
        scale = clip_tau / gnorm
        dW1 *= scale; db1 *= scale; dW2 *= scale; db2 *= scale
    # Stage 6: Synchronized Step (Momentum SGD)
    v_W1 = beta * v_W1 + dW1; v_b1 = beta * v_b1 + db1
    v_W2 = beta * v_W2 + dW2; v_b2 = beta * v_b2 + db2
    W1 -= eta * v_W1; b1 -= eta * v_b1
    W2 -= eta * v_W2; b2 -= eta * v_b2

L_fin, _, P_fin = compute_batch_grads(X, Y, W1, b1, W2, b2)
acc = float(np.mean((P_fin >= 0.5) == Y))
assert acc == 1.0 and L_fin < 0.02, f"Expected 100% XOR convergence, got acc={acc}, L={L_fin}"
print(f"Micro-Batch Acc Match <1e-14 PASS | XOR Cycle Start Loss={loss_hist[0]:.4f} -> Final={L_fin:.5f} | Acc={acc*100:.0f}%")
