import numpy as np

# Pure NumPy Lab: Topic 8 - Worked Example 1 Exact 1-1-1 Forward & Backward Verification
x, y = 2.0, 1.0
w1, b1 = 0.5, 0.0
w2, b2 = 1.5, 0.5

def fwd_loss(w1_, b1_, w2_, b2_):
    z1 = w1_ * x + b1_
    a1 = max(0.0, z1)         # ReLU
    y_hat = w2_ * a1 + b2_    # Linear output
    L = 0.5 * (y_hat - y) ** 2
    return L, (z1, a1, y_hat)

# 1. Analytical Hand-Trace Equations
L, (z1, a1, y_hat) = fwd_loss(w1, b1, w2, b2)
assert np.isclose(z1, 1.0) and np.isclose(a1, 1.0) and np.isclose(y_hat, 2.0) and np.isclose(L, 0.5)

delta2 = y_hat - y                         # +1.0
dw2 = delta2 * a1                          # +1.0
db2 = delta2 * 1.0                         # +1.0
da1 = delta2 * w2                          # +1.5
relu_grad = 1.0 if z1 > 0.0 else 0.0       # +1.0
delta1 = da1 * relu_grad                   # +1.5
dw1 = delta1 * x                           # +3.0
db1 = delta1 * 1.0                         # +1.5

# 2. Verify Every Single Hand Derivative via Centered Finite Differences!
eps = 1e-6
g_w1 = (fwd_loss(w1 + eps, b1, w2, b2)[0] - fwd_loss(w1 - eps, b1, w2, b2)[0]) / (2 * eps)
g_b1 = (fwd_loss(w1, b1 + eps, w2, b2)[0] - fwd_loss(w1, b1 - eps, w2, b2)[0]) / (2 * eps)
g_w2 = (fwd_loss(w1, b1, w2 + eps, b2)[0] - fwd_loss(w1, b1, w2 - eps, b2)[0]) / (2 * eps)
g_b2 = (fwd_loss(w1, b1, w2, b2 + eps)[0] - fwd_loss(w1, b1, w2, b2 - eps)[0]) / (2 * eps)

assert np.isclose(dw1, g_w1, atol=1e-10) and np.isclose(dw1, 3.0)
assert np.isclose(db1, g_b1, atol=1e-10) and np.isclose(db1, 1.5)
assert np.isclose(dw2, g_w2, atol=1e-10) and np.isclose(dw2, 1.0)
assert np.isclose(db2, g_b2, atol=1e-10) and np.isclose(db2, 1.0)

print(f"Worked Ex 1 Forward: z1={z1}, a1={a1}, y_hat={y_hat}, L={L}")
print(f"Backward Grads EXACT (<1e-10 vs FD): delta2={delta2}, dW2={dw2}, db2={db2}, delta1={delta1}, dW1={dw1}, db1={db1} | PASS")
