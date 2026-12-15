import numpy as np

# Topic 2 Lab: Sigmoid Derivative Peak (0.25), Vanishing Depth Chain & 405x BCE vs MSE Recovery!
def sigmoid_safe(z):
    z = np.asarray(z, dtype=float)
    return np.where(z >= 0.0, 1.0 / (1.0 + np.exp(-np.clip(z, -500, 500))),
                    np.exp(np.clip(z, -500, 500)) / (1.0 + np.exp(np.clip(z, -500, 500))))

sig_deriv = lambda z: sigmoid_safe(z) * (1.0 - sigmoid_safe(z))

# 1. Exact Derivative Maximum Check at z = 0 and Saturation Drop
assert abs(sig_deriv(0.0) - 0.25) < 1e-12
assert sig_deriv(6.0) < 0.003

# 2. Prove 10-Layer Hidden Chain Vanishes <= 0.25^10 ~ 9.5e-7!
chain_max_10 = 0.25 ** 10
assert chain_max_10 < 1e-6

# 3. Confidently Wrong Saturation Test: z = +6.0 (p=0.9975), True y = 0.0!
z_bad, y_true = 6.0, 0.0
p_bad = float(sigmoid_safe(z_bad))
grad_mse = (p_bad - y_true) * p_bad * (1.0 - p_bad)  # d(0.5*(p-y)^2)/dz -> ~0.00246!
grad_bce = (p_bad - y_true)                           # d(BCE)/dz -> +0.99753 (cancels p(1-p)!)
speedup = grad_bce / grad_mse
assert speedup > 400.0

# 4. Symmetry Identity sigma(-z) == 1 - sigma(z)
zs = np.array([-3.2, -1.0, 0.0, 2.5])
assert np.allclose(sigmoid_safe(-zs), 1.0 - sigmoid_safe(zs))

print(f"Sigmoid Peak Slope at z=0: {sig_deriv(0.0):.2f} | 10-Layer Max Gradient Ratio = {chain_max_10:.2e}")
print(f"Confidently Wrong z=+6, y=0: MSE Grad={grad_mse:.5f} vs BCE Grad={grad_bce:.5f} ({speedup:.1f}x Faster!) | PASS")
