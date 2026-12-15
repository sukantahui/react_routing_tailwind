import numpy as np

# Pure NumPy Lab: Topic 9 - Worked Example 2 Simultaneous Weight Update + LR Survival Bound
x, y = 2.0, 1.0

def run_step(w1, b1, w2, b2, eta):
    z1 = w1 * x + b1
    a1 = max(0.0, z1)
    yh = w2 * a1 + b2
    L0 = 0.5 * (yh - y) ** 2
    d2 = yh - y
    dw2, db2 = d2 * a1, d2
    d1 = d2 * w2 * (1.0 if z1 > 0.0 else 0.0)
    dw1, db1 = d1 * x, d1
    # Simultaneous Snapshot Update
    nw1, nb1 = w1 - eta * dw1, b1 - eta * db1
    nw2, nb2 = w2 - eta * dw2, b2 - eta * db2
    z1_n = nw1 * x + nb1; a1_n = max(0.0, z1_n); yh_n = nw2 * a1_n + nb2
    L1 = 0.5 * (yh_n - y) ** 2
    return (nw1, nb1, nw2, nb2), (z1_n, a1_n, yh_n, L0, L1)

# 1. Exact Worked Example 2 at eta = 0.10
(nw1, nb1, nw2, nb2), (z1_n, a1_n, yh_n, L0, L1) = run_step(0.5, 0.0, 1.5, 0.5, 0.10)
assert np.isclose(nw2, 1.40) and np.isclose(nb2, 0.40)
assert np.isclose(nw1, 0.20) and np.isclose(nb1, -0.15)
assert np.isclose(z1_n, 0.25) and np.isclose(yh_n, 0.75) and np.isclose(L1, 0.03125)
drop_pct = (L0 - L1) / L0 * 100.0
assert np.isclose(drop_pct, 93.75)

# 2. Prove Critical ReLU Kill Threshold (eta = 0.15 pushes z1_new = -0.125 < 0!)
_, (z1_dead, a1_dead, _, _, _) = run_step(0.5, 0.0, 1.5, 0.5, 0.15)
assert np.isclose(z1_dead, -0.125) and a1_dead == 0.0

# 3. Continue 15 Steps at eta = 0.10 to full convergence (< 1e-6 Loss)
w1, b1, w2, b2 = 0.5, 0.0, 1.5, 0.5
for _ in range(15):
    (w1, b1, w2, b2), (_, _, _, _, L_curr) = run_step(w1, b1, w2, b2, 0.10)
assert L_curr < 1e-6, f"Expected full convergence, got {L_curr}"

print(f"Ex 2 Step 1 (eta=0.10): w2={nw2:.2f}, b2={nb2:.2f}, w1={nw1:.2f}, b1={nb1:.2f} | y_hat={yh_n:.2f} | L={L0:.4f}->{L1:.5f} (-{drop_pct:.2f}%)")
print(f"Kill Check (eta=0.15): z1={z1_dead:.3f} (Dead!) | 15-Step Final Loss={L_curr:.2e} | PASS")
