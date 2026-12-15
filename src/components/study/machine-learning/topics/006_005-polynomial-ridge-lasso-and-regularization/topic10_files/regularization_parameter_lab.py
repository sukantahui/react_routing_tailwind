import numpy as np

# Topic 10 Lab: Logspace Lambda CV Sweep Finding U-Curve Sweet Spot vs Boundary Limits (0 -> Underfit at inf)!
rng = np.random.default_rng(1010)
n, p = 70, 25
X = rng.normal(0, 1, size=(n, p))
# Correlated messy features so unregularized OLS overfits heavily!
X[:, 1] = X[:, 0] + 0.05 * rng.normal(size=n)
X[:, 2] = X[:, 0] - 0.05 * rng.normal(size=n)
w_true = np.zeros(p); w_true[:4] = [2.5, 1.5, -1.0, 2.0]
y = X @ w_true + rng.normal(0, 1.2, size=n)

X_tr, y_tr = X[:45], y[:45]
X_val, y_val = X[45:], y[45:]
mx, sx = X_tr.mean(0), X_tr.std(0); my = y_tr.mean()
X_tr_s = (X_tr - mx) / sx; X_val_s = (X_val - mx) / sx; y_tr_c = y_tr - my

lambdas = np.logspace(-3, 5, 25)
val_mses = []
norms = []
for lam in lambdas:
    w_r = np.linalg.solve(X_tr_s.T @ X_tr_s + lam * np.eye(p), X_tr_s.T @ y_tr_c)
    pred_v = X_val_s @ w_r + my
    val_mses.append(float(np.mean((pred_v - y_val) ** 2)))
    norms.append(float(np.linalg.norm(w_r)))

best_i = int(np.argmin(val_mses))
best_lam = float(lambdas[best_i])
assert 0 < best_i < len(lambdas) - 1           # Sweet spot strictly in log-interior!
assert val_mses[best_i] < val_mses[0]          # Beats tiny ~0 OLS variance!
assert val_mses[best_i] < val_mses[-1]         # Beats huge lambda=1e5 mean-only underfit!
assert norms[0] > norms[best_i] > norms[-1]    # Norm shrinks monotonically as lambda rises!

print(f"Logspace Sweep [1e-3 .. 1e5]:")
print(f"  lam=1e-3 (Overfit): Val MSE={val_mses[0]:.3f}, ||w||={norms[0]:.2f}")
print(f"  lam={best_lam:6.2f} (Optimal): Val MSE={val_mses[best_i]:.3f}, ||w||={norms[best_i]:.2f}")
print(f"  lam=1e+5 (Mean   ): Val MSE={val_mses[-1]:.3f}, ||w||={norms[-1]:.4f} | PASS")
