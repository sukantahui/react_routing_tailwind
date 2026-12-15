import numpy as np

# Topic 2 Lab: Proving Affine Freedom (b=0 Failure vs b!=0 Fit) + BatchNorm Bias Cancellation!
rng = np.random.default_rng(762)
x = np.linspace(-2, 4, 40)
y = 2.0 * x + 10.0

# 1. Origin-Locked (b = 0 forced): MSE stays terribly large (> 50!)
w_nobias = float((x @ y) / (x @ x))  # Exact optimal origin-locked slope!
mse_nobias = float(np.mean((w_nobias * x - y) ** 2))
assert mse_nobias > 50.0  # Unable to shift intercept up to +10!

# 2. With Trainable Bias b via GD: hits exact (w=2.0, b=10.0 -> MSE ~ 0)
w, b = 0.0, 0.0
for _ in range(300):
    err = (w * x + b) - y
    w -= 0.1 * float(np.mean(err * x))
    b -= 0.1 * float(np.mean(err))
mse_withbias = float(np.mean((w * x + b - y) ** 2))
assert mse_withbias < 1e-10 and np.isclose(w, 2.0, atol=1e-5) and np.isclose(b, 10.0, atol=1e-5)

# 3. NAND Gate (0,0)->1, (0,1)->1, (1,0)->1, (1,1)->0: Fails b=0 at (0,0) unless strict threshold shift +b!
X_g = np.array([[0., 0.], [0., 1.], [1., 0.], [1., 1.]])
y_nand = np.array([1., 1., 1., 0.])
# Note with strict threshold (z > 0), w=[w1, w2] at [0,0] gives 0 regardless of w! With b=+1.5, w=[-1, -1]:
z_nand = X_g @ np.array([-1.0, -1.0]) + 1.5
assert np.array_equal((z_nand > 0.0).astype(float), y_nand)

# 4. Exact Pre-BatchNorm Mean Subtraction Cancellation: norm(Z + b) == norm(Z) identically!
Z_raw = rng.normal(3.0, 2.5, (32, 8))
b_vec = rng.uniform(-50.0, 50.0, 8)
bn_no_b   = (Z_raw - Z_raw.mean(0)) / np.sqrt(Z_raw.var(0) + 1e-5)
Z_plus_b  = Z_raw + b_vec
bn_with_b = (Z_plus_b - Z_plus_b.mean(0)) / np.sqrt(Z_plus_b.var(0) + 1e-5)
assert np.allclose(bn_no_b, bn_with_b, atol=1e-12)

print(f"Shifted Line MSE: b=0 ({mse_nobias:.2f}) vs Bias Learned ({mse_withbias:.1e}, b={b:.2f}) | BN Bias Cancel Diff={np.max(np.abs(bn_no_b-bn_with_b)):.1e} | PASS")
