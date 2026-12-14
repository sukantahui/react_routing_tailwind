import numpy as np

# Topic 6 Lab: Simulating 3 Classic Causes of Overfitting: (1) High p/N, (2) Collinearity, (3) Label Noise
rng = np.random.default_rng(606)

def mse_eval(X_tr, y_tr, X_te, y_te):
    w, *_ = np.linalg.lstsq(np.column_stack([np.ones(len(X_tr)), X_tr]), y_tr, rcond=None)
    tr = float(np.sqrt(np.mean((y_tr - np.column_stack([np.ones(len(X_tr)), X_tr]) @ w) ** 2)))
    te = float(np.sqrt(np.mean((y_te - np.column_stack([np.ones(len(X_te)), X_te]) @ w) ** 2)))
    return tr, te, float(np.linalg.norm(w[1:]))

if __name__ == "__main__":
    print("=" * 84)
    print("TOPIC 6 LAB: ROOT-CAUSE OVERFITTING STRESS TESTS ON PURE OLS LINEAR MODEL")
    print("=" * 84)

    # Baseline clean (N=120 train, p=3 true signal)
    X3 = rng.normal(0, 1, size=(220, 3))
    y_clean = 2.5 * X3[:, 0] - 1.8 * X3[:, 1] + 0.9 * X3[:, 2] + rng.normal(0, 0.5, 220)
    tr0, te0, wn0 = mse_eval(X3[:120], y_clean[:120], X3[120:], y_clean[120:])
    print(f"0) Healthy Clean (N=120, p=3)          | Train RMSE: {tr0:.3f} | Test RMSE: {te0:.3f} | ||w||={wn0:7.2f}")

    # Cause 1: Bloated Noise Dimensions (p = 95 extra noise features on same N=120!)
    X_wide = np.hstack([X3, rng.normal(0, 1, size=(220, 95))])
    tr1, te1, wn1 = mse_eval(X_wide[:120], y_clean[:120], X_wide[120:], y_clean[120:])
    print(f"1) Feature Bloat (N=120, p=98!)        | Train RMSE: {tr1:.3f} | Test RMSE: {te1:.3f} | ||w||={wn1:7.2f} -> HIGH p/N OVERFIT!")

    # Cause 2: Severe Collinearity (near-duplicate column explodes inverse variance!)
    X_col = np.column_stack([X3, X3[:, 0] + rng.normal(0, 1e-4, 220)])
    tr2, te2, wn2 = mse_eval(X_col[:120], y_clean[:120], X_col[120:], y_clean[120:])
    print(f"2) Near-Duplicate Collinear Feature    | Train RMSE: {tr2:.3f} | Test RMSE: {te2:.3f} | ||w||={wn2:7.2f} -> WEIGHT EXPLOSION!")

    # Cause 3: 10% Noisy Outlier Typos on Train ONLY (with p=55 flexible cols)
    y_corrupt = y_clean.copy()
    y_corrupt[:12] += rng.choice([-15.0, 15.0], size=12)
    tr3, te3, wn3 = mse_eval(X_wide[:120, :55], y_corrupt[:120], X_wide[120:, :55], y_clean[120:])
    print(f"3) Label Outliers + p=55 Capacity      | Train RMSE: {tr3:.3f} | Test RMSE: {te3:.3f} | ||w||={wn3:7.2f} -> CORRUPTED TEST!")
    print("=" * 84)
