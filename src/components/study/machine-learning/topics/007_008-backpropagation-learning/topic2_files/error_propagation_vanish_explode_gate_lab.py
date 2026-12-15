import numpy as np

# Topic 2 Lab: 14-Layer Reverse Error Propagation Audit (Vanish vs He Balanced vs Explode) + ReLU/Dropout Gate!
rng = np.random.default_rng(782)
relu = lambda z: np.maximum(0.0, z)

def backprop_14_norm(mult):
    B, H = 64, 64
    X = rng.normal(0, 1.0, (B, H))
    Ws = [rng.normal(0, mult * np.sqrt(2.0 / H), (H, H)) for _ in range(14)]
    Zs = []
    A = X
    for W in Ws:
        Z = A @ W
        Zs.append(Z)
        A = relu(Z)
    # Propagate unit error delta^(14) back strictly to Layer 1!
    delta = np.ones_like(A) / B
    for l in range(13, -1, -1):
        delta = delta * (Zs[l] > 0)
        if l > 0:
            delta = delta @ Ws[l].T
    return float(np.linalg.norm(delta))

norm_vanish  = backprop_14_norm(0.45)
norm_he      = backprop_14_norm(1.00)
norm_explode = backprop_14_norm(1.85)

assert norm_vanish < 1e-3
assert 0.02 < norm_he < 2.0
assert norm_explode > 500.0

# 2. Exact ReLU & Dropout Backward Masking Verification
dA_in = np.array([[12.5, -4.0, 6.0]])
Z_fwd = np.array([[-0.4,  2.1, 0.0]])  # idx 0 negative, idx 1 > 0, idx 2 at hinge 0 -> passes idx 1 ONLY!
delta_gated = dA_in * (Z_fwd > 0)
assert np.allclose(delta_gated, [[0.0, -4.0, 0.0]], atol=1e-12)

print(f"14-Layer L1 Error Norm: Vanish={norm_vanish:.2e} | He={norm_he:.3f} | Explode={norm_explode:.1e} | ReLU Gate={delta_gated[0]} | PASS")
