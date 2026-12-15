import numpy as np

# Topic 7 Lab: Score Improvement Proof z_new - z_old = eta*e*(||x||^2 + 1) + Eta Scale Invariance!
rng = np.random.default_rng(77)
X = np.array([[0, 0], [0, 1], [1, 0], [1, 1]], dtype=float)
y_or = np.array([0, 1, 1, 1])

# 1. Exact single-update score shift verification:
w, b, eta = np.array([1.0, 2.0]), -1.0, 0.5
x_ex, y_ex = np.array([2.0, -1.0]), 1
z_old = float(np.dot(w, x_ex) + b)   # -1.0 -> pred 0
yhat_ex = 1 if z_old >= 0.0 else 0
e = y_ex - yhat_ex                   # +1
w_new = w + eta * e * x_ex
b_new = b + eta * e
z_new = float(np.dot(w_new, x_ex) + b_new)
expected_delta = eta * e * (float(np.dot(x_ex, x_ex)) + 1.0)
assert np.isclose(z_new - z_old, expected_delta) and np.allclose(w_new, [2.0, 1.5]) and np.isclose(b_new, -0.5)

# 2. Surprising Zero-Init Theorem: eta=0.05 vs eta=2.0 take IDENTICAL update counts & boundary!
def run_from_zero(eta_val):
    wt = np.zeros(2); bt = 0.0; hist = []
    for _ in range(30):
        errs = 0
        for xi, yi in zip(X, y_or):
            pr = 1 if (np.dot(wt, xi) + bt) >= 0 else 0
            err = yi - pr
            if err != 0:
                wt += eta_val * err * xi; bt += eta_val * err; errs += 1
        hist.append(errs)
        if errs == 0: break
    return hist, wt, bt

h_small, w_s, b_s = run_from_zero(0.05)
h_large, w_l, b_l = run_from_zero(2.00)
assert h_small == h_large
assert np.allclose(w_l / w_s, 40.0) and np.isclose(b_l / b_s, 40.0)  # Exact ratio 2.0/0.05 = 40!

print(f"Update Score Shift Proof -> z_old={z_old:.2f} -> z_new={z_new:.2f} (Exact Delta = {expected_delta:+.2f}!)")
print(f"Zero-Init Scale Theorem -> eta=0.05 & eta=2.0 Error History Match 100%: {h_small} (Weights Scaled 40.0x!) | PASS")
