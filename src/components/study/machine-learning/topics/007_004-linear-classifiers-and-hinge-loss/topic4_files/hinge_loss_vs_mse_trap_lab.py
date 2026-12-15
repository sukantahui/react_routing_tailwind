import numpy as np

# Topic 4 Lab: Proving Hinge Loss Immunity to Far Safe Points (x=+25) vs Catastrophic MSE Collapse!
hinge = lambda y, f: np.maximum(0.0, 1.0 - y * f)
sq_hinge = lambda y, f: np.maximum(0.0, 1.0 - y * f) ** 2
log_loss = lambda y, f: np.log1p(np.exp(-np.clip(y * f, -30, 30)))

# Verify curve values at key diagnostic margins m = [-3.0, +0.5, +1.0, +4.0]
ms = np.array([-3.0, 0.5, 1.0, 4.0])
assert np.allclose(hinge(1.0, ms), [4.0, 0.5, 0.0, 0.0])
assert np.allclose(sq_hinge(1.0, ms), [16.0, 0.25, 0.0, 0.0])
assert log_loss(1.0, np.array([4.0]))[0] > 0.01  # Logistic stays > 0 even at safe +4!

# 2. Classic Classification Trap: Add ONE Super-Safe Positive Point at x = +25 (True Split sits at x = 0)!
X_clean = np.array([-1.5, -1.0, -0.5, +0.5, +1.0, +1.5])
y_clean = np.array([-1.0, -1.0, -1.0, +1.0, +1.0, +1.0])
X_ext = np.append(X_clean, 40.0)
y_ext = np.append(y_clean, +1.0)

# OLS / MSE Regression Boundary pulls disastrously rightward trying to avoid 39^2 penalty on x=+40!
X_aug = np.column_stack([X_ext, np.ones(len(X_ext))])
w_mse, b_mse = np.linalg.lstsq(X_aug, y_ext, rcond=None)[0]
acc_mse_core = float(np.mean(np.where((X_clean * w_mse + b_mse) >= 0, 1.0, -1.0) == y_clean))

# Pegasos L2-Hinge Subgradient Descent ignores safe x=+40 completely (y*f >> 1 -> loss = 0)!
w_h, b_h = 0.0, 0.0
for _ in range(400):
    scores = X_ext * w_h + b_h
    act = (y_ext * scores) < 1.0
    dw = -(np.dot(X_ext[act], y_ext[act]) / len(X_ext)) + 0.01 * w_h
    db = -(np.sum(y_ext[act]) / len(X_ext))
    w_h -= 0.1 * dw; b_h -= 0.1 * db
acc_hinge_core = float(np.mean(np.where((X_clean * w_h + b_h) >= 0, 1.0, -1.0) == y_clean))

assert acc_mse_core < 0.90 and acc_hinge_core == 1.00

print(f"Margins [-3, 0.5, 1, 4] Hinge = {hinge(1.0, ms)} | MSE Boundary Cutoff = {-b_mse/w_mse:.2f} (WRECKED!)")
print(f"Core Accuracy After Adding Super-Safe x=+40: MSE={acc_mse_core:.2%} vs Hinge={acc_hinge_core:.2%} | PASS")
