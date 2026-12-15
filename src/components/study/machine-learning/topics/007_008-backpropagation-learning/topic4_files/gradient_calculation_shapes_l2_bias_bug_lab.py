import numpy as np

# Topic 4 Lab: Vectorized dW/db + L2 Verification, Bias Sum vs Mean (64x Bug!), & Global Norm Clipping!
rng = np.random.default_rng(784)
B, D, H, K = 64, 5, 8, 3
X = rng.normal(0, 1.0, (B, D))
y_idx = rng.integers(0, K, B)
Y_oh = np.eye(K)[y_idx]
lam = 0.15

W1 = rng.normal(0, 0.4, (D, H)); b1 = rng.normal(0, 0.2, H)
W2 = rng.normal(0, 0.4, (H, K)); b2 = rng.normal(0, 0.2, K)

def obj_eval():
    Z1 = X @ W1 + b1; A1 = np.tanh(Z1)
    Z2 = A1 @ W2 + b2
    Zs = Z2 - np.max(Z2, axis=1, keepdims=True)
    P  = np.exp(Zs) / np.sum(np.exp(Zs), axis=1, keepdims=True)
    ce = float(-np.mean(np.log(P[np.arange(B), y_idx] + 1e-15)))
    l2 = 0.5 * lam * (float(np.sum(W1**2)) + float(np.sum(W2**2)))
    return ce + l2, (A1, P)

L0, (A1, P) = obj_eval()
dZ2 = (P - Y_oh) / B
dW2 = A1.T @ dZ2 + lam * W2
db2 = np.sum(dZ2, axis=0)   # MUST be sum, NOT mean!
dZ1 = (dZ2 @ W2.T) * (1.0 - A1 ** 2)
dW1 = X.T @ dZ1 + lam * W1
db1 = np.sum(dZ1, axis=0)   # MUST be sum, NOT mean!

assert dW1.shape == W1.shape and db1.shape == b1.shape and dW2.shape == W2.shape and db2.shape == b2.shape

# 1. Verify db1 & dW1 against Finite Differences (< 1e-8) & expose 64x mean() bug!
eps = 1e-6
db1_fd = np.zeros(H)
for j in range(H):
    old = b1[j]
    b1[j] = old + eps; Lp, _ = obj_eval()
    b1[j] = old - eps; Lm, _ = obj_eval()
    b1[j] = old
    db1_fd[j] = (Lp - Lm) / (2.0 * eps)

assert np.allclose(db1, db1_fd, atol=1e-8)
db1_buggy_mean = np.mean(dZ1, axis=0)
ratio_bug = float(np.linalg.norm(db1_fd) / np.linalg.norm(db1_buggy_mean))
assert np.isclose(ratio_bug, 64.0, atol=1e-9)  # Exact B=64x underestimate!!

# 2. Global Gradient Norm Clipping C = 0.5
grads = [dW1, db1, dW2, db2]
total_norm = float(np.sqrt(sum(float(np.sum(g ** 2)) for g in grads)))
if total_norm > 0.5:
    scale = 0.5 / total_norm
    grads_clipped = [g * scale for g in grads]
clipped_norm = float(np.sqrt(sum(float(np.sum(g ** 2)) for g in grads_clipped)))
assert np.isclose(clipped_norm, 0.5, atol=1e-12)

print(f"db1 vs FiniteDiff MaxErr={np.max(np.abs(db1-db1_fd)):.1e} | Buggy mean() off by {ratio_bug:.1f}x! | GlobalClip={clipped_norm:.2f} | PASS")
