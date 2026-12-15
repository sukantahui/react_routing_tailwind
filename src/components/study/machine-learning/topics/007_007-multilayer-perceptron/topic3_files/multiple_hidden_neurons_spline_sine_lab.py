import numpy as np

# Topic 3 Lab: Multiple Hidden Neurons Approximating Smooth sin(x) (H=2 -> 6 -> 32) + Zaslavsky Count!
rng = np.random.default_rng(7733)
x = np.linspace(-np.pi, np.pi, 160)[:, None]
y = np.sin(x)  # Nonlinear wave target on [-pi, +pi]!

relu = lambda z: np.maximum(0.0, z)

def fit_sine_mlp(H_width, steps=2000, lr=0.04):
    r = np.random.default_rng(100 + H_width)
    W1 = r.normal(0, np.sqrt(2.0 / 1.0), (1, H_width))
    b1 = np.linspace(-np.pi, np.pi, H_width) * (-np.sign(W1.ravel()))  # Spread hinge knots across [-pi, +pi]!
    W2 = r.normal(0, np.sqrt(1.0 / H_width), (H_width, 1))
    b2 = 0.0
    v1, vb1, v2, vb2 = np.zeros_like(W1), np.zeros_like(b1), np.zeros_like(W2), 0.0
    N = len(x)
    for _ in range(steps):
        Z1 = x @ W1 + b1
        A1 = relu(Z1)
        y_hat = A1 @ W2 + b2
        dZ2 = (y_hat - y) / N
        dW2 = A1.T @ dZ2; db2 = float(np.sum(dZ2))
        dZ1 = (dZ2 @ W2.T) * (Z1 > 0)
        dW1 = x.T @ dZ1; db1 = dZ1.sum(axis=0)
        v2 = 0.9 * v2 + dW2; vb2 = 0.9 * vb2 + db2
        v1 = 0.9 * v1 + dW1; vb1 = 0.9 * vb1 + db1
        W2 -= lr * v2; b2 -= lr * vb2
        W1 -= lr * v1; b1 -= lr * vb1
    pred = relu(x @ W1 + b1) @ W2 + b2
    return float(np.mean((pred - y) ** 2))

mse_h2  = fit_sine_mlp(2)
mse_h6  = fit_sine_mlp(6)
mse_h32 = fit_sine_mlp(32)

assert mse_h2 > 0.02 and mse_h6 < mse_h2 * 0.25 and mse_h32 < 0.001

# Zaslavsky 2D Polytope Regions Check: 1 + H + H*(H-1)//2
regions_h2  = 1 + 2 + 2 * 1 // 2    # 4 regions (XOR minimum!)
regions_h10 = 1 + 10 + 10 * 9 // 2  # 56 regions!
assert regions_h2 == 4 and regions_h10 == 56

print(f"sin(x) MSE: H=2 ({mse_h2:.4f}) -> H=6 ({mse_h6:.4f}) -> H=32 ({mse_h32:.5f}) | 2D Polytope Regions H=10 -> {regions_h10} | PASS")
