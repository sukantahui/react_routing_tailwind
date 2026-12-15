import numpy as np

# Topic 4 Lab: Proving 20-Layer He Init Variance Preservation vs Xavier Collapse + Dying ReLU Lockup!
rng = np.random.default_rng(734)

# 1. Forward Signal Survival Over 20 Layers (Width 256): Xavier (1/n) vs He (2/n)
def forward_20_layers(scale_factor):
    h = rng.normal(0, 1.0, size=(128, 256))
    for _ in range(20):
        W = rng.normal(0, np.sqrt(scale_factor / 256.0), size=(256, 256))
        h = np.maximum(0.0, h @ W)
    return float(np.std(h))

std_xavier = forward_20_layers(1.0)
std_he = forward_20_layers(2.0)
assert std_xavier < 0.01 and 0.30 < std_he < 2.50

# 2. Dying ReLU Trap vs Leaky ReLU Rescue When Weights/Bias Push Negative!
X = rng.normal(size=(64, 4))
y = (X[:, 0] > 0).astype(float)[:, None]

# Simulate neuron initialized or knocked strongly negative (z <= 0 on ALL samples!)
z_neg = X @ np.zeros((4, 8)) - 5.0
relu_act = np.maximum(0.0, z_neg)
relu_grad = (z_neg > 0.0).astype(float)
assert np.all(relu_act == 0.0) and np.all(relu_grad == 0.0)  # Dead forever!

# Leaky ReLU keeps nonzero gradient flow cleanly alive even at z = -5.0!
alpha = 0.05
leaky_act = np.where(z_neg > 0.0, z_neg, alpha * z_neg)
leaky_grad = np.where(z_neg > 0.0, 1.0, alpha)
assert np.all(leaky_grad == 0.05) and float(np.min(np.abs(leaky_act))) > 0.1

print(f"20-Layer ReLU Signal Std: Xavier (1/n) = {std_xavier:.6f} (Vanished!) vs He (2/n) = {std_he:.4f} (Alive!)")
print(f"All-Negative Batch z=-5 -> ReLU Max Grad = {np.max(relu_grad):.2f} (DEAD) vs Leaky ReLU = {np.max(leaky_grad):.2f} (ALIVE) | PASS")
