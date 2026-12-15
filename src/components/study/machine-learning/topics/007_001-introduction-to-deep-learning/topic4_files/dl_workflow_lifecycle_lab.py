import numpy as np

# Topic 4 Lab: Disciplined Deep Learning Workflow (Init Loss Check -> 1-Batch Overfit -> Mini-Batch + Val Checkpoint!)
rng = np.random.default_rng(444)
# Build clean non-linear binary classification dataset (Train=200, Val=80, Test=80 -> strict split first!):
def make_moons_clean(n):
    t = rng.uniform(0, np.pi, n // 2)
    x1 = np.column_stack([np.cos(t), np.sin(t)])
    x2 = np.column_stack([1.0 - np.cos(t), 0.5 - np.sin(t)])
    X = np.vstack([x1, x2]) + rng.normal(0, 0.14, size=(n, 2))
    y = np.hstack([np.zeros(n // 2), np.ones(n // 2)])[:, None]
    perm = rng.permutation(n)
    return X[perm], y[perm]

X_tr, y_tr = make_moons_clean(200)
X_va, y_va = make_moons_clean(80)
X_te, y_te = make_moons_clean(80)

# Leak-Free Standardization strictly fitted on TRAIN ONLY!
mu, sd = X_tr.mean(0), X_tr.std(0)
X_tr_s, X_va_s, X_te_s = (X_tr - mu) / sd, (X_va - mu) / sd, (X_te - mu) / sd
sigmoid = lambda z: 1.0 / (1.0 + np.exp(-np.clip(z, -25.0, 25.0)))
bce = lambda p, y: -float(np.mean(y * np.log(p + 1e-12) + (1.0 - y) * np.log(1.0 - p + 1e-12)))

def make_net(seed=1):
    r = np.random.default_rng(seed)
    return [r.normal(0, np.sqrt(2.0/2), (2, 16)), np.zeros((1, 16)),
            r.normal(0, np.sqrt(2.0/16), (16, 1)), np.zeros((1, 1))]

def fwd(X, params):
    W1, b1, W2, b2 = params
    z1 = X @ W1 + b1; a1 = np.maximum(0.0, z1)
    p = sigmoid(a1 @ W2 + b2)
    return p, z1, a1

def step_batch(X, y, params, lr=0.15, wd=1e-3):
    W1, b1, W2, b2 = params
    p, z1, a1 = fwd(X, params)
    N = len(X)
    dz2 = (p - y) / N
    dW2 = a1.T @ dz2 + wd * W2; db2 = np.sum(dz2, 0, keepdims=True)
    dz1 = (dz2 @ W2.T) * (z1 > 0.0)
    dW1 = X.T @ dz1 + wd * W1; db1 = np.sum(dz1, 0, keepdims=True)
    params[0] -= lr * dW1; params[1] -= lr * db1
    params[2] -= lr * dW2; params[3] -= lr * db2

# STAGE 1 & 2: Check Epoch-0 Init Loss ~ ln(2) = 0.693 & Pass Overfit-1-Batch Sanity Check (< 0.02)!
p_check = make_net(seed=42)
p0, _, _ = fwd(X_tr_s[:16], p_check)
init_loss = bce(p0, y_tr[:16])
assert 0.50 < init_loss < 1.10  # Healthy balanced init near ln(2) = 0.693!

for _ in range(800):
    step_batch(X_tr_s[:16], y_tr[:16], p_check, lr=0.4, wd=0.0)
loss_1batch = bce(fwd(X_tr_s[:16], p_check)[0], y_tr[:16])
assert loss_1batch < 0.01       # Sanity Check PASS: code & gradients work cleanly!

# STAGE 3: Full Mini-Batch Training + Save Best Validation Checkpoint!
params = make_net(seed=99)
best_val_loss = float("inf"); best_params = None
for epoch in range(250):
    idx = rng.permutation(len(X_tr_s))
    for s in range(0, len(X_tr_s), 32):
        b = idx[s:s+32]
        step_batch(X_tr_s[b], y_tr[b], params, lr=0.15, wd=5e-4)
    val_loss = bce(fwd(X_va_s, params)[0], y_va)
    if val_loss < best_val_loss:
        best_val_loss = val_loss
        best_params = [arr.copy() for arr in params]

# STAGE 4: Single Untouched Final Test Evaluation from Best Restored Checkpoint!
test_preds = (fwd(X_te_s, best_params)[0] >= 0.5)
test_acc = float(np.mean(test_preds == y_te))
assert test_acc >= 0.90

print(f"Step 1 Init Loss = {init_loss:.3f} (Expected ~0.693) | Step 2 1-Batch Sanity Loss = {loss_1batch:.4f}")
print(f"Step 3 Best Val BCE = {best_val_loss:.4f} | Step 4 Untouched Final Test Acc = {test_acc:.2%} | PASS")
