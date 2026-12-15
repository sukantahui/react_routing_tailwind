import numpy as np

# Topic 1 Lab: Confident-Wrong Sigmoid Escape (BCE vs MSE 400x Gap) + Huber Outlier Derivative Shield!
sig = lambda z: 1.0 / (1.0 + np.exp(-z))

# 1. Start confidently dead wrong at z = -6.0 (p ~ 0.00247), truth y = 1.0!
z_bad, y_true = -6.0, 1.0
p_bad = float(sig(z_bad))
grad_mse = (p_bad - y_true) * p_bad * (1.0 - p_bad)
grad_bce = p_bad - y_true
assert abs(grad_bce) > abs(grad_mse) * 350.0

def optimize_1d(mode, steps=40, lr=0.5):
    z = -6.0
    for _ in range(steps):
        p = float(sig(z))
        g = (p - y_true) if mode == "bce" else (p - y_true) * p * (1.0 - p)
        z -= lr * g
    return float(sig(z))

p_end_mse = optimize_1d("mse")
p_end_bce = optimize_1d("bce")
assert p_end_bce > 0.90 and p_end_mse < 0.01  # MSE barely budged!

# 2. Huber Derivative Bounding on Extreme Outlier residual e = -200.0 (threshold d = 1.5)
e_vec = np.array([-0.5, 1.0, -200.0])
d_huber = 1.5
g_mse_out   = e_vec.copy()
g_huber_out = np.where(np.abs(e_vec) <= d_huber, e_vec, d_huber * np.sign(e_vec))
assert np.allclose(g_huber_out, [-0.5, 1.0, -1.5], atol=1e-12)
assert abs(g_mse_out[2]) > 100.0 * abs(g_huber_out[2])

print(f"z=-6 Escape (40 steps): Sigmoid+MSE p={p_end_mse:.4f} (STALLED!) vs Sigmoid+BCE p={p_end_bce:.4f} | Huber Max={np.max(np.abs(g_huber_out)):.1f} | PASS")
