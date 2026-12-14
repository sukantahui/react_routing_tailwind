import numpy as np

# Topic 7 Lab: Reproducing 4 Distinct Causes of Underfitting & Measuring Recovery!
rng = np.random.default_rng(707)
N = 260
# True nonlinear ring + interaction problem!
x1 = rng.uniform(-1.5, 1.5, size=N)
x2 = rng.uniform(-1.5, 1.5, size=N)
y = ((x1 ** 2 + x2 ** 2 <= 1.25)).astype(int)  # Concentric circle boundary!

# Scale imbalance trap: x2 scaled up by 50,000x to demonstrate unscaled GD stall!
X_raw_trap = np.column_stack([x1, x2 * 50000.0, x1**2, (x2 * 50000.0)**2])
X_clean_poly = np.column_stack([x1, x2, x1**2, x2**2])
tr_i, te_i = np.arange(180), np.arange(180, 260)

def gd_fit(X_mat, y_vec, tr, te, scale=False, lam=0.0, steps=100, lr=0.2):
    Xtr, Xte = X_mat[tr], X_mat[te]
    if scale:
        mu, sd = Xtr.mean(axis=0), Xtr.std(axis=0) + 1e-8
        Xtr, Xte = (Xtr - mu) / sd, (Xte - mu) / sd
    Ztr = np.column_stack([np.ones(len(Xtr)), Xtr])
    Zte = np.column_stack([np.ones(len(Xte)), Xte])
    w = np.zeros(Ztr.shape[1])
    for _ in range(steps):
        p = 1.0 / (1.0 + np.exp(-np.clip(Ztr @ w, -20, 20)))
        g = (Ztr.T @ (p - y_vec[tr])) / len(tr)
        g[1:] += lam * w[1:]
        w -= lr * g
    return float(np.mean(((Ztr @ w) >= 0) == y_vec[tr])) * 100, float(np.mean(((Zte @ w) >= 0) == y_vec[te])) * 100

if __name__ == "__main__":
    print("=" * 84)
    print("TOPIC 7 LAB: FOUR CAUSES OF UNDERFITTING ON CONCENTRIC CIRCLE PROBLEM")
    print("=" * 84)
    a1, b1 = gd_fit(np.column_stack([x1, x2]), y, tr_i, te_i, scale=True, steps=400)
    a2, b2 = gd_fit(X_raw_trap, y, tr_i, te_i, scale=False, steps=40, lr=1e-11)
    a3, b3 = gd_fit(X_clean_poly, y, tr_i, te_i, scale=True, lam=25.0, steps=400)
    a4, b4 = gd_fit(X_clean_poly, y, tr_i, te_i, scale=True, lam=0.02, steps=600)
    print(f"1) Linear Line on Circle (Wrong Model Form!)   | Train: {a1:5.1f}% | Test: {b1:5.1f}% -> HIGH BIAS")
    print(f"2) Unscaled 50,000x Scale + Few Steps (Stalled!) | Train: {a2:5.1f}% | Test: {b2:5.1f}% -> UNCONVERGED")
    print(f"3) Quadratic Features BUT Crushing lam=25.0      | Train: {a3:5.1f}% | Test: {b3:5.1f}% -> OVER-PENALIZED")
    print(f"4) Fixed: Poly + StandardScaler + Mild lam=0.02  | Train: {a4:5.1f}% | Test: {b4:5.1f}% -> SOLVED CLEANLY!")
    print("=" * 84)
