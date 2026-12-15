import numpy as np

# Topic 0 Lab: Maximum-Margin SVM via Convex Subgradient Descent (Pure NumPy!)
rng = np.random.default_rng(7)
X_pos = rng.normal([2.2, 2.2], 0.45, size=(12, 2))
X_neg = rng.normal([-2.0, -2.0], 0.45, size=(12, 2))
X = np.vstack([X_pos, X_neg])
y = np.hstack([np.ones(12), -np.ones(12)])

def fit_svm_sgd(X, y, C=10.0, lr=0.01, epochs=2500):
    n, d = X.shape
    w = np.zeros(d)
    b = 0.0
    for ep in range(1, epochs + 1):
        step = lr / (1.0 + 0.002 * ep)
        for i in range(n):
            margin = y[i] * (np.dot(w, X[i]) + b)
            if margin < 1.0:
                w = (1.0 - step) * w + step * C * y[i] * X[i]
                b = b + step * C * y[i]
            else:
                w = (1.0 - step) * w
    return w, b

w_svm, b_svm = fit_svm_sgd(X, y, C=8.0)
margins = y * (X @ w_svm + b_svm)
preds = np.where(X @ w_svm + b_svm >= 0, 1.0, -1.0)
acc = float(np.mean(preds == y))
width = 2.0 / np.linalg.norm(w_svm)

# Demonstrate Non-SV Invariance: keep only the 6 closest boundary points & verify identical orientation!
idx_closest = np.argsort(margins)[:6]
w_sub, b_sub = fit_svm_sgd(X[idx_closest], y[idx_closest], C=8.0)
cos_sim = float(np.dot(w_svm, w_sub) / (np.linalg.norm(w_svm) * np.linalg.norm(w_sub)))

assert acc == 1.0
assert width > 2.5
assert cos_sim > 0.98

print(f"Full 24-pt Fit: w={np.round(w_svm, 3).tolist()}, b={b_svm:.3f} | Acc={acc:.2%} | Street Width={width:.3f}")
print(f"Boundary-Only 6-pt Refit Cosine Similarity = {cos_sim:.4f} (Interior points irrelevant!) | PASS")
