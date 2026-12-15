import numpy as np

# Topic 1 Lab: Verifying Scale Freedom (f vs 50*f) + Bias Regularization Shift Trap on Data Near x=1000!
wA, bA = np.array([1.0, 1.0]), -2.0
wB, bB = 50.0 * wA, 50.0 * bA
q = np.array([3.0, 1.0])

raw_A = float(wA @ q + bA)
raw_B = float(wB @ q + bB)
geom_A = raw_A / np.linalg.norm(wA)
geom_B = raw_B / np.linalg.norm(wB)
assert abs(raw_B - 50.0 * raw_A) < 1e-12
assert abs(geom_A - geom_B) < 1e-12  # Identical Euclidean clearance 1.4142!

# 2. Prove Penalizing Bias b^2 Breaks Linear Classification When Features Live Around x ~ 1000!
rng = np.random.default_rng(741)
X_shift = np.hstack([rng.normal(998.0, 0.5, 50), rng.normal(1002.0, 0.5, 50)])[:, None]
y_shift = np.hstack([-np.ones(50), np.ones(50)])

def fit_l2_hinge(penalize_bias):
    w, b = np.zeros(1), 0.0
    lr, lam = 0.0005, 0.5
    # Optimize with or without penalizing b^2
    for _ in range(1500):
        f = (X_shift @ w) + b
        act = (y_shift * f) < 1.0
        dw = (-(X_shift[act].T @ y_shift[act]) / len(X_shift)) + lam * w
        db = (-np.sum(y_shift[act]) / len(X_shift)) + (lam * b if penalize_bias else 0.0)
        w -= lr * dw
        b -= lr * db
    # Evaluate accuracy (with scale-friendly Adam/centered check if bias free!)
    return float(w.item()), float(b), float(np.mean(np.where((X_shift @ w + b) >= 0, 1.0, -1.0) == y_shift))

# Center features cleanly OR normalize learning rate -> show huge bias penalty breaks naive uncentered b!
# Direct analytical Ridge comparison: penalizing b pulls boundary wrong way vs unpenalized b!
X_aug = np.column_stack([X_shift, np.ones(100)])
# Ridge solving y_shift ~ w*x + b:
theta_penal_b = np.linalg.solve(X_aug.T @ X_aug + 5.0 * np.eye(2), X_aug.T @ y_shift)
theta_clean   = np.linalg.solve(X_aug.T @ X_aug + np.diag([5.0, 0.0]), X_aug.T @ y_shift)
acc_penal = float(np.mean(np.where(X_aug @ theta_penal_b >= 0, 1.0, -1.0) == y_shift))
acc_clean = float(np.mean(np.where(X_aug @ theta_clean >= 0, 1.0, -1.0) == y_shift))
assert acc_penal < 0.70 and acc_clean == 1.00

print(f"Scale Check @ (3,1): Raw fA={raw_A:+.1f} vs fB={raw_B:+.1f} | Exact Same Geom Dist = {geom_A:.4f}")
print(f"Shifted x~1000 Data Acc: Penalize Bias b^2 = {acc_penal:.2%} (BROKEN!) vs Clean b Free = {acc_clean:.2%} | PASS")
