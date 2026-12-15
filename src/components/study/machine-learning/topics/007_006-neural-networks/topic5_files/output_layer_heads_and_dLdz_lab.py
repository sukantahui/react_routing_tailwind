import numpy as np

# Topic 5 Lab: Output Layer Heads, Shifted Softmax Stability & Exact Canonical Gradient dL/dz == y_hat - y!
# 1. Naive vs Shifted Softmax Overflow Safety at Large Logits z = [1000, 1001, 999]
z_huge = np.array([1000.0, 1001.0, 999.0])
def safe_softmax(z):
    z_shift = z - np.max(z)
    ex = np.exp(z_shift)
    return ex / np.sum(ex)

p_sm = safe_softmax(z_huge)
assert np.isfinite(p_sm).all() and np.isclose(np.sum(p_sm), 1.0, atol=1e-12)
assert np.argmax(p_sm) == 1  # Exact class preserved cleanly!

# 2. Regression Clamp Wall: Target y = 2.5 cannot ever be reached by Sigmoid <= 1.0!
y_reg = 2.5
p_max_sig = 1.0 / (1.0 + np.exp(-20.0))  # ~ 0.999999998
assert abs(y_reg - p_max_sig) > 1.49     # Minimum unavoidable error wall!

# 3. Finite-Difference Verification of Unified Residual dL/dz == (pred - y) for Sigmoid+BCE & Softmax+CE!
eps = 1e-6
# (A) Binary Sigmoid + BCE
z_bin, y_bin = 0.7, 1.0
bce = lambda z: float(-y_bin * np.log(1/(1+np.exp(-z))) - (1 - y_bin) * np.log(1 - 1/(1+np.exp(-z))))
g_num_bin = (bce(z_bin + eps) - bce(z_bin - eps)) / (2 * eps)
g_ana_bin = (1.0 / (1.0 + np.exp(-z_bin))) - y_bin
assert np.isclose(g_num_bin, g_ana_bin, atol=1e-8)

# (B) Softmax + Categorical Cross-Entropy
z_mc = np.array([1.2, -0.4, 0.8])
y_mc = np.array([0.0, 0.0, 1.0])
ce = lambda z: float(-np.sum(y_mc * np.log(safe_softmax(z))))
g_num_mc = np.array([(ce(z_mc + eps*np.eye(3)[k]) - ce(z_mc - eps*np.eye(3)[k]))/(2*eps) for k in range(3)])
g_ana_mc = safe_softmax(z_mc) - y_mc
assert np.allclose(g_num_mc, g_ana_mc, atol=1e-8)

print(f"Safe Softmax(1000..1001) Sum={np.sum(p_sm):.1f} | dL/dz-(p-y) Max Err: Bin={abs(g_num_bin-g_ana_bin):.1e}, Softmax={np.max(np.abs(g_num_mc-g_ana_mc)):.1e} | PASS")
