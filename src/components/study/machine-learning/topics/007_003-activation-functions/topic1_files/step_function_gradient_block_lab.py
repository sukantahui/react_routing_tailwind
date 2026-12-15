import numpy as np

# Topic 1 Lab: Proving Step Freezes Backprop (Delta W == 0.0) vs Smooth Approximation / STE!
step_unipolar = lambda z: (z >= 0.0).astype(float)
step_bipolar = lambda z: np.where(z >= 0.0, 1.0, -1.0)
assert np.array_equal(step_unipolar(np.array([-2.0, -0.001, 0.0, 3.5])), [0.0, 0.0, 1.0, 1.0])
assert np.array_equal(step_bipolar(np.array([-0.5, 0.0, 0.5])), [-1.0, 1.0, 1.0])

# Show Exact Backprop Deadlock using True Derivative H'(z) = 0 everywhere != 0!
rng = np.random.default_rng(731)
X = rng.normal(size=(40, 2))
y = ((X[:, 0] * X[:, 1]) > 0).astype(float)[:, None]

W1_step = rng.normal(0, 0.5, (2, 8))
W2_step = rng.normal(0, 0.5, (8, 1))
W1_initial = W1_step.copy()

for _ in range(200):
    z1 = X @ W1_step
    h1 = step_unipolar(z1)
    z2 = h1 @ W2_step
    p = 1.0 / (1.0 + np.exp(-np.clip(z2, -25, 25)))
    dz2 = (p - y) / len(X)
    # True Step derivative H'(z1) == 0 everywhere (away from exact measure-zero 0.0)!
    h_prime = np.where(z1 == 0.0, 0.0, 0.0)
    dz1 = (dz2 @ W2_step.T) * h_prime
    W1_step -= 0.5 * (X.T @ dz1)

hidden_delta = float(np.max(np.abs(W1_step - W1_initial)))
assert hidden_delta == 0.0  # 100% Frozen Hidden Layer!

# Compare Smooth Sigmoid Approximation Scaling sigma(k * z) -> Approaches Step as steepness k grows!
xs = np.array([-1.0, 1.0])
approx_k20 = 1.0 / (1.0 + np.exp(-20.0 * xs))
assert approx_k20[0] < 1e-8 and approx_k20[1] > 1.0 - 1e-8

print(f"Step Backprop Hidden Weight Movement Across 200 Epochs = {hidden_delta:.6f} (TOTALLY FROZEN!)")
print(f"Smooth Steep Sigmoid(20*z) at [-1, +1] = {np.round(approx_k20, 8)} (Approaches Step!) | PASS")
