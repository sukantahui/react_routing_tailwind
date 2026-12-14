import numpy as np

# Topic 2 Lab: Exposing Underfitting Causes (Too Simple Model + Over-Regularization + Poor Features)
rng = np.random.default_rng(22)
N = 220
x = rng.uniform(-2.0, 2.0, size=N)
# Non-linear symmetric U-shaped boundary: pass only when |x| <= 1.1 (impossible for a single 1D line cut!)
y = (np.abs(x) <= 1.15).astype(int)
X_1d = x[:, None]
X_poly = np.column_stack([x, x ** 2])

tr_i, te_i = np.arange(150), np.arange(150, 220)

def fit_logreg(X_tr, y_tr, X_te, y_te, lam=0.0, steps=400, lr=0.25):
    Xb_tr = np.column_stack([np.ones(len(X_tr)), X_tr])
    Xb_te = np.column_stack([np.ones(len(X_te)), X_te])
    w = np.zeros(Xb_tr.shape[1])
    for _ in range(steps):
        p = 1.0 / (1.0 + np.exp(-np.clip(Xb_tr @ w, -20, 20)))
        g = (Xb_tr.T @ (p - y_tr)) / len(y_tr)
        g[1:] += lam * w[1:]
        w -= lr * g
    tr_a = float(np.mean(((Xb_tr @ w) >= 0.0).astype(int) == y_tr)) * 100
    te_a = float(np.mean(((Xb_te @ w) >= 0.0).astype(int) == y_te)) * 100
    return tr_a, te_a

if __name__ == "__main__":
    print("=" * 84)
    print("TOPIC 2 LAB: WHY HIGH BIAS FAILS EQUALLY ON TRAIN & TEST (AND HOW TO CURE IT!)")
    print("=" * 84)
    a1, b1 = fit_logreg(X_1d[tr_i], y[tr_i], X_1d[te_i], y[te_i], lam=0.0)
    a2, b2 = fit_logreg(X_poly[tr_i], y[tr_i], X_poly[te_i], y[te_i], lam=20.0)  # Over-regularized!
    a3, b3 = fit_logreg(X_poly[tr_i], y[tr_i], X_poly[te_i], y[te_i], lam=0.01)  # Fixed!
    print(f"1) Linear x Only (Cannot cut 2 sides!)   | Train: {a1:5.1f}% | Test: {b1:5.1f}% -> HIGH BIAS (UNDERFIT)")
    print(f"2) Added x^2 BUT Over-Regularized lam=20 | Train: {a2:5.1f}% | Test: {b2:5.1f}% -> HIGH BIAS (CRUSHED!)")
    print(f"3) Added x^2 + Moderate lam=0.01         | Train: {a3:5.1f}% | Test: {b3:5.1f}% -> CURED GENERALIZATION!")
    print("=" * 84)
