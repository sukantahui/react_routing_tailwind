import numpy as np

# Topic 2 Lab: Separating Bi-Level Loops — Inner .fit() Learns Parameters w, Outer CV Picks Hyperparam lam!
rng = np.random.default_rng(303)
N = 240
X = rng.normal(0, 1, size=(N, 6))  # 2 real signal + 4 noise columns
y = 2.4 * X[:, 0] - 1.6 * X[:, 1] + 0.35 + rng.normal(0, 0.85, size=N)

pool_i, test_i = np.arange(190), np.arange(190, 240)
folds = np.array_split(pool_i, 5)

def fit_inner_parameters(X_tr, y_tr, lam):
    """Inner Loop: Solves LEARNED PARAMETERS (intercept b, weights w) cleanly given fixed hyperparameter lam!"""
    A = np.column_stack([np.ones(len(X_tr)), X_tr])
    R = np.eye(A.shape[1]) * lam; R[0, 0] = 0.0
    theta = np.linalg.solve(A.T @ A + R, A.T @ y_tr)
    return float(theta[0]), theta[1:]  # b_, w_

if __name__ == "__main__":
    print("=" * 84)
    print("TOPIC 2 LAB: BI-LEVEL OPTIMIZATION — LEARNED WEIGHTS (w_) vs OUTER HYPERPARAM (lam)")
    print("=" * 84)
    best_lam, best_cv_rmse = None, 1e9

    # OUTER LOOP: Tuning Hyperparameter lam strictly on 5-Fold Validation!
    for lam in [0.0, 0.5, 5.0, 25.0, 100.0]:
        fold_rmses = []
        for k in range(5):
            va_k = folds[k]; tr_k = np.concatenate([folds[j] for j in range(5) if j != k])
            b_, w_ = fit_inner_parameters(X[tr_k], y[tr_k], lam=lam)
            pred_va = b_ + X[va_k] @ w_
            fold_rmses.append(float(np.sqrt(np.mean((y[va_k] - pred_va) ** 2))))
        mean_cv = float(np.mean(fold_rmses))
        b_full, w_full = fit_inner_parameters(X[pool_i], y[pool_i], lam=lam)
        print(f"Hyperparam lam={lam:5.1f} | CV RMSE={mean_cv:.3f} | Learned ||w_||={np.linalg.norm(w_full):.3f} | First 2 Slopes={np.round(w_full[:2], 2).tolist()}")
        if mean_cv < best_cv_rmse:
            best_cv_rmse, best_lam = mean_cv, lam

    b_fin, w_fin = fit_inner_parameters(X[pool_i], y[pool_i], lam=best_lam)
    te_rmse = float(np.sqrt(np.mean((y[test_i] - (b_fin + X[test_i] @ w_fin)) ** 2)))
    print("-" * 84)
    print(f"Outer CV Selected Hyperparam: lam*={best_lam} | Learned Params: b_={b_fin:.2f}, w_={np.round(w_fin, 2).tolist()}")
    print(f"Locked X_test Verification RMSE: {te_rmse:.3f}")
    print("=" * 84)
