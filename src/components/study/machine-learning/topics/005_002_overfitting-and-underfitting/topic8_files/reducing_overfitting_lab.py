import numpy as np

# Topic 8 Lab: Head-to-Head Comparison of 3 Overfitting Reduction Strategies on High-Noise Data!
rng = np.random.default_rng(808)
N, D = 200, 35  # 3 true active signals + 32 distractor noise features!
X = rng.normal(0, 1, size=(N, D))
y = 3.0 * X[:, 0] - 2.2 * X[:, 1] + 1.5 * X[:, 2] + rng.normal(0, 1.2, size=N)
X_tr, y_tr = X[:90], y[:90]    # Small 90-row pool vs 35 columns (high overfit risk!)
X_te, y_te = X[90:], y[90:]

def fit_ridge(Xtr, ytr, lam):
    A = np.column_stack([np.ones(len(Xtr)), Xtr])
    R = np.eye(A.shape[1]) * lam; R[0, 0] = 0.0
    return np.linalg.solve(A.T @ A + R, A.T @ ytr)

def rmse(w, Xm, yv):
    return float(np.sqrt(np.mean((yv - np.column_stack([np.ones(len(Xm)), Xm]) @ w) ** 2)))

if __name__ == "__main__":
    print("=" * 84)
    print("TOPIC 8 LAB: COMPARING 3 OVERFIT DEFENSES (N_train=90, 3 Signal + 32 Noise Cols)")
    print("=" * 84)
    w_ols = fit_ridge(X_tr, y_tr, lam=0.0)
    print(f"0) Unregularized OLS (lam=0)      | Train RMSE: {rmse(w_ols, X_tr, y_tr):.3f} | Test RMSE: {rmse(w_ols, X_te, y_te):.3f} | ||w||={np.linalg.norm(w_ols[1:]):.2f} (OVERFIT!)")

    # Defense 1: L2 Ridge Shrinkage
    w_l2 = fit_ridge(X_tr, y_tr, lam=18.0)
    print(f"1) L2 Ridge Penalty (lam=18)      | Train RMSE: {rmse(w_l2, X_tr, y_tr):.3f} | Test RMSE: {rmse(w_l2, X_te, y_te):.3f} | ||w||={np.linalg.norm(w_l2[1:]):.2f}")

    # Defense 2: Bagged Subspace / Bootstrap Averaging (50 noisy OLS models averaged!)
    preds_bag_te = np.zeros(len(X_te))
    preds_bag_tr = np.zeros(len(X_tr))
    for _ in range(50):
        b_i = rng.integers(0, len(X_tr), size=len(X_tr))
        wb = fit_ridge(X_tr[b_i], y_tr[b_i], lam=8.0)
        preds_bag_tr += np.column_stack([np.ones(len(X_tr)), X_tr]) @ wb / 50.0
        preds_bag_te += np.column_stack([np.ones(len(X_te)), X_te]) @ wb / 50.0
    print(f"2) 50x Bootstrap Bagging Ensemble | Train RMSE: {np.sqrt(np.mean((y_tr-preds_bag_tr)**2)):.3f} | Test RMSE: {np.sqrt(np.mean((y_te-preds_bag_te)**2)):.3f}")

    # Defense 3: Drop Noise Columns via Permutation-like Screening (Train CV-safe top 3 cols!)
    corrs = np.abs([np.corrcoef(X_tr[:, j], y_tr)[0, 1] for j in range(D)])
    keep = np.argsort(corrs)[-3:]  # Top 3 chosen STRICTLY on X_tr!
    w_clean = fit_ridge(X_tr[:, keep], y_tr, lam=0.5)
    print(f"3) Noise Pruning (Top3 train-only)| Train RMSE: {rmse(w_clean, X_tr[:, keep], y_tr):.3f} | Test RMSE: {rmse(w_clean, X_te[:, keep], y_te):.3f} -> CLEANEST!")
    print("=" * 84)
