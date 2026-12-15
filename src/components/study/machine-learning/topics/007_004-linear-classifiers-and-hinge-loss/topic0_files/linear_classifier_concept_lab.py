import numpy as np

# Topic 0 Lab: Verifying Signed Correctness (y*f > 0), {0,1} Hinge Trap vs {-1,+1}, & O(D) Linear Speed!
rng = np.random.default_rng(740)
# 10-D linearly separable dataset
X = rng.normal(0, 1.0, size=(300, 10))
w_true = np.array([1.5, -1.2, 0.8, 0.0, -0.5, 0.4, 0.0, 0.9, -0.3, 0.2])
y_pm1 = np.where((X @ w_true) >= 0, 1.0, -1.0)
y_01  = (y_pm1 > 0).astype(float)

def train_hinge(y_targets):
    w = np.zeros(10); b = 0.0
    for _ in range(300):
        scores = X @ w + b
        margins = y_targets * scores
        active = (margins < 1.0)
        # Subgradient of mean(max(0, 1 - y*f)) + 0.01/2 ||w||^2
        dw = -np.mean((y_targets[active, None] * X[active]) if np.any(active) else np.zeros((1, 10)), axis=0)
        if np.any(active):
            dw = -(X[active].T @ y_targets[active]) / len(X) + 0.01 * w
            db = -np.sum(y_targets[active]) / len(X)
        else:
            dw = 0.01 * w; db = 0.0
        w -= 0.4 * dw; b -= 0.4 * db
    return w, b

# Buggy {0, 1} training traps negative examples (y=0 kills gradient wrt w!)
w_bad, b_bad = train_hinge(y_01)
acc_bad = float(np.mean(np.where((X @ w_bad + b_bad) >= 0, 1.0, -1.0) == y_pm1))

# Proper {-1, +1} Hinge training achieves ~99% cleanly!
w_ok, b_ok = train_hinge(y_pm1)
acc_ok = float(np.mean(np.where((X @ w_ok + b_ok) >= 0, 1.0, -1.0) == y_pm1))

assert acc_bad < 0.70 and acc_ok >= 0.97
assert np.all(y_pm1 * (X @ w_true) >= 0)

print(f"BUGGY y in {{0,1}} Hinge Acc = {acc_bad:.2%} (y=0 broke negative gradients!)")
print(f"PROPER y in {{-1,+1}} Hinge Acc = {acc_ok:.2%} (O(D) Signed Margin Converged!) | PASS")
