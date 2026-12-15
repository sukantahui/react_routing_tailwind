import numpy as np

# Topic 10 Lab: Pure-NumPy Auto-Verifier for Practice Problems P1..P6!
# P1 & P2: 2-Layer ReLU MLP Forward + Analytical vs Finite-Diff Gradient Check!
x = np.array([[1.0, 0.0]])               # Shape (1, 2)
W1 = np.array([[1.0, -2.0], [1.0, 1.0]]) # Columns = Neuron 1 [1,1], Neuron 2 [-2,1]
b1 = np.array([[-0.5, 0.5]])
W2 = np.array([[2.0], [-1.5]])
b2 = np.array([[0.0]])
y = np.array([[0.0]])

sigmoid = lambda z: 1.0 / (1.0 + np.exp(-z))
def fwd_loss(W1_, b1_, W2_, b2_):
    z1 = x @ W1_ + b1_
    h1 = np.maximum(0.0, z1)
    z2 = h1 @ W2_ + b2_
    p = sigmoid(z2)
    loss = float((-(y * np.log(p) + (1.0 - y) * np.log(1.0 - p))).item())
    return loss, z1, h1, float(p.item())

loss0, z1, h1, p = fwd_loss(W1, b1, W2, b2)
assert np.allclose(z1, [[0.5, -1.5]]) and np.allclose(h1, [[0.5, 0.0]])
assert abs(p - sigmoid(1.0)) < 1e-12

# Analytical Gradients P2
dz2 = np.array([[p - float(y.item())]])
dW2 = h1.T @ dz2
dh1 = dz2 @ W2.T
dz1 = dh1 * (z1 > 0.0)
dW1 = x.T @ dz1

# Numerical Central-Diff Verification!
eps = 1e-6
dW1_fd = np.zeros_like(W1)
for r in range(2):
    for c in range(2):
        Wp, Wm = W1.copy(), W1.copy()
        Wp[r, c] += eps; Wm[r, c] -= eps
        dW1_fd[r, c] = (fwd_loss(Wp, b1, W2, b2)[0] - fwd_loss(Wm, b1, W2, b2)[0]) / (2 * eps)

assert np.allclose(dW1, dW1_fd, atol=1e-8)
assert abs(dW1[0, 0] - 2.0 * sigmoid(1.0)) < 1e-6 and np.all(dW1[:, 1] == 0.0) and np.all(dW1[1, :] == 0.0)

# P3: 4-Class Shifted Softmax [503, 501, 500, 501], true index = 1
z4 = np.array([503.0, 501.0, 500.0, 501.0])
z4s = z4 - np.max(z4)
p4 = np.exp(z4s) / np.sum(np.exp(z4s))
g4 = p4 - np.array([0.0, 1.0, 0.0, 0.0])
assert np.allclose(p4, [0.75729, 0.10249, 0.03770, 0.10249], atol=1e-4) and abs(np.sum(g4)) < 1e-12

# P5 & P6: Kaiming He Std & 6-Layer Vanish Audit
he_std = float(np.sqrt(2.0 / 512.0))
vanish_6 = 0.20 ** 6
assert abs(he_std - 0.0625) < 1e-12 and abs(vanish_6 - 6.4e-5) < 1e-10

print(f"P1 p={p:.4f} | P2 Exact Sparse dW1[0,0]={dW1[0,0]:.4f} (FD Diff={np.max(np.abs(dW1-dW1_fd)):.1e})")
print(f"P3 Shifted P={np.round(p4,4)} | P5 He Std={he_std:.4f} | P6 6-Layer Shrink={vanish_6:.1e} | PASS")
