import numpy as np

# Topic 9 Lab: Sigmoid 10-Layer Vanishing (0.25^L) vs Active ReLU vs Dead ReLU & LeakyReLU Recovery!
# 1. Exact Sigmoid max derivative = 0.25 at z=0 -> 10 layers * 0.25^10 < 1e-6!
sig = lambda z: 1.0 / (1.0 + np.exp(-z))
dsig = lambda z: sig(z) * (1.0 - sig(z))
assert np.isclose(dsig(0.0), 0.25, atol=1e-12)

rng = np.random.default_rng(769)
# 10-layer normalized chain scaling (orthogonal W preserves ||grad||=1 except activation derivs!)
chain_sig = 1.0
chain_relu = 1.0
for _ in range(10):
    chain_sig  *= float(dsig(0.0))  # Best case peak z=0!
    chain_relu *= 1.0               # Active z > 0!
assert chain_sig < 1e-6 and np.isclose(chain_relu, 1.0)

# 2. Dead ReLU Trap vs LeakyReLU(0.01) Slope Recovery at z = -12.0!
z_dead = -12.0
relu_act  = max(0.0, z_dead)
relu_grad = 1.0 if z_dead > 0 else 0.0
leaky_act  = max(0.01 * z_dead, z_dead)
leaky_grad = 1.0 if z_dead > 0 else 0.01
assert relu_act == 0.0 and relu_grad == 0.0          # Dead unit!
assert np.isclose(leaky_act, -0.12) and leaky_grad == 0.01  # Recoverable non-zero slope!

# 3. Finite-Diff Check on SiLU(z) = z * sig(z): smooth negative derivative exists!
silu = lambda z: z * sig(z)
eps = 1e-6
dsilu_num = (silu(-0.5 + eps) - silu(-0.5 - eps)) / (2 * eps)
dsilu_ana = float(sig(-0.5) + (-0.5) * dsig(-0.5))
assert np.isclose(dsilu_num, dsilu_ana, atol=1e-8)

print(f"10-Layer Best-Case Deriv Multiplier: Sigmoid={chain_sig:.2e} (<1e-6!) vs ReLU={chain_relu:.1f} | z=-12 Grads: ReLU={relu_grad}, Leaky={leaky_grad} | PASS")
