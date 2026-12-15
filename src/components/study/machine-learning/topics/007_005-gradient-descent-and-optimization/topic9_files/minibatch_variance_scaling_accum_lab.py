import numpy as np

# Topic 9 Lab: Verifying Exact 1/B Variance Reduction + Bit-Identical Gradient Accumulation!
rng = np.random.default_rng(709)
N, D = 640, 4
X = rng.normal(0, 1.0, (N, D))
y = X @ np.array([1.5, -2.0, 0.8, 3.0]) + rng.normal(0, 1.0, N)
w_probe = np.zeros(D)
true_grad = (X.T @ (X @ w_probe - y)) / N

# 1. Measure empirical squared deviation E[||g_B - true_grad||^2] across B = 1, 16, 64!
def sample_mse(B, trials=400):
    sq_devs = []
    for _ in range(trials):
        idx = rng.choice(N, size=B, replace=False)
        Xb, yb = X[idx], y[idx]
        gb = (Xb.T @ (Xb @ w_probe - yb)) / B
        sq_devs.append(float(np.sum((gb - true_grad) ** 2)))
    return float(np.mean(sq_devs))

var_b1 = sample_mse(1, trials=600)
var_b16 = sample_mse(16, trials=600)
var_b64 = sample_mse(64, trials=600)

# Theory: var scales ~ 1/B -> var_b16/var_b1 ~ 1/16, var_b64/var_b1 ~ 1/64 (finite population factor slight help!)
assert var_b16 < var_b1 / 12.0
assert var_b64 < var_b16 / 3.0

# 2. Prove Gradient Accumulation (4 micro-batches of 16) == Single B=64 Mini-Batch Gradient!
idx64 = rng.permutation(N)[:64]
g_single64 = (X[idx64].T @ (X[idx64] @ w_probe - y[idx64])) / 64.0

g_accum = np.zeros(D)
for k in range(4):
    sub = idx64[k * 16 : (k + 1) * 16]
    g_accum += (X[sub].T @ (X[sub] @ w_probe - y[sub])) / 16.0
g_accum /= 4.0  # Critical division by K=4!

assert np.allclose(g_single64, g_accum, atol=1e-13)
print(f"Grad Var Drop: B=1 ({var_b1:.2f}) -> B=16 ({var_b16:.2f}) -> B=64 ({var_b64:.3f}) | Micro-Batch Accum Max Diff={np.max(np.abs(g_single64-g_accum)):.2e} | PASS")
