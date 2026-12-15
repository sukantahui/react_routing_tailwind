import numpy as np

# Topic 6 Lab: Verifying Exact Function & Derivative Codomains + Softplus vs ReLU Variance Head Safety!
z = np.linspace(-12.0, 12.0, 20001)

# 1. Codomain Bounds Audit Across Extremes [-12, +12]
sig = 1.0 / (1.0 + np.exp(-z))
th = np.tanh(z)
rl = np.maximum(0.0, z)
softplus = np.log1p(np.exp(-np.abs(z))) + np.maximum(z, 0.0)
gelu = 0.5 * z * (1.0 + np.tanh(np.sqrt(2.0 / np.pi) * (z + 0.044715 * (z ** 3))))

assert sig.min() > 0.0 and sig.max() < 1.0         # Open (0, 1)
assert th.min() > -1.0 and th.max() < 1.0          # Open (-1, +1)
assert rl.min() == 0.0 and rl.max() == 12.0        # Half-closed [0, +inf)
assert softplus.min() > 0.0                        # Strictly positive (0, +inf) -> safe sigma!
assert -0.18 < gelu.min() < -0.16                  # GELU non-monotonic dip ~ -0.170!

# 2. Prove Affine Sigmoid Mapping Scales Cleanly Into Exact Custom Range [-30, +30]
steering = -30.0 + 60.0 * sig
assert steering.min() > -30.0 and steering.max() < 30.0

# 3. Gaussian NLL Variance Head Audit: ReLU hits sigma=0 -> division by zero! Softplus stays clean!
bad_z = -3.0
sigma_relu = max(0.0, bad_z)
sigma_softplus = float(np.log1p(np.exp(bad_z)))
assert sigma_relu == 0.0 and sigma_softplus > 0.04

print(f"Sigmoid=[{sig.min():.1e}, {sig.max():.6f}] | Tanh=[{th.min():.6f}, {th.max():.6f}]")
print(f"GELU Global Min = {gelu.min():.4f} | Softplus(-3) = {sigma_softplus:.4f} (No Zero Divide!) | PASS")
