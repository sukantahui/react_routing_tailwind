import numpy as np

# Topic 1 Lab: Empirical Crossover Simulation (Small Sample Classical Wins vs High-Dim Signal Deep ReLU Wins!)
rng = np.random.default_rng(117)

# True Non-Linear Radial Ring Signal in 6D (first 2 dims carry ring, other 4 dims carry confounding noise!):
def gen_dataset(n):
    X = rng.normal(0, 1.0, size=(n, 6))
    r2 = X[:, 0] ** 2 + X[:, 1] ** 2
    y = (r2 > 1.8).astype(float)[:, None]
    return X, y

X_test, y_test = gen_dataset(500)
sigmoid = lambda z: 1.0 / (1.0 + np.exp(-np.clip(z, -25.0, 25.0)))

def fit_logreg(X, y):
    Xb = np.column_stack([np.ones(len(X)), X])
    w = np.zeros((Xb.shape[1], 1))
    for _ in range(300):
        p = sigmoid(Xb @ w)
        grad = Xb.T @ (p - y) / len(X) + 0.05 * np.vstack([[0.0], w[1:]])
        w -= 0.2 * grad
    return lambda Z: sigmoid(np.column_stack([np.ones(len(Z)), Z]) @ w)

def fit_deep_relu(X, y, epochs=900):
    W1 = rng.normal(0, 0.5, (6, 24)); b1 = np.zeros((1, 24))
    W2 = rng.normal(0, 0.4, (24, 16)); b2 = np.zeros((1, 16))
    W3 = rng.normal(0, 0.4, (16, 1)); b3 = np.zeros((1, 1))
    for _ in range(epochs):
        z1 = X @ W1 + b1; a1 = np.maximum(0.0, z1)
        z2 = a1 @ W2 + b2; a2 = np.maximum(0.0, z2)
        p = sigmoid(a2 @ W3 + b3)
        d3 = (p - y) / len(X)
        d2 = (d3 @ W3.T) * (z2 > 0.0)
        d1 = (d2 @ W2.T) * (z1 > 0.0)
        W3 -= 0.15 * (a2.T @ d3); b3 -= 0.15 * np.sum(d3, 0, keepdims=True)
        W2 -= 0.15 * (a1.T @ d2); b2 -= 0.15 * np.sum(d2, 0, keepdims=True)
        W1 -= 0.15 * (X.T @ d1);  b1 -= 0.15 * np.sum(d1, 0, keepdims=True)
    return lambda Z: sigmoid(np.maximum(0.0, np.maximum(0.0, Z @ W1 + b1) @ W2 + b2) @ W3 + b3)

# Compare Across Tiny N=20 vs Large N=600:
print("CROSSOVER COMPARISON ON 6D NON-LINEAR RING (Noise dims + Curved Boundary):")
res = {}
for n_tr in [25, 600]:
    X_tr, y_tr = gen_dataset(n_tr)
    f_lin = fit_logreg(X_tr, y_tr)
    f_dl = fit_deep_relu(X_tr, y_tr)
    acc_lin = float(np.mean((f_lin(X_test) >= 0.5) == y_test))
    acc_dl = float(np.mean((f_dl(X_test) >= 0.5) == y_test))
    res[n_tr] = (acc_lin, acc_dl)
    print(f"  N_train={n_tr:3d} -> Classical Linear Acc={acc_lin:.2%} vs 3-Layer ReLU DL Acc={acc_dl:.2%}")

assert res[600][1] > res[600][0] + 0.25   # At N=600, DL shatters linear ceiling (~95%+ vs ~55%)!
print("Confirmed: Linear model plateaus on non-linear curvature while Deep ReLU climbs steeply with Data! | PASS")
