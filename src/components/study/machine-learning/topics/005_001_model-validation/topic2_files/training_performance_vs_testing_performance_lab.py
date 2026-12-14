import numpy as np

# Topic 2 Lab: Side-by-Side Training vs Testing Performance Telemetry Across Regularization
rng = np.random.default_rng(101)
N = 200
X_raw = rng.normal(0, 1, size=(N, 12))  # 2 real signal features + 10 pure noise distractors!
y = (2.2 * X_raw[:, 0] - 1.7 * X_raw[:, 1] + 0.9 * (X_raw[:, 0] ** 2) + rng.normal(0, 1.3, N) > 0).astype(int)

X_tr, y_tr = X_raw[:120], y[:120]
X_te, y_te = X_raw[120:], y[120:]

def fit_logreg_l2(X, y, lam, steps=350, lr=0.25):
    Xb = np.column_stack([np.ones(len(X)), X])
    w = np.zeros(Xb.shape[1])
    for _ in range(steps):
        p = 1.0 / (1.0 + np.exp(-np.clip(Xb @ w, -20, 20)))
        grad = (Xb.T @ (p - y)) / len(y)
        grad[1:] += lam * w[1:]
        w -= lr * grad
    return w

def acc(w, X, y):
    Xb = np.column_stack([np.ones(len(X)), X])
    pred = ((Xb @ w) >= 0.0).astype(int)
    return float(np.mean(pred == y))

if __name__ == "__main__":
    print("=" * 84)
    print("TOPIC 2 LAB: TRAIN vs TEST PERFORMANCE ACROSS L2 PENALTY (10 NOISE FEATURES!)")
    print("=" * 84)
    for lam in [0.0, 0.005, 0.05, 0.3, 4.0]:
        w = fit_logreg_l2(X_tr, y_tr, lam=lam)
        tr = acc(w, X_tr, y_tr) * 100
        te = acc(w, X_te, y_te) * 100
        diag = "OVERFIT" if (tr - te) > 8 else ("UNDERFIT" if tr < 75 else "SWEET SPOT")
        print(f"L2 lam = {lam:5.3f} | Train Acc: {tr:5.1f}% | Test Acc: {te:5.1f}% | Gap: {tr-te:+5.1f}% -> {diag}")
    print("=" * 84)
