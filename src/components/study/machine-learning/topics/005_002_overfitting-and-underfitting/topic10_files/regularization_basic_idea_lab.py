import numpy as np

# Topic 10 Lab: Comparing L2 Ridge vs L1 Lasso (Soft-Thresholding Proximal Descent) on Sparse Signal
rng = np.random.default_rng(1010)
N, D = 150, 20  # 4 True Active Signals, 16 Pure Noise Features!
X = rng.normal(0, 1, size=(N, D))
true_w = np.array([3.2, -2.5, 1.8, -1.4] + [0.0] * 16)
y = 2.0 + X @ true_w + rng.normal(0, 0.9, size=N)

X_tr, y_tr = X[:75], y[:75]
X_te, y_te = X[75:], y[75:]

def fit_ridge(Xtr, ytr, lam):
    A = np.column_stack([np.ones(len(Xtr)), Xtr])
    R = np.eye(D + 1) * lam; R[0, 0] = 0.0
    return np.linalg.solve(A.T @ A + R, A.T @ ytr)

def fit_lasso_ista(Xtr, ytr, lam, steps=600, lr=0.05):
    w0 = float(np.mean(ytr))
    w = np.zeros(D)
    yc = ytr - w0
    for _ in range(steps):
        grad = (Xtr.T @ (Xtr @ w - yc)) / len(Xtr)
        z = w - lr * grad
        w = np.sign(z) * np.maximum(0.0, np.abs(z) - lr * lam)  # Exact Soft-Threshold!
    return np.concatenate([[w0], w])

def eval_w(w, Xm, yv):
    pred = np.column_stack([np.ones(len(Xm)), Xm]) @ w
    return float(np.sqrt(np.mean((yv - pred) ** 2)))

if __name__ == "__main__":
    print("=" * 84)
    print("TOPIC 10 LAB: L2 RIDGE vs L1 LASSO ON 4 ACTIVE SIGNALS + 16 NOISE FEATURES")
    print("=" * 84)
    w_ols   = fit_ridge(X_tr, y_tr, lam=0.0)
    w_ridge = fit_ridge(X_tr, y_tr, lam=12.0)
    w_lasso = fit_lasso_ista(X_tr, y_tr, lam=0.22)

    for name, w in [("OLS (lam=0)", w_ols), ("L2 Ridge (lam=12)", w_ridge), ("L1 Lasso (lam=0.22)", w_lasso)]:
        nz = int(np.sum(np.abs(w[1:]) > 1e-4))
        print(f"{name:22s} | Train RMSE: {eval_w(w, X_tr, y_tr):.3f} | Test RMSE: {eval_w(w, X_te, y_te):.3f} | Nonzero Cols: {nz:2d}/20 | ||w||={np.linalg.norm(w[1:]):.2f}")
    print(f"Lasso Retained Weights (first 6): {np.round(w_lasso[1:7], 2).tolist()} (Noise cols snapped cleanly to 0!)")
    print("=" * 84)
