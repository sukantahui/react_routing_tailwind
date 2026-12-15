import numpy as np

# Topic 13 Lab: Worked Example 1 - Exact Hand Calculation Verification (2-Sample Linear Regression)
x = np.array([1.0, 3.0])
y = np.array([3.0, 7.0])
N = len(x)
eta = 0.1

def step_info(w, b):
    y_hat = w * x + b
    err = y_hat - y
    J = float(np.sum(err ** 2) / (2.0 * N))
    gw = float(np.sum(err * x) / N)
    gb = float(np.sum(err) / N)
    return y_hat, err, J, gw, gb

# Step 0 Check: w0=0, b0=0
yh0, e0, J0, gw0, gb0 = step_info(0.0, 0.0)
assert np.allclose(e0, [-3.0, -7.0], atol=1e-12)
assert np.isclose(J0, 14.50, atol=1e-12)
assert np.isclose(gw0, -12.0, atol=1e-12)
assert np.isclose(gb0, -5.0, atol=1e-12)

# Simultaneous Update -> Step 1
w1 = 0.0 - eta * gw0
b1 = 0.0 - eta * gb0
assert np.isclose(w1, 1.20, atol=1e-12)
assert np.isclose(b1, 0.50, atol=1e-12)

yh1, e1, J1, gw1, gb1 = step_info(w1, b1)
assert np.allclose(yh1, [1.70, 4.10], atol=1e-12)
assert np.allclose(e1, [-1.30, -2.90], atol=1e-12)
assert np.isclose(J1, 2.5250, atol=1e-12)  # (1.69 + 8.41) / 4 = 10.10 / 4 = 2.5250!
assert np.isclose(gw1, -5.0, atol=1e-12)
assert np.isclose(gb1, -2.1, atol=1e-12)

# Step 2 Check
w2 = w1 - eta * gw1
b2 = b1 - eta * gb1
assert np.isclose(w2, 1.70, atol=1e-12)
assert np.isclose(b2, 0.71, atol=1e-12)

# Continue to full convergence -> exact (w*=2.0, b*=1.0) (uncentered slow axis mu=0.172 takes ~1200 steps!)
w, b = w2, b2
for _ in range(1200):
    _, _, _, gw, gb = step_info(w, b)
    w -= eta * gw
    b -= eta * gb
assert np.isclose(w, 2.0, atol=1e-6) and np.isclose(b, 1.0, atol=1e-6)

print(f"Step0: J={J0:.4f}, grad=[{gw0:.1f},{gb0:.1f}] -> Step1: w={w1:.2f}, b={b1:.2f}, J={J1:.4f} -> Step2: w={w2:.2f}, b={b2:.2f} -> Limit=({w:.4f},{b:.4f}) | PASS")
