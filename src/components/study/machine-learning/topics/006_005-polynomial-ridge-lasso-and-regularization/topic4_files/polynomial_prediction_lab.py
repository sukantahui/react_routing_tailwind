import numpy as np

# Topic 4 Lab: Interpolation Accuracy vs Extrapolation Rocket Explosion + Scaler Fit-Transform Bug!
rng = np.random.default_rng(404)
x_tr = np.linspace(-2.0, 2.0, 14)
y_tr = 2.0 * x_tr + 1.0 + rng.normal(0, 0.2, size=len(x_tr))  # True line y = 2x + 1!

Phi_tr = np.column_stack([x_tr ** k for k in range(7)])       # Over-flex Degree 6 fit
w6, _, _, _ = np.linalg.lstsq(Phi_tr, y_tr, rcond=None)

# 1. Interpolation inside [-2, +2]: tiny error!
x_in = np.linspace(-1.8, 1.8, 20)
pred_in = np.column_stack([x_in ** k for k in range(7)]) @ w6
err_interp = float(np.mean((pred_in - (2.0 * x_in + 1.0)) ** 2))

# 2. Extrapolation outside to x = +4.0 (True y = 9.0): Degree 6 rockets!
x_out = np.array([4.0])
pred_out = float((np.column_stack([x_out ** k for k in range(7)]) @ w6)[0])
err_extrap = abs(pred_out - 9.0)
assert err_interp < 0.08 and err_extrap > 20.0

# 3. Single-Row fit_transform Scaler Bug vs Proper Train-Scaler transform():
x_poly1 = np.array([[1.5, 2.25]])
mean_tr = np.array([0.0, 1.4]); std_tr = np.array([1.2, 1.3])
x_correct = (x_poly1 - mean_tr) / std_tr
x_buggy_fit_one = x_poly1 - x_poly1.mean(0)  # Zeroes out completely on 1 row!
assert np.allclose(x_buggy_fit_one, 0.0) and not np.allclose(x_correct, 0.0)

print(f"Degree-6 on True Line: Interp MSE [-1.8..1.8]={err_interp:.4f} vs Extrapolation @ x=4.0: Pred={pred_out:+.1f} (True 9.0, Err={err_extrap:.1f}!)")
print(f"Scaler Single-Row Bug: fit_transform(row)={x_buggy_fit_one[0].tolist()} vs train.transform={np.round(x_correct[0], 2).tolist()} | PASS")
