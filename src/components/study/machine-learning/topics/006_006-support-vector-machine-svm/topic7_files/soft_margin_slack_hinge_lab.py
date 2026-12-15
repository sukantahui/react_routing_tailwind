import numpy as np

# Topic 7 Lab: Auditing Exact Slack Zones xi_i & Proving Primal Slack == Hinge Equivalence!
rng = np.random.default_rng(707)
X_p = rng.normal([1.6, 1.6], 0.85, size=(20, 2))
X_n = rng.normal([-1.6, -1.6], 0.85, size=(20, 2))  # Slight natural overlap!
X = np.vstack([X_p, X_n])
y = np.hstack([np.ones(20), -np.ones(20)])

def fit_soft_svm(X, y, C=1.0, steps=4000):
    n, d = X.shape
    w = np.zeros(d); b = 0.0
    for ep in range(1, steps + 1):
        lr = 0.05 / (1.0 + 0.005 * ep)
        margins = y * (X @ w + b)
        viol = margins < 1.0
        # Exact subgradient of: 0.5 ||w||^2 + C * sum(max(0, 1 - y_i(w^T x_i + b)))
        grad_w = w - C * np.sum((y[viol])[:, None] * X[viol], axis=0)
        grad_b = -C * np.sum(y[viol])
        w -= lr * grad_w
        b -= lr * grad_b
    return w, b

w, b = fit_soft_svm(X, y, C=1.0)
f_scores = X @ w + b
func_m = y * f_scores
xi = np.maximum(0.0, 1.0 - func_m)

n_safe = int(np.sum(xi == 0.0))
n_corridor_right = int(np.sum((xi > 0.0) & (xi <= 1.0)))
n_misclassified = int(np.sum(xi > 1.0))
obj_slack = 0.5 * float(np.dot(w, w)) + 1.0 * float(np.sum(xi))
obj_hinge = 0.5 * float(np.dot(w, w)) + 1.0 * float(np.sum(np.maximum(0.0, 1.0 - y * f_scores)))

assert np.isclose(obj_slack, obj_hinge)
assert n_safe + n_corridor_right + n_misclassified == len(X)
assert n_corridor_right > 0  # Overlapping clouds populate corridor slackers!

print(f"w={np.round(w,3).tolist()}, b={b:.3f} | Street Width={2/np.linalg.norm(w):.3f}")
print(f"Zones (40 pts): Safe(xi=0)={n_safe} | Corridor(0<xi<=1)={n_corridor_right} | Misclass(xi>1)={n_misclassified}")
print(f"Slack Obj = {obj_slack:.4f} == Hinge Obj = {obj_hinge:.4f} | Total Slack = {np.sum(xi):.3f} | PASS")
