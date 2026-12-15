import numpy as np

# Topic 2 Lab: Proving Input (0-Param), Hidden (Turns Rings Linearly Separable 100%), & Output (Linear Readout)!
rng = np.random.default_rng(772)

# 1. Zone Depth & Shape Verification on [16 -> 64 -> 32 -> 5]
X_s = rng.normal(0, 1.0, (32, 16))
W1_s = rng.normal(0, np.sqrt(2/16), (16, 64)); b1_s = np.zeros(64)
W2_s = rng.normal(0, np.sqrt(2/64), (64, 32)); b2_s = np.zeros(32)
W3_s = rng.normal(0, np.sqrt(1/32), (32, 5));  b3_s = np.zeros(5)
H1_s = np.maximum(0, X_s @ W1_s + b1_s)
H2_s = np.maximum(0, H1_s @ W2_s + b2_s)
Z3_s = H2_s @ W3_s + b3_s
assert X_s.shape == (32, 16) and H1_s.shape == (32, 64) and H2_s.shape == (32, 32) and Z3_s.shape == (32, 5)

# 2. Concentric Rings Linear Probe: Raw Input X (~55-60%) vs Learned Hidden Space H (100%!)
N = 260
ang = rng.uniform(0, 2*np.pi, N)
r_in  = rng.uniform(0.0, 0.5, N // 2)
r_out = rng.uniform(1.0, 1.5, N // 2)
X_ring = np.vstack([
    np.column_stack([r_in * np.cos(ang[:N//2]), r_in * np.sin(ang[:N//2])]),
    np.column_stack([r_out * np.cos(ang[N//2:]), r_out * np.sin(ang[N//2:])])
])
y_ring = np.hstack([np.zeros(N // 2), np.ones(N // 2)])

sig  = lambda z: 1.0 / (1.0 + np.exp(-np.clip(z, -30, 30)))
relu = lambda z: np.maximum(0.0, z)

# Linear Logistic Regression directly on Input Zone -> Fails!
w_in, b_in = np.zeros(2), 0.0
for _ in range(300):
    p = sig(X_ring @ w_in + b_in)
    w_in -= 0.4 * (X_ring.T @ (p - y_ring)) / N
    b_in -= 0.4 * float(np.mean(p - y_ring))
acc_input_probe = float(np.mean((sig(X_ring @ w_in + b_in) >= 0.5) == y_ring))

# Train 2-12-1 MLP & extract Hidden Features H_latent
W1 = rng.normal(0, np.sqrt(2/2), (2, 12)); b1 = np.zeros(12)
W2 = rng.normal(0, np.sqrt(1/12), (12, 1)); b2 = 0.0
for _ in range(800):
    Z1 = X_ring @ W1 + b1; H = relu(Z1)
    P  = sig((H @ W2 + b2).ravel())
    dZ2 = (P - y_ring)[:, None] / N
    dW2 = H.T @ dZ2; db2 = float(np.sum(dZ2))
    dZ1 = (dZ2 @ W2.T) * (Z1 > 0)
    dW1 = X_ring.T @ dZ1; db1 = dZ1.sum(0)
    W2 -= 0.8 * dW2; b2 -= 0.8 * db2; W1 -= 0.8 * dW1; b1 -= 0.8 * db1

H_latent = relu(X_ring @ W1 + b1)
acc_hidden_linear_head = float(np.mean((sig((H_latent @ W2 + b2).ravel()) >= 0.5) == y_ring))
assert acc_input_probe < 0.72 and acc_hidden_linear_head >= 0.98

print(f"Linear Probe on Input X={acc_input_probe*100:.1f}% vs Output Head on Hidden H={acc_hidden_linear_head*100:.1f}% (Latent Separable!) | PASS")
