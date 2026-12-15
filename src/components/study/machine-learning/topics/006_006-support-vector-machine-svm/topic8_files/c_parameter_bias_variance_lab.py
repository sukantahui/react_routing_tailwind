import numpy as np

# Topic 8 Lab: Logarithmic C Sweep Tracing Street Width, Norm ||w|| & Validation Accuracy!
rng = np.random.default_rng(808)
n_pts = 80
X_tr = np.vstack([rng.normal([1.3, 1.3], 0.9, (40, 2)), rng.normal([-1.3, -1.3], 0.9, (40, 2))])
# Inject 3 mislabeled outliers in train to expose high-C overfit!
y_tr = np.hstack([np.ones(40), -np.ones(40)])
y_tr[[0, 1, 41]] *= -1

# Clean test validation set matching true distribution:
X_te = np.vstack([rng.normal([1.3, 1.3], 0.9, (100, 2)), rng.normal([-1.3, -1.3], 0.9, (100, 2))])
y_te = np.hstack([np.ones(100), -np.ones(100)])

def fit_svm(X, y, C, steps=3500):
    w = np.zeros(X.shape[1]); b = 0.0
    for ep in range(1, steps + 1):
        lr = 0.04 / (1.0 + 0.004 * ep)
        viol = (y * (X @ w + b)) < 1.0
        w -= lr * (w - C * np.sum((y[viol])[:, None] * X[viol], axis=0))
        b -= lr * (-C * np.sum(y[viol]))
    return w, b

print("LOG-GRID SWEEP OF C (3 Label-Noise Outliers Present):")
widths, val_accs = [], []
for C in [0.002, 0.05, 1.0, 50.0]:
    w, b = fit_svm(X_tr, y_tr, C)
    width = 2.0 / float(np.linalg.norm(w))
    tr_acc = float(np.mean(np.where(X_tr @ w + b >= 0, 1.0, -1.0) == y_tr))
    te_acc = float(np.mean(np.where(X_te @ w + b >= 0, 1.0, -1.0) == y_te))
    widths.append(width); val_accs.append(te_acc)
    print(f"  C={C:6.3f} | Street Width={width:6.3f} | ||w||={np.linalg.norm(w):5.3f} | Train={tr_acc:.2%} | Test={te_acc:.2%}")

# Verify monotonic narrowing of street width as C climbs!
assert widths[0] > widths[1] > widths[2] > widths[3]
assert max(val_accs[1], val_accs[2]) >= val_accs[3]
print("Confirmed: Raising C shrinks Street Width monotonically & sacrifices outlier robustness | PASS")
