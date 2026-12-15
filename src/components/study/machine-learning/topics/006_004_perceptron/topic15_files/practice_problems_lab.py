import numpy as np

# Topic 15 Lab: 5 Practice Drills — Majority Gate, Veto Gate, Ring Lift, Hang Fix & Sign Bug Audit!
print("=" * 80)
print("TOPIC 15 PRACTICE PROBLEMS: MAJORITY, VETO, CONCENTRIC LIFT & BUG AUDIT")
print("=" * 80)

# Drill 1: 3-Input Majority Vote Gate (fires 1 iff sum >= 2)
X3 = np.array([[a, b, c] for a in [0, 1] for b in [0, 1] for c in [0, 1]], dtype=float)
y_maj = (X3.sum(axis=1) >= 2).astype(int)
pred_maj = ((X3 @ np.array([1.0, 1.0, 1.0]) - 1.5) >= 0.0).astype(int)
assert np.array_equal(pred_maj, y_maj)
print(f"Drill 1 (3-Bit Majority w=[1,1,1], b=-1.5): 8/8 corners matched cleanly! PASS")

# Drill 2: Compound Gate (x1 OR x2) AND NOT x3 -> w=[1, 1, -2], b=-0.5
y_veto = (((X3[:, 0] == 1) | (X3[:, 1] == 1)) & (X3[:, 2] == 0)).astype(int)
pred_veto = ((X3 @ np.array([1.0, 1.0, -2.0]) - 0.5) >= 0.0).astype(int)
assert np.array_equal(pred_veto, y_veto)
print(f"Drill 2 ((x1 OR x2) AND NOT x3): w=[1, 1, -2], b=-0.5 -> 8/8 exact! PASS")

# Drill 3: Concentric Circles r=1 (inner=1) vs r=3 (outer=0) solved via [x1^2, x2^2] feature lift!
th = np.linspace(0, 2*np.pi, 32, endpoint=False)
X_ring = np.vstack([np.column_stack([np.cos(th), np.sin(th)]), np.column_stack([3*np.cos(th), 3*np.sin(th)])])
y_ring = np.array([1]*32 + [0]*32)
X_sq = X_ring ** 2  # Lift to squared coordinates!
w_sq = np.zeros(2); b_sq = 0.0
for _ in range(50):
    errs = 0
    for xi, yi in zip(X_sq, y_ring):
        e = int(yi) - (1 if (np.dot(w_sq, xi) + b_sq) >= 0 else 0)
        if e != 0: w_sq += 0.2 * e * xi; b_sq += 0.2 * e; errs += 1
    if errs == 0: break
acc_ring = float(np.mean(((X_sq @ w_sq + b_sq) >= 0).astype(int) == y_ring))
assert acc_ring == 1.0 and w_sq[0] < 0 and w_sq[1] < 0 and b_sq > 0
print(f"Drill 3 (Concentric Ring Lift [x1^2, x2^2]): Acc = {acc_ring*100:.0f}% (w={np.round(w_sq,2).tolist()}, b={b_sq:.2f})! PASS")

# Drill 4: Reverse Error Sign Bug Diagnostic (y_hat - y diverges vs y - y_hat converges!)
X_lin = np.array([[-2.0], [-1.0], [1.0], [2.0]])
y_lin = np.array([0, 0, 1, 1])
wb = np.zeros(1); bb = 0.0
for _ in range(10):
    for xi, yi in zip(X_lin, y_lin):
        pr = 1 if (np.dot(wb, xi) + bb) >= 0 else 0
        eb_buggy = pr - int(yi)  # WRONG SIGN (yhat - y)!
        wb += 0.5 * eb_buggy * xi; bb += 0.5 * eb_buggy
bug_acc = float(np.mean(((X_lin @ wb + bb) >= 0).astype(int) == y_lin))
assert bug_acc < 0.75 and wb[0] < 0
print(f"Drill 4 (Buggy Sign (yhat-y)): Inverted weight w={wb[0]:.1f} -> collapsed acc={bug_acc*100:.0f}% (Fix: use y - yhat!) | PASS")
