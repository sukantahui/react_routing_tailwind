import numpy as np

# Topic 3 Lab: Proving tanh(z)==2*sigma(2z)-1, Derivative Profile, & RNN 50-Step Bounded Stability!
sigmoid = lambda x: 1.0 / (1.0 + np.exp(-np.clip(x, -50, 50)))
zs = np.linspace(-4.0, 4.0, 9)

# 1. Exact Algebraic Identity Check
assert np.allclose(np.tanh(zs), 2.0 * sigmoid(2.0 * zs) - 1.0, atol=1e-12)

# 2. Derivative Peak 1.0 at z=0 vs Tighter Tail Saturation at z=4 (0.00134 < Sigmoid 0.01766!)
tanh_d = lambda z: 1.0 - (np.tanh(z) ** 2)
sig_d = lambda z: sigmoid(z) * (1.0 - sigmoid(z))
assert abs(tanh_d(0.0) - 1.0) < 1e-12
assert tanh_d(4.0) < 0.002 and sig_d(4.0) > 0.015

# 3. RNN Stability Over T=50 Time Steps (Eigenvalue > 1.0 -> Unclipped ReLU explodes, Tanh stays cleanly bounded!)
rng = np.random.default_rng(733)
W_rec = np.array([[1.12, 0.06], [0.04, 1.10]])  # Spectral radius ~1.16!
h_relu = np.array([0.5, 0.5])
h_tanh = np.array([0.5, 0.5])
for _ in range(50):
    h_relu = np.maximum(0.0, W_rec @ h_relu)
    h_tanh = np.tanh(W_rec @ h_tanh)

norm_relu = float(np.linalg.norm(h_relu))
norm_tanh = float(np.linalg.norm(h_tanh))
assert norm_relu > 500.0 and norm_tanh < np.sqrt(2.0)

print(f"Identity tanh == 2*sigma(2z)-1 Max Diff = {np.max(np.abs(np.tanh(zs) - (2*sigmoid(2*zs)-1))):.1e}")
print(f"Slope at z=0: Tanh={tanh_d(0.0):.2f} vs Sigmoid={sig_d(0.0):.2f} | z=4: Tanh={tanh_d(4.0):.5f} < Sigmoid={sig_d(4.0):.5f}")
print(f"50-Step Unstable W_rec State Norm: Unbounded ReLU={norm_relu:.1f} vs Bounded Tanh={norm_tanh:.3f} | PASS")
