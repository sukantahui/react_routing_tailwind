import numpy as np

# Topic 9 Lab: Naive Subgradient Chatter vs. Proximal ISTA Exact Zeroing + KKT Gradient Bound Verification!
rng = np.random.default_rng(909)
X = rng.normal(0, 1, size=(60, 5))
X = (X - X.mean(0)) / X.std(0)
y = 3.0 * X[:, 0] - 2.0 * X[:, 1] + rng.normal(0, 0.3, size=60)  # Features 2, 3, 4 are pure noise!
y_c = y - y.mean()

lam = 0.35
eta = 0.25

# 1. Naive Subgradient GD (w -= eta*(grad + lam*sign(w))): weights chatter slightly, ZERO exact zeros!
w_sub = np.zeros(5)
for _ in range(300):
    g = (X.T @ (X @ w_sub - y_c)) / len(X)
    w_sub = w_sub - eta * (g + lam * np.sign(w_sub))

# 2. Proximal Gradient (ISTA): grad step followed by Soft-Thresholding -> exact crisp zeros!
w_ista = np.zeros(5)
for _ in range(300):
    g = (X.T @ (X @ w_ista - y_c)) / len(X)
    z = w_ista - eta * g
    w_ista = np.sign(z) * np.maximum(0.0, np.abs(z) - eta * lam)

# Verify KKT optimality strictly at w_ista == 0 indices: |g_j| <= lam!
g_opt = (X.T @ (X @ w_ista - y_c)) / len(X)
zero_mask = (w_ista == 0.0)
assert np.sum(w_sub == 0.0) == 0                     # Subgradient NEVER lands exactly at 0.0!
assert np.sum(zero_mask) >= 2 and np.all(np.abs(g_opt[zero_mask]) <= lam + 1e-6)  # Exact KKT check!

print(f"Naive Subgradient Weights = {np.round(w_sub, 4).tolist()} (Exact zeros: {int(np.sum(w_sub==0))}/5!)")
print(f"Proximal ISTA Weights     = {np.round(w_ista, 4).tolist()} (Exact zeros: {int(np.sum(zero_mask))}/5, KKT |g|<=lam Verified!) | PASS")
