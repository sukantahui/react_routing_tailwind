import numpy as np

# Topic 2 Lab: Pure-NumPy 3-Layer MLP + Exact Central Finite-Difference Gradient Check (Relative Error < 1e-7!)
rng = np.random.default_rng(2026)
X = rng.normal(0, 1.0, size=(24, 4))
# Non-linear target rule: circle + interaction
y = ((X[:, 0]**2 + X[:, 1]**2 + 0.5*X[:, 2]*X[:, 3]) > 2.0).astype(float)[:, None]

# Use smooth Tanh in grad check (continuous derivative everywhere -> avoids kinks at z=0 in finite-diff!):
# He/Xavier Init:
W1 = rng.normal(0, np.sqrt(1.0 / 4), (4, 8));  b1 = np.zeros((1, 8))
W2 = rng.normal(0, np.sqrt(1.0 / 8), (8, 5));  b2 = np.zeros((1, 5))
W3 = rng.normal(0, np.sqrt(1.0 / 5), (5, 1));  b3 = np.zeros((1, 1))
sigmoid = lambda z: 1.0 / (1.0 + np.exp(-np.clip(z, -30.0, 30.0)))

def forward_loss_and_grads(X, y, W1, b1, W2, b2, W3, b3):
    N = len(X)
    z1 = X @ W1 + b1; a1 = np.tanh(z1)
    z2 = a1 @ W2 + b2; a2 = np.tanh(z2)
    z3 = a2 @ W3 + b3; p = sigmoid(z3)
    loss = -float(np.mean(y * np.log(p + 1e-12) + (1.0 - y) * np.log(1.0 - p + 1e-12)))
    # Exact analytical backprop chain rule:
    dz3 = (p - y) / N
    dW3 = a2.T @ dz3; db3 = np.sum(dz3, axis=0, keepdims=True)
    dz2 = (dz3 @ W3.T) * (1.0 - a2 ** 2)
    dW2 = a1.T @ dz2; db2 = np.sum(dz2, axis=0, keepdims=True)
    dz1 = (dz2 @ W2.T) * (1.0 - a1 ** 2)
    dW1 = X.T @ dz1;  db1 = np.sum(dz1, axis=0, keepdims=True)
    return loss, [dW1, db1, dW2, db2, dW3, db3]

loss0, grads = forward_loss_and_grads(X, y, W1, b1, W2, b2, W3, b3)

# Verify ALL gradients numerically via central differences (L(w + eps) - L(w - eps)) / (2 * eps)!
eps = 1e-5
params = [W1, b1, W2, b2, W3, b3]
max_rel_err = 0.0
for P, G in zip(params, grads):
    it = np.nditer(P, flags=['multi_index'], op_flags=['readwrite'])
    while not it.finished:
        ix = it.multi_index
        orig = P[ix]
        P[ix] = orig + eps; lp, _ = forward_loss_and_grads(X, y, W1, b1, W2, b2, W3, b3)
        P[ix] = orig - eps; lm, _ = forward_loss_and_grads(X, y, W1, b1, W2, b2, W3, b3)
        P[ix] = orig
        num_g = (lp - lm) / (2.0 * eps)
        ana_g = G[ix]
        rel = abs(num_g - ana_g) / max(1e-8, abs(num_g) + abs(ana_g))
        max_rel_err = max(max_rel_err, rel)
        it.iternext()

assert max_rel_err < 1e-7

# Run 800 gradient steps cleanly & verify convergence!
for _ in range(800):
    _, g_list = forward_loss_and_grads(X, y, W1, b1, W2, b2, W3, b3)
    for P, G in zip(params, g_list):
        P -= 0.4 * G
loss_end, _ = forward_loss_and_grads(X, y, W1, b1, W2, b2, W3, b3)
assert loss_end < 0.08

param_count = sum(p.size for p in params)
print(f"Network Params (4->8->5->1) = {param_count} | Central-Diff Max Rel Error = {max_rel_err:.2e} (<1e-7 EXACT!)")
print(f"Training Loss Converged: {loss0:.4f} -> {loss_end:.4f} | PASS")
