import numpy as np

# Topic 8 Lab: Proving Unbiased Mean (E[g_i] == grad_batch), Constant Noise Ball vs Decay, & Shuffle Need!
rng = np.random.default_rng(708)
N = 300
x = rng.normal(0, 1.0, N)
y = 3.0 * x + 1.0 + rng.normal(0, 0.6, N)
X = np.column_stack([x, np.ones(N)])
w_ols = np.linalg.solve(X.T @ X, X.T @ y)

# 1. Exact Unbiasedness Proof: Average of all N single-sample gradients == Full Batch Gradient!
w_probe = np.array([1.2, -0.5])
single_grads = np.array([X[i] * float(X[i] @ w_probe - y[i]) for i in range(N)])
batch_grad = (X.T @ (X @ w_probe - y)) / N
assert np.allclose(np.mean(single_grads, axis=0), batch_grad, atol=1e-12)

# 2. Constant eta=0.08 vs Robbins-Monro Decaying eta_t = 0.25 / (1 + 0.01 * t)
def run_sgd(decay=False):
    w = np.zeros(2)
    step = 0
    for epoch in range(20):
        idx = rng.permutation(N)
        for i in idx:
            step += 1
            lr = (0.25 / (1.0 + 0.015 * step)) if decay else 0.08
            err_i = float(X[i] @ w - y[i])
            w = w - lr * err_i * X[i]
    return w

err_const = float(np.linalg.norm(run_sgd(decay=False) - w_ols))
err_decay = float(np.linalg.norm(run_sgd(decay=True) - w_ols))
assert err_decay < err_const * 0.5, f"Expected decay error << constant! {err_decay} vs {err_const}"

# 3. Unshuffled sorted labels trap: sort by y descending/ascending without permutation!
order = np.argsort(y)
X_sorted, y_sorted = X[order], y[order]
w_unshuffled = np.zeros(2)
for epoch in range(8):
    for i in range(N):
        w_unshuffled -= 0.05 * float(X_sorted[i] @ w_unshuffled - y_sorted[i]) * X_sorted[i]
err_sorted = float(np.linalg.norm(w_unshuffled - w_ols))
assert err_sorted > err_decay * 2.0

print(f"Unbiased E[g_i]==grad_J verified! | Constant-LR Dist={err_const:.4f} vs Decaying-LR Dist={err_decay:.4f} | Unshuffled Dist={err_sorted:.4f} | PASS")
