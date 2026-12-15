import numpy as np

# Topic 12 Lab: Proper Inside-Pipeline Lasso Selection vs Leakage Trap & Quadratic x^2 Blindspot!
rng = np.random.default_rng(1212)

# 1. Leakage Trap Demo: Pure Random Noise X(80, 500) & Random Target y(80)!
X_noise = rng.normal(0, 1, size=(80, 500))
y_rand = rng.normal(0, 1, size=80)

def soft_t(z, a): return np.sign(z) * max(0.0, abs(z) - a)
def lasso_quick(Xi, yi, a=0.22):
    Xi_s = (Xi - Xi.mean(0)) / Xi.std(0); y_c = yi - yi.mean()
    m, d = Xi_s.shape; w = np.zeros(d)
    for _ in range(80):
        for j in range(d):
            r = y_c - (Xi_s @ w - Xi_s[:, j] * w[j])
            w[j] = soft_t(float(np.dot(Xi_s[:, j], r)) / m, a)
    return w, Xi_s, y_c

# Leaky Selection BEFORE split: finds lucky fake cols across ALL 80 rows!
w_leaky, X_all_s, yc_all = lasso_quick(X_noise, y_rand, a=0.20)
top_k = np.argsort(np.abs(w_leaky))[-8:]
# Fit OLS on those "selected" cols on first 50 rows & test on last 30:
w_lk_ols = np.linalg.lstsq(X_all_s[:50][:, top_k], yc_all[:50], rcond=None)[0]
mse_leaky_val = float(np.mean((X_all_s[50:][:, top_k] @ w_lk_ols - yc_all[50:]) ** 2))

# Honest Selection INSIDE train[:50] ONLY:
w_honest, X_tr_s, yc_tr = lasso_quick(X_noise[:50], y_rand[:50], a=0.20)
top_h = np.argsort(np.abs(w_honest))[-8:]
X_te_s = (X_noise[50:] - X_noise[:50].mean(0)) / X_noise[:50].std(0)
w_ho_ols = np.linalg.lstsq(X_tr_s[:, top_h], yc_tr, rcond=None)[0]
mse_honest_val = float(np.mean((X_te_s[:, top_h] @ w_ho_ols - (y_rand[50:] - y_rand[:50].mean())) ** 2))
null_var = float(np.var(y_rand[50:]))
assert mse_leaky_val < null_var * 0.75 and mse_honest_val > null_var * 0.85

# 2. Symmetric Non-Linear Blindspot: y = x_0^2 -> linear Lasso gives w_0 == 0.0!
X_sym = rng.uniform(-2.0, 2.0, size=(100, 3))
y_sym = X_sym[:, 0] ** 2
w_sym, _, _ = lasso_quick(X_sym, y_sym, a=0.25)
assert w_sym[0] == 0.0  # Completely blind to y = x_0^2 without PolynomialFeatures!

print(f"Leakage Check (Pure Noise, True Var={null_var:.2f}): Leaky Fake Val MSE={mse_leaky_val:.2f} vs Honest CV MSE={mse_honest_val:.2f}")
print(f"Symmetric y=x^2 Linear Lasso Coefs = {np.round(w_sym, 3).tolist()} (Zeroed true driver x_0!) | PASS")
