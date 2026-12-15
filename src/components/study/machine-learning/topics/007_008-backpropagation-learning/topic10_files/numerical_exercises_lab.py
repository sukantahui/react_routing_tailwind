import numpy as np

# Pure NumPy Lab: Topic 10 - Exercises A (Sigmoid+BCE), B (Dead ReLU), C (Batch 2-2-1 Matrix)
eps = 1e-6
sig = lambda z: 1.0 / (1.0 + np.exp(-z))

# --- Exercise A: Sigmoid Hidden + Sigmoid BCE (x=1, w1=0, b1=0, w2=2, b2=-1, y=1) ---
def loss_exA(w1, b1, w2, b2):
    z1 = w1 * 1.0 + b1; a1 = sig(z1)
    z2 = w2 * a1 + b2; p = sig(z2)
    return -np.log(p)  # y=1 BCE

a1 = sig(0.0); yh = sig(0.0)
d2 = yh - 1.0                         # -0.5
dw2_A = d2 * a1; db2_A = d2           # -0.25, -0.5
d1_A = (d2 * 2.0) * (a1 * (1 - a1))   # -0.25
dw1_A = d1_A * 1.0; db1_A = d1_A      # -0.25, -0.25
assert np.isclose(dw2_A, -0.25) and np.isclose(d1_A, -0.25)
assert np.isclose(dw1_A, (loss_exA(eps, 0, 2, -1) - loss_exA(-eps, 0, 2, -1)) / (2 * eps), atol=1e-9)

# Verify Step 1 eta=0.5 Loss drop in Ex A
L_A0 = loss_exA(0, 0, 2, -1)
L_A1 = loss_exA(0 - 0.5*dw1_A, 0 - 0.5*db1_A, 2 - 0.5*dw2_A, -1 - 0.5*db2_A)
assert np.isclose(L_A0, np.log(2)) and L_A1 < 0.50

# --- Exercise B: Dead ReLU (x=2, w1=-1, b1=0.5, w2=3, b2=1, y=2, Half-MSE) ---
def loss_exB(w1, b1, w2, b2):
    a1 = max(0.0, w1 * 2.0 + b1)
    yh = w2 * a1 + b2
    return 0.5 * (yh - 2.0) ** 2

g_w1_B = (loss_exB(-1+eps, 0.5, 3, 1) - loss_exB(-1-eps, 0.5, 3, 1)) / (2*eps)
g_w2_B = (loss_exB(-1, 0.5, 3+eps, 1) - loss_exB(-1, 0.5, 3-eps, 1)) / (2*eps)
g_b2_B = (loss_exB(-1, 0.5, 3, 1+eps) - loss_exB(-1, 0.5, 3, 1-eps)) / (2*eps)
assert np.isclose(g_w1_B, 0.0) and np.isclose(g_w2_B, 0.0) and np.isclose(g_b2_B, -1.0)

# --- Exercise C: Batch Matrix (B=2, 2-2-1 ReLU Half-MSE) ---
Xc = np.eye(2)
W1c = np.array([[1.0, 0.0], [0.0, -1.0]]); b1c = np.zeros((1, 2))
W2c = np.array([[2.0], [1.0]]); b2c = np.zeros((1, 1))
Yc = np.array([[1.0], [1.0]])

Z1c = Xc @ W1c + b1c
A1c = np.maximum(0.0, Z1c)
Yhc = A1c @ W2c + b2c  # [[2.0], [0.0]]
dZ2c = (Yhc - Yc) / 2.0  # [[+0.5], [-0.5]]
dW2c = A1c.T @ dZ2c; db2c = dZ2c.sum(0, keepdims=True)
dZ1c = (dZ2c @ W2c.T) * (Z1c > 0)
dW1c = Xc.T @ dZ1c; db1c = dZ1c.sum(0, keepdims=True)

assert np.allclose(dW2c, [[0.5], [0.0]])
assert np.allclose(db2c, [[0.0]])
assert np.allclose(dW1c, [[1.0, 0.0], [0.0, 0.0]])
assert np.allclose(db1c, [[1.0, 0.0]])

print(f"Ex A Sigmoid+BCE: L {L_A0:.4f}->{L_A1:.4f}, d1=-0.25 PASS | Ex B Dead ReLU: db2=-1.0, rest=0 PASS | Ex C Batch dW1=[[1,0],[0,0]] PASS")
