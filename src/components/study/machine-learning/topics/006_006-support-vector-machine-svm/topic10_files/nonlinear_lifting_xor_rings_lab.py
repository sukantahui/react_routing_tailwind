import numpy as np

# Topic 10 Lab: Untangling Concentric Rings & 1D Sandwich via Explicit Lift phi(x) vs Raw Linear Failure!
rng = np.random.default_rng(1010)
angles = rng.uniform(0, 2 * np.pi, 100)
r_in = rng.uniform(0.1, 0.9, 50);   r_out = rng.uniform(1.6, 2.5, 50)
X_in = np.column_stack([r_in * np.cos(angles[:50]), r_in * np.sin(angles[:50])])
X_out = np.column_stack([r_out * np.cos(angles[50:]), r_out * np.sin(angles[50:])])
X = np.vstack([X_in, X_out])
y = np.hstack([np.ones(50), -np.ones(50)])

def fit_linear_svm(Z, y, C=20.0, steps=2500):
    w = np.zeros(Z.shape[1]); b = 0.0
    for ep in range(1, steps + 1):
        lr = 0.02 / (1.0 + 0.004 * ep)
        viol = (y * (Z @ w + b)) < 1.0
        w -= lr * (w - C * np.sum((y[viol])[:, None] * Z[viol], axis=0))
        b -= lr * (-C * np.sum(y[viol]))
    preds = np.where(Z @ w + b >= 0, 1.0, -1.0)
    return float(np.mean(preds == y)), w, b

# 1. Raw 2D Linear SVM fails completely on Concentric Rings (~50-60% stuck)!
acc_raw, _, _ = fit_linear_svm(X, y)

# 2. Lift cleanly to 3D Quadratic Map phi(x) = [x1^2, sqrt(2)*x1*x2, x2^2] -> Flat Cut Achieves 100%!
Phi = np.column_stack([X[:, 0] ** 2, np.sqrt(2) * X[:, 0] * X[:, 1], X[:, 1] ** 2])
acc_lifted, w_lift, b_lift = fit_linear_svm(Phi, y)

# Verify learned plane recovers radial symmetry (w_0 < 0, w_2 < 0, cross w_1 ~ 0)!
assert acc_raw < 0.72
assert acc_lifted == 1.0
assert w_lift[0] < -0.5 and w_lift[2] < -0.5 and abs(w_lift[1]) < 0.4

print(f"Raw 2D Linear SVM Acc on Rings = {acc_raw:.2%} (Severe Underfit!)")
print(f"Lifted 3D Quadratic phi(x) Acc = {acc_lifted:.2%} | Weights [x1^2, sqrt2*x1x2, x2^2] = {np.round(w_lift, 2).tolist()} | PASS")
