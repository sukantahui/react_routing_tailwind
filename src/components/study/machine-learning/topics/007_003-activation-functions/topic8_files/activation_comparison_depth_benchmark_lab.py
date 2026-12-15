import numpy as np
import time

# Topic 8 Lab: 10-Layer Gradient Survival Audit (Sigmoid vs Tanh vs ReLU) + 2nd-Deriv PINN Check!
rng = np.random.default_rng(738)
X = rng.normal(0, 1.0, size=(32, 64))
W_list = [rng.normal(0, 1.0, size=(64, 64)) for _ in range(10)]

def layer1_grad_norm(act_name, scale):
    h = X.copy()
    caches = []
    for W_base in W_list:
        W = W_base * np.sqrt(scale / 64.0)
        z = h @ W
        if act_name == "sigmoid":
            a = 1.0 / (1.0 + np.exp(-np.clip(z, -30, 30)))
            da = a * (1.0 - a)
        elif act_name == "tanh":
            a = np.tanh(z)
            da = 1.0 - a ** 2
        else:  # relu
            a = np.maximum(0.0, z)
            da = (z > 0.0).astype(float)
        caches.append((W, da))
        h = a
    # Backpropagate unit downstream gradient dy = 1/sqrt(64) straight back to Layer 1!
    g = np.ones_like(h) / np.sqrt(64.0)
    for W, da in reversed(caches):
        dz = g * da
        g = dz @ W.T
    return float(np.linalg.norm(g))

g_sig = layer1_grad_norm("sigmoid", 1.0)
g_tanh = layer1_grad_norm("tanh", 1.0)
g_relu = layer1_grad_norm("relu", 2.0)  # Paired cleanly with He 2/n!
assert g_sig < 1e-4 and g_relu > g_sig * 100.0

# Verify 2nd Derivative PINN Check: d2/dz2 ReLU(z=2) == 0 vs d2/dz2 tanh(z=0.5) != 0
h_eps = 1e-4
relu_2nd = (max(0, 2+h_eps) - 2*max(0, 2) + max(0, 2-h_eps)) / (h_eps**2)
tanh_2nd = (np.tanh(0.5+h_eps) - 2*np.tanh(0.5) + np.tanh(0.5-h_eps)) / (h_eps**2)
assert abs(relu_2nd) < 1e-6 and abs(tanh_2nd) > 0.5

print(f"10-Layer Backprop Layer-1 Grad Norm: Sigmoid={g_sig:.2e} | Tanh={g_tanh:.4f} | ReLU={g_relu:.4f}")
print(f"PINN 2nd-Deriv Audit: ReLU''(2)={relu_2nd:.1f} vs Tanh''(0.5)={tanh_2nd:.4f} | PASS")
