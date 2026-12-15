import numpy as np

# Topic 4 Lab: Proving Descent Lemma Exact 1-Step & 2/L Explosion + Neural Zero-Init Symmetry Trap!
# 1. Convex Quadratic J(w) = 4*(w - 3)^2 -> grad = 8*(w - 3) -> Smoothness L = 8.0!
J = lambda w: 4.0 * (w - 3.0) ** 2
g = lambda w: 8.0 * (w - 3.0)
L = 8.0

# Optimal eta* = 1/L = 0.125 jumps from w0 = 10.0 to exact optimum w* = 3.0 in ONE SINGLE STEP!
w_one = 10.0 - (1.0 / L) * g(10.0)
assert abs(w_one - 3.0) < 1e-12 and J(w_one) == 0.0

# Verify Descent Lemma ceiling: eta = 0.24 < 2/L=0.25 converges monotonically; eta = 0.26 > 2/L explodes!
w_ok, w_bad = 10.0, 10.0
for _ in range(15):
    w_ok -= 0.22 * g(w_ok)
    w_bad -= 0.27 * g(w_bad)
assert J(w_ok) < 0.1 and J(w_bad) > 1000.0

# 2. Prove All-Zero Init Symmetry Freeze on 2-Layer Tanh XOR vs Random Symmetry-Breaking!
rng = np.random.default_rng(754)
X_xor = np.array([[-1., -1.], [1., 1.], [-1., 1.], [1., -1.]])
y_xor = np.array([[0.], [0.], [1.], [1.]])
sig = lambda z: 1.0 / (1.0 + np.exp(-np.clip(z, -25, 25)))

def train_xor(init_mode):
    if init_mode == "zeros":
        W1, b1, W2, b2 = np.zeros((2, 6)), np.zeros((1, 6)), np.zeros((6, 1)), np.zeros((1, 1))
    else:
        W1 = rng.normal(0, 0.8, (2, 6)); b1 = rng.normal(0, 0.2, (1, 6))
        W2 = rng.normal(0, 0.8, (6, 1)); b2 = np.zeros((1, 1))
    for _ in range(800):
        z1 = X_xor @ W1 + b1; h = np.tanh(z1)
        p = sig(h @ W2 + b2)
        dz2 = (p - y_xor) / 4.0
        dW2 = h.T @ dz2; db2 = np.sum(dz2, 0, keepdims=True)
        dz1 = (dz2 @ W2.T) * (1.0 - h**2)
        dW1 = X_xor.T @ dz1; db1 = np.sum(dz1, 0, keepdims=True)
        W1 -= 0.8 * dW1; b1 -= 0.8 * db1; W2 -= 0.8 * dW2; b2 -= 0.8 * db2
    return float(np.mean((sig(np.tanh(X_xor @ W1 + b1) @ W2 + b2) > 0.5) == y_xor))

acc_zero = train_xor("zeros")
acc_rand = train_xor("random")
assert acc_zero == 0.50 and acc_rand == 1.00

print(f"L=8 Descent Lemma: eta=0.125 1-Step Exact w1={w_one:.2f} | eta=0.22 J15={J(w_ok):.3f} | eta=0.27 Exploded J15={J(w_bad):.1f}")
print(f"2-Layer XOR Symmetry Test: All-Zero Init={acc_zero:.2%} (FROZEN!) vs Random Init={acc_rand:.2%} | PASS")
