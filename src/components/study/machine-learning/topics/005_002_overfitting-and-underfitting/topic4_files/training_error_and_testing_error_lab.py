import numpy as np

# Topic 4 Lab: Demonstrating Learning Curve (Error vs Sample Size N) + Optimism Formula
rng = np.random.default_rng(404)
N_pool = 800
p = 15  # Fixed 15-feature linear model with true noise sigma = 1.0
true_w = np.array([2.0, -1.5, 1.0] + [0.0] * 12)  # Only 3 features active, 12 noise cols!

X_all = rng.normal(0, 1, size=(N_pool, p))
y_all = X_all @ true_w + rng.normal(0, 1.0, N_pool)

X_te, y_te = X_all[600:], y_all[600:]  # Sealed 200 test points

if __name__ == "__main__":
    print("=" * 84)
    print("TOPIC 4 LAB: LEARNING CURVE — WATCH TRAIN MSE RISE & TEST MSE FALL AS N GROWS!")
    print("=" * 84)
    for n_tr in [20, 40, 80, 160, 320, 600]:
        X_sub, y_sub = X_all[:n_tr], y_all[:n_tr]
        w_hat, *_ = np.linalg.lstsq(X_sub, y_sub, rcond=None)
        tr_mse = float(np.mean((y_sub - X_sub @ w_hat) ** 2))
        te_mse = float(np.mean((y_te  - X_te  @ w_hat) ** 2))
        efron_est = 2.0 * (p / n_tr) * 1.0  # Expected optimism 2*(df/N)*sigma^2
        print(f"N_train = {n_tr:3d} | Train MSE: {tr_mse:6.3f} | Test MSE: {te_mse:6.3f} | Obs Gap: {te_mse-tr_mse:+6.3f} (Theory ~{efron_est:5.3f})")
    print("=" * 84)
