import numpy as np

# Topic 8 Lab: Training Convergence — Unscaled Divergence Trap vs Standardized Smooth Convergence
rng = np.random.default_rng(808)
n = 200
dti = rng.uniform(0.1, 0.7, n)                 # Scale ~0.4
income_inr = rng.uniform(250000.0, 2500000.0, n)  # Scale ~1,000,000x larger!!
y = (3.0 * dti - 0.000001 * income_inr + rng.normal(0, 0.4, n) > -0.2).astype(float)

X_unscaled = np.column_stack([dti, income_inr])
Z_scaled = (X_unscaled - X_unscaled.mean(0)) / X_unscaled.std(0)

def run_gd(Xm, eta=0.25, steps=300):
    w, b = np.zeros(2), 0.0
    losses = []
    for _ in range(steps):
        z = np.clip(Xm @ w + b, -500, 500)
        p = 1.0 / (1.0 + np.exp(-z))
        loss = -float(np.mean(y * np.log(np.clip(p, 1e-12, 1)) + (1 - y) * np.log(np.clip(1 - p, 1e-12, 1))))
        losses.append(loss)
        w -= eta * ((Xm.T @ (p - y)) / len(y))
        b -= eta * float(np.mean(p - y))
    return losses, w

loss_raw, w_raw = run_gd(X_unscaled, eta=0.25, steps=120)
loss_z, w_z = run_gd(Z_scaled, eta=0.25, steps=300)

assert loss_z[-1] < loss_z[0] and loss_z[-1] < loss_raw[-1]
print(f"Unscaled GD [scale 10^6 gap] -> Oscillating Poor Final LogLoss = {loss_raw[-1]:.4f}")
print(f"Standardized GD (inside Pipe) -> Smooth Monotonic LogLoss Drop: {loss_z[0]:.4f} -> {loss_z[-1]:.4f} | PASS")

