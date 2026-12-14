import numpy as np

# Topic 1 Lab: Demonstrating Overfitting on Pure Random Noise & Outlier Sensitivity
rng = np.random.default_rng(31)

# Signal + 2 injected outlier measurement mistakes in training set!
x_tr = np.linspace(-1.0, 1.0, 18)
y_tr = 1.2 * x_tr - 0.5 * (x_tr ** 2) + rng.normal(0, 0.14, len(x_tr))
y_tr[4]  += 2.4   # Outliers simulating human data-entry error!
y_tr[13] -= 2.1

x_te = np.linspace(-0.98, 0.98, 200)
y_te_clean = 1.2 * x_te - 0.5 * (x_te ** 2)

def fit_poly(x_a, y_a, x_b, deg):
    Aa = np.column_stack([x_a ** p for p in range(deg + 1)])
    Ab = np.column_stack([x_b ** p for p in range(deg + 1)])
    w, *_ = np.linalg.lstsq(Aa, y_a, rcond=None)
    return float(np.sqrt(np.mean((y_a - Aa @ w) ** 2))), float(np.sqrt(np.mean((y_te_clean - Ab @ w) ** 2))), float(np.max(np.abs(w)))

if __name__ == "__main__":
    print("=" * 84)
    print("TOPIC 1 LAB: OVERFITTING CHASES THE 2 DATA-ENTRY OUTLIERS WHILE DESTROYING TEST RMSE")
    print("=" * 84)
    for d in [2, 5, 11, 16]:
        tr_r, te_r, max_w = fit_poly(x_tr, y_tr, x_te, d)
        flag = "CLEAN SIGNAL (Ignores Outliers!)" if d == 2 else ("OVERFITTING OUTLIERS!" if te_r > 0.6 else "STARTING TO BEND")
        print(f"Degree {d:2d} | Train RMSE (includes outliers!): {tr_r:.3f} | True Test RMSE: {te_r:6.3f} | Max |w|: {max_w:9.1f} -> {flag}")
    print("=" * 84)
