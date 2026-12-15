import numpy as np

# Topic 16 Lab: Complete 5-Problem Capstone Verification Suite in Pure NumPy!
rng = np.random.default_rng(716)

# P1: Housing Feature Scaling Rescue (SqFt [500..4000] vs Rooms [1..5]) -> kappa ~ 10^6 -> ~1.1!
N1 = 200
sqft = rng.uniform(500.0, 4000.0, N1)
rooms = rng.uniform(1.0, 5.0, N1)
X1_raw = np.column_stack([sqft, rooms])
y1 = 0.08 * sqft + 15.0 * rooms + rng.normal(0, 1.0, N1)
mu1, sd1 = X1_raw.mean(0), X1_raw.std(0)
X1_std = (X1_raw - mu1) / sd1
kappa_raw = float(np.linalg.cond(X1_std.T @ X1_std))  # ~1!
assert np.linalg.cond(X1_raw.T @ X1_raw) > 1e5 and kappa_raw < 2.0
# Scaled GD with aggressive eta=0.25 converges rapidly without NaN!
w_p1, b_p1 = np.zeros(2), 0.0
for _ in range(40):
    err = X1_std @ w_p1 + b_p1 - y1
    w_p1 -= 0.25 * (X1_std.T @ err) / N1
    b_p1 -= 0.25 * float(np.mean(err))
assert float(np.mean((X1_std @ w_p1 + b_p1 - y1) ** 2)) < 2.5

# P2: Shuffled Mini-Batch Logistic Regression from Scratch (B=32, Momentum=0.9) -> >= 98% Acc!
N2 = 320
X2_pos = rng.normal([2.2, 2.2], 0.7, (N2 // 2, 2))
X2_neg = rng.normal([-2.2, -2.2], 0.7, (N2 // 2, 2))
X2 = np.vstack([X2_pos, X2_neg])
y2 = np.hstack([np.ones(N2 // 2), np.zeros(N2 // 2)])
w_p2, b_p2 = np.zeros(2), 0.0
vw, vb = np.zeros(2), 0.0
for epoch in range(25):
    perm = rng.permutation(N2)
    for start in range(0, N2, 32):
        idx = perm[start:start + 32]
        Xb, yb = X2[idx], y2[idx]
        pb = 1.0 / (1.0 + np.exp(-(Xb @ w_p2 + b_p2)))
        gw = (Xb.T @ (pb - yb)) / len(idx)
        gb = float(np.mean(pb - yb))
        vw = 0.9 * vw + gw
        vb = 0.9 * vb + gb
        w_p2 -= 0.1 * vw
        b_p2 -= 0.1 * vb
acc_p2 = float(np.mean(((1.0 / (1.0 + np.exp(-(X2 @ w_p2 + b_p2)))) >= 0.5) == y2))
assert acc_p2 >= 0.98

# P3: Centered Finite-Difference Gradient Check on L2-Regularized Logistic Loss!
lam3 = 0.25
def loss_and_grad(w_v):
    z = np.clip(X2 @ w_v, -30, 30)
    p = 1.0 / (1.0 + np.exp(-z))
    J = float(-np.mean(y2 * np.log(p + 1e-15) + (1.0 - y2) * np.log(1.0 - p + 1e-15)) + 0.5 * lam3 * np.sum(w_v ** 2))
    g = (X2.T @ (p - y2)) / N2 + lam3 * w_v
    return J, g

w_chk = np.array([0.35, -0.42])
_, g_ana = loss_and_grad(w_chk)
g_num = np.zeros_like(w_chk)
eps = 1e-6
for j in range(len(w_chk)):
    dw = np.zeros_like(w_chk)
    dw[j] = eps
    Jp, _ = loss_and_grad(w_chk + dw)
    Jm, _ = loss_and_grad(w_chk - dw)
    g_num[j] = (Jp - Jm) / (2.0 * eps)
rel_err = float(np.linalg.norm(g_ana - g_num) / (np.linalg.norm(g_ana) + np.linalg.norm(g_num)))
assert rel_err < 1e-9

# P4: Ravine kappa=40 Race (Momentum 3x+ faster than Vanilla GD)
def race_ravine(use_mom):
    w = np.array([8.0, 2.0])
    v = np.zeros(2)
    for t in range(1, 300):
        J = 0.5 * (0.5 * w[0]**2 + 20.0 * w[1]**2)
        if J < 1e-3:
            return t
        g = np.array([0.5 * w[0], 20.0 * w[1]])
        if use_mom:
            v = 0.85 * v + g
            w -= 0.045 * v
        else:
            w -= 0.045 * g
    return 300

t_gd = race_ravine(False)
t_mom = race_ravine(True)
assert t_mom * 3 < t_gd

# P5: Early Stopping Deep-Copy Checkpoint Isolation Check
w_live = np.array([1.5, -2.5])
best_w = w_live.copy()
w_live -= 0.5 * np.array([1.0, -1.0])
assert np.allclose(best_w, [1.5, -2.5]) and not np.allclose(w_live, best_w)

print(f"5 Capstone Checks: P1_kappa={kappa_raw:.2f} | P2_Acc={acc_p2*100:.1f}% | P3_GradErr={rel_err:.2e} | P4_Race={t_gd} vs {t_mom} | P5_Copy=OK | PASS")
