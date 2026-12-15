import numpy as np

# Topic 5 Lab: Proving Premature In-Place W2 Mutation Bug vs Sync Update + Pure-NumPy AdamW Win!
rng = np.random.default_rng(785)
X = rng.normal(0, 1.0, (16, 4))
y = rng.normal(0, 1.0, (16, 1))
W1 = rng.normal(0, 0.5, (4, 6))
W2 = rng.normal(0, 0.5, (6, 1))

# 1. Exact Sync Backprop dW1 vs Buggy Premature W2 Overwrite!
A1 = np.tanh(X @ W1)
P  = A1 @ W2
dZ2 = (P - y) / len(X)
dW2 = A1.T @ dZ2

# Correct: use frozen W2 for dZ1!
dZ1_sync = (dZ2 @ W2.T) * (1.0 - A1 ** 2)
dW1_sync = X.T @ dZ1_sync

# Buggy: mutate W2_bug BEFORE computing dZ1!
W2_bug = W2 - 0.5 * dW2
dZ1_bug = (dZ2 @ W2_bug.T) * (1.0 - A1 ** 2)
dW1_bug = X.T @ dZ1_bug

bug_mismatch = float(np.linalg.norm(dW1_sync - dW1_bug))
assert bug_mismatch > 0.05  # Corrupted gradient!

# 2. Compare Plain SGD vs Pure-NumPy AdamW on Ill-Conditioned kappa=100 Quadratic [w0, w1]!
def run_opt(use_adamw, steps=120):
    w = np.array([5.0, 5.0])
    m = np.zeros(2); v = np.zeros(2)
    b1, b2, eps, wd = 0.9, 0.999, 1e-8, 0.0
    for t in range(1, steps + 1):
        g = np.array([1.0 * w[0], 100.0 * w[1]])  # kappa = 100!
        if not use_adamw:
            w = w - 0.018 * g  # Max safe SGD step < 2/100 = 0.02!
        else:
            m = b1 * m + (1.0 - b1) * g
            v = b2 * v + (1.0 - b2) * (g ** 2)
            m_hat = m / (1.0 - b1 ** t)
            v_hat = v / (1.0 - b2 ** t)
            w = (1.0 - 0.15 * wd) * w - 0.15 * (m_hat / (np.sqrt(v_hat) + eps))
    return float(0.5 * (1.0 * w[0]**2 + 100.0 * w[1]**2))

loss_sgd   = run_opt(False)
loss_adamw = run_opt(True)
assert loss_adamw < 0.05 and loss_sgd > loss_adamw * 5.0

print(f"Mid-Backward W2 Bug Diff={bug_mismatch:.4f} (CORRUPTED!) | kappa=100 Loss: SGD={loss_sgd:.3f} vs AdamW={loss_adamw:.4f} | PASS")
