import numpy as np

# Pure NumPy Lab: Topic 11 - 5 Diagnostic Practice Problems (Bug Hunt, Skip, ZeroGrad, Depth, Rings)
rng = np.random.default_rng(1111)

# --- Problem 1: Bug Hunt Diagnostic Ratio (Missing /B on B=8 & Missing (1-A^2)) ---
B, D, H, O = 8, 3, 4, 1
X = rng.normal(0, 1, (B, D)); Y = rng.normal(0, 1, (B, O))
W1 = rng.normal(0, 0.5, (D, H)); b1 = np.zeros((1, H))
W2 = rng.normal(0, 0.5, (H, O)); b2 = np.zeros((1, O))

def mse_fwd(w1, bb1, w2, bb2):
    A1 = np.tanh(X @ w1 + bb1)
    Yh = A1 @ w2 + bb2
    return float(0.5 * np.mean((Yh - Y) ** 2)), (A1, Yh)

_, (A1, Yh) = mse_fwd(W1, b1, W2, b2)
dZ2_bug = (Yh - Y)  # BUG: Missing / B!
dW2_bug = A1.T @ dZ2_bug
eps = 1e-6
W2[0, 0] += eps; Lp, _ = mse_fwd(W1, b1, W2, b2); W2[0, 0] -= 2*eps; Lm, _ = mse_fwd(W1, b1, W2, b2); W2[0, 0] += eps
fd_w2 = (Lp - Lm) / (2 * eps)
assert np.isclose(dW2_bug[0, 0] / fd_w2, 8.0, atol=1e-7), "Ratio test catches missing /B=8 cleanly!"

# --- Problem 2: ResNet Skip Fan-Out Proof y = tanh(x @ W) + x ---
Xr = rng.normal(0, 0.8, (6, 4))
Wr = rng.normal(0, 0.4, (4, 4))
def skip_loss(xr, wr):
    y = np.tanh(xr @ wr) + xr
    return float(0.5 * np.sum(y ** 2)), y

_, yr = skip_loss(Xr, Wr)
dy = yr
Z = Xr @ Wr; A = np.tanh(Z)
dx_skip = (dy * (1.0 - A ** 2)) @ Wr.T + dy  # F branch + Identity highway!
Xr[0, 0] += eps; Lp, _ = skip_loss(Xr, Wr); Xr[0, 0] -= 2*eps; Lm, _ = skip_loss(Xr, Wr); Xr[0, 0] += eps
assert np.isclose(dx_skip[0, 0], (Lp - Lm) / (2 * eps), atol=1e-8), "Skip fan-out sum must match FD!"

# --- Problem 4: 8-Layer Sigmoid Vanishing vs Skip-ReLU Depth Preservation ---
def depth_ratio(mode):
    dims = [8] * 9
    Ws = [rng.normal(0, np.sqrt((2.0 if mode != "sig" else 1.0)/8), (8, 8)) for _ in range(8)]
    acts = [rng.normal(0, 1, (16, 8))]
    for i, W in enumerate(Ws):
        z = acts[-1] @ W
        if mode == "sig": a = 1.0 / (1.0 + np.exp(-z))
        elif mode == "relu": a = np.maximum(0.0, z)
        else: a = np.maximum(0.0, z) + acts[-1]  # Skip residual!
        acts.append(a)
    d = acts[-1] - 0.5  # terminal delta
    norms = []
    for i in range(7, -1, -1):
        a_out = acts[i + 1]
        if mode == "sig": dz = d * (a_out * (1.0 - a_out))
        elif mode == "relu": dz = d * (a_out > 0)
        else: dz = d * ((a_out - acts[i]) > 0)  # approximate local F' for skip branch
        dW = acts[i].T @ dz
        norms.append(float(np.linalg.norm(dW)))
        d = (dz @ Ws[i].T) + (d if mode == "skip" else 0.0)
    return norms[-1] / (norms[0] + 1e-18)  # Layer 1 norm / Layer 8 norm

r_sig = depth_ratio("sig")
r_skip = depth_ratio("skip")
assert r_skip > r_sig * 100.0, f"Skip ({r_skip:.2e}) must crush Sigmoid depth ratio ({r_sig:.2e})!"

# --- Problem 5: Concentric Rings 2-16-16-1 ReLU Momentum Backprop (>=98% Accuracy!) ---
ang0 = np.linspace(0, 2*np.pi, 60, endpoint=False)
r0 = rng.uniform(0.15, 0.45, 60); r1 = rng.uniform(0.85, 1.15, 60)
X_ring = np.vstack([np.c_[r0*np.cos(ang0), r0*np.sin(ang0)], np.c_[r1*np.cos(ang0), r1*np.sin(ang0)]])
Y_ring = np.vstack([np.zeros((60, 1)), np.ones((60, 1))])
N_r = len(X_ring)

W1r = rng.normal(0, np.sqrt(2/2), (2, 16)); b1r = np.zeros((1, 16))
W2r = rng.normal(0, np.sqrt(2/16), (16, 16)); b2r = np.zeros((1, 16))
W3r = rng.normal(0, np.sqrt(2/16), (16, 1)); b3r = np.zeros((1, 1))
vs = [np.zeros_like(p) for p in (W1r, b1r, W2r, b2r, W3r, b3r)]

for _ in range(350):
    Z1 = X_ring @ W1r + b1r; A1 = np.maximum(0.0, Z1)
    Z2 = A1 @ W2r + b2r; A2 = np.maximum(0.0, Z2)
    Z3 = A2 @ W3r + b3r
    P = 1.0 / (1.0 + np.exp(-np.clip(Z3, -30, 30)))
    dZ3 = (P - Y_ring) / N_r
    dW3 = A2.T @ dZ3; db3 = dZ3.sum(0, keepdims=True)
    dZ2 = (dZ3 @ W3r.T) * (Z2 > 0)
    dW2 = A1.T @ dZ2; db2 = dZ2.sum(0, keepdims=True)
    dZ1 = (dZ2 @ W2r.T) * (Z1 > 0)
    dW1 = X_ring.T @ dZ1; db1 = dZ1.sum(0, keepdims=True)
    for k, (p, g) in enumerate(zip((W1r, b1r, W2r, b2r, W3r, b3r), (dW1, db1, dW2, db2, dW3, db3))):
        vs[k] = 0.9 * vs[k] + g
        p -= 0.15 * vs[k]

Z1 = X_ring @ W1r + b1r; A1 = np.maximum(0.0, Z1)
Z2 = A1 @ W2r + b2r; A2 = np.maximum(0.0, Z2)
Pf = 1.0 / (1.0 + np.exp(-np.clip(A2 @ W3r + b3r, -30, 30)))
acc_ring = float(np.mean((Pf >= 0.5) == Y_ring))
assert acc_ring >= 0.98, f"Expected >=98% concentric ring accuracy, got {acc_ring}"
print(f"BugHunt Ratio=8.0 PASS | Skip FD PASS | Depth L1/L8: Skip={r_skip:.2f} vs Sig={r_sig:.2e} | Rings Acc={acc_ring*100:.1f}% PASS")
