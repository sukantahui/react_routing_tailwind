import math
import numpy as np

# Topic 15 Lab: Exact Verification of All 5 Numerical Exercises!

# Drill 1: Logistic Regression Step from w=0, b=0 on (1, 1) and (-2, 0), eta=0.4
x1 = np.array([1.0, -2.0])
y1 = np.array([1.0, 0.0])
z0 = 0.0 * x1 + 0.0
p0 = 1.0 / (1.0 + np.exp(-z0))  # [0.5, 0.5]
bce0 = float(-np.mean(y1 * np.log(p0) + (1.0 - y1) * np.log(1.0 - p0)))
gw_lr = float(np.mean((p0 - y1) * x1))
gb_lr = float(np.mean(p0 - y1))
w_lr_new = 0.0 - 0.4 * gw_lr
b_lr_new = 0.0 - 0.4 * gb_lr
assert np.isclose(gw_lr, -0.75, atol=1e-12) and np.isclose(gb_lr, 0.0, atol=1e-12)
assert np.isclose(w_lr_new, 0.30, atol=1e-12) and np.isclose(b_lr_new, 0.0, atol=1e-12)
p1 = 1.0 / (1.0 + np.exp(-(w_lr_new * x1 + b_lr_new)))
bce1 = float(-np.mean(y1 * np.log(p1) + (1.0 - y1) * np.log(1.0 - p1)))
assert bce1 < bce0 and np.isclose(bce1, 0.49592, atol=1e-4)

# Drill 2: L2 Weight Decay Step: w=5, g=2, lam=0.5, eta=0.1
w_dec = (1.0 - 0.1 * 0.5) * 5.0 - 0.1 * 2.0
assert np.isclose(w_dec, 4.55, atol=1e-12)

# Drill 3: 2-Weight Vectorized MSE/2: X=[[1,2],[2,0]], y=[5,2], w0=[1,1], eta=0.2
X3 = np.array([[1.0, 2.0], [2.0, 0.0]])
y3 = np.array([5.0, 2.0])
w3 = np.array([1.0, 1.0])
e3 = X3 @ w3 - y3
J3_old = float(np.sum(e3 ** 2) / 4.0)
g3 = (X3.T @ e3) / 2.0
w3_new = w3 - 0.2 * g3
J3_new = float(np.sum((X3 @ w3_new - y3) ** 2) / 4.0)
assert np.allclose(g3, [-1.0, -2.0], atol=1e-12)
assert np.allclose(w3_new, [1.20, 1.40], atol=1e-12)
assert np.isclose(J3_old, 1.0, atol=1e-12) and np.isclose(J3_new, 0.29, atol=1e-12)

# Drill 4: J = 2*w0^2 + 8*w1^2 -> mu=4, L=16 -> eta_crit=0.125, eta_opt=0.10, rho=(4-1)/(4+1)=0.6
mu4, L4 = 4.0, 16.0
eta_crit4 = 2.0 / L4
eta_opt4 = 2.0 / (mu4 + L4)
assert np.isclose(eta_crit4, 0.125, atol=1e-12) and np.isclose(eta_opt4, 0.10, atol=1e-12)
assert np.isclose((L4 / mu4 - 1.0) / (L4 / mu4 + 1.0), 0.60, atol=1e-12)

# Drill 5: Mini-Batch Iteration Count: N=50000, B=64, 20 epochs
batches_per_epoch = math.ceil(50000 / 64)
total_updates = batches_per_epoch * 20
tail_size = 50000 % 64
assert batches_per_epoch == 782 and total_updates == 15640 and tail_size == 16

print(f"5 Drills Exact: LogReg w={w_lr_new:.2f} | Decay={w_dec:.2f} | Vec={w3_new} (J={J3_new:.2f}) | Crit={eta_crit4:.3f} | Steps={total_updates} (tail={tail_size}) | PASS")
