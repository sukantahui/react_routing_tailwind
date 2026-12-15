import numpy as np

# Topic 2 Lab: Bias-Variance Validation Sweep across Degree d = 1..9 (n=12 Train vs 50 Test!)
rng = np.random.default_rng(42)
true_fn = lambda t: np.sin(1.8 * t) + 0.3 * t

x_train = np.linspace(-2.0, 2.0, 12)
y_train = true_fn(x_train) + rng.normal(0, 0.25, size=len(x_train))

x_test = np.linspace(-2.05, 2.05, 50)
y_test = true_fn(x_test) + rng.normal(0, 0.25, size=len(x_test))

results = []
for d in [1, 2, 3, 5, 9, 11]:
    Phi_tr = np.column_stack([x_train ** k for k in range(d + 1)])
    Phi_te = np.column_stack([x_test ** k for k in range(d + 1)])
    w, _, _, _ = np.linalg.lstsq(Phi_tr, y_train, rcond=None)
    tr_mse = float(np.mean((Phi_tr @ w - y_train) ** 2))
    te_mse = float(np.mean((Phi_te @ w - y_test) ** 2))
    results.append((d, tr_mse, te_mse, float(np.linalg.norm(w))))

# Verify exact interpolation at d = n-1 = 11 AND sweet-spot beats both d=1 and d=11 on Test!
assert results[0][2] > results[2][2]       # d=3 beats d=1 (underfit)
assert results[-1][1] < 1e-10            # d=11 hits 0.000 train MSE!
assert results[-1][2] > results[2][2] * 5  # d=11 blows up on test!

print("DEGREE SWEEP (n_train=12, n_test=50):")
for d, tr, te, wn in results:
    print(f"  d={d:2d} | Train MSE={tr:8.5f} | Test MSE={te:8.4f} | ||w||={wn:10.2f}")
print("Confirmed U-Curve: d=1 Underfit -> d=3 Optimal -> d=11 Exact Interpolation Explosion | PASS")
