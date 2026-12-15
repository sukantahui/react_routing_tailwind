import numpy as np

# Topic 14 Lab: Complete Verification of All 5 Numerical Exam Exercises!
# Drill 1: Threshold theta -> Bias b conversion (3*x1 - 4*x2 + 5*x3 >= 7.5)
w1 = np.array([3.0, -4.0, 5.0]); theta1 = 7.5; b1 = -theta1
x1 = np.array([3.0, 0.0, 0.0])  # 3*3 = 9.0 >= 7.5 AND 9.0 + (-7.5) = +1.5 >= 0!
assert ((np.dot(w1, x1) >= theta1) == (np.dot(w1, x1) + b1 >= 0.0)) and (b1 == -7.5)

# Drill 2: 5-12-13 Pythagorean Euclidean Distance from P=(5, 2) to 5*x1 + 12*x2 - 23 = 0
w2 = np.array([5.0, 12.0]); b2 = -23.0; p2 = np.array([5.0, 2.0])
dist2 = abs(float(np.dot(w2, p2) + b2)) / float(np.linalg.norm(w2))
assert np.isclose(dist2, 2.0)

# Drill 3: Bipolar update w += eta*y*x (y in {-1, +1}) + Checksum Delta_z check!
w3 = np.array([1.0, -2.0]); b3 = 0.5; x3 = np.array([3.0, 1.0]); y3 = -1.0; eta3 = 0.2
z3_old = float(np.dot(w3, x3) + b3)  # +1.5 -> mistake vs y=-1!
w3_new = w3 + eta3 * y3 * x3         # [0.4, -2.2]
b3_new = b3 + eta3 * y3              # 0.3
z3_new = float(np.dot(w3_new, x3) + b3_new)
assert np.allclose(w3_new, [0.4, -2.2]) and np.isclose(b3_new, 0.3)
assert np.isclose(z3_new - z3_old, eta3 * y3 * (float(np.dot(x3, x3)) + 1.0))

# Drill 4: Novikoff Bound (R=2.0, gamma=0.2) -> (2.0 / 0.2)^2 = 100
assert np.isclose((2.0 / 0.2) ** 2, 100.0)

# Drill 5: Full AND Gate Convergence Trace from [0,0], b=0, eta=0.5!
X_and = np.array([[0, 0], [0, 1], [1, 0], [1, 1]], dtype=float)
y_and = np.array([0, 0, 0, 1])
wa = np.zeros(2); ba = 0.0; ups = 0; eps_log = []
for _ in range(20):
    errs = 0
    for xi, yi in zip(X_and, y_and):
        e = int(yi) - (1 if (np.dot(wa, xi) + ba) >= 0 else 0)
        if e != 0: wa += 0.5 * e * xi; ba += 0.5 * e; errs += 1; ups += 1
    eps_log.append(errs)
    if errs == 0: break
assert eps_log[-1] == 0 and np.all(((X_and @ wa + ba) >= 0).astype(int) == y_and)

print(f"Drill 1 (b=-theta): b={b1} | Drill 2 (5-12-13 Dist): {dist2:.1f} | Drill 3 (Bip Update): w={w3_new.tolist()}, b={b3_new:.1f}")
print(f"Drill 4 (Novikoff Cap): 100 | Drill 5 (AND Gate Converged): epochs={eps_log}, updates={ups}, final w={wa.tolist()}, b={ba:.1f} | PASS")
