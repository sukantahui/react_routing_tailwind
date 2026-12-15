import numpy as np

# Topic 2 Lab: Feature Centering Speedup (R^2/gamma^2) + 3D Feature Lift Solving XOR!
rng = np.random.default_rng(202)
X_base = np.vstack([rng.normal([-1.0, -1.0], 0.25, (20, 2)), rng.normal([1.0, 1.0], 0.25, (20, 2))])
y_base = np.array([0]*20 + [1]*20)

def count_perceptron_updates(X_in, y_in, eta=0.1, max_epochs=500):
    w = np.zeros(X_in.shape[1])
    b = 0.0
    updates = 0
    for _ in range(max_epochs):
        errs = 0
        for xi, yi in zip(X_in, y_in):
            pred = 1 if (np.dot(w, xi) + b) >= 0.0 else 0
            e = yi - pred
            if e != 0:
                w += eta * e * xi
                b += eta * e
                updates += 1
                errs += 1
        if errs == 0:
            return updates, w, b, True
    return updates, w, b, False

# Compare centered features vs far-shifted unscaled features (+100 offset)!
upd_centered, _, _, ok_c = count_perceptron_updates(X_base, y_base)
upd_shifted, _, _, ok_s = count_perceptron_updates(X_base + 100.0, y_base, max_epochs=2000)
assert ok_c and upd_centered < upd_shifted

# Now test 2D XOR fail vs 3D Feature Lift [x1, x2, x1*x2] PASS!
X_xor_2d = np.array([[0, 0], [0, 1], [1, 0], [1, 1]], dtype=float)
y_xor = np.array([0, 1, 1, 0])
X_xor_3d = np.column_stack([X_xor_2d, X_xor_2d[:, 0] * X_xor_2d[:, 1]])

_, _, _, ok_2d = count_perceptron_updates(X_xor_2d, y_xor, eta=0.5, max_epochs=100)
upd_3d, w3, b3, ok_3d = count_perceptron_updates(X_xor_3d, y_xor, eta=0.5, max_epochs=100)
assert not ok_2d and ok_3d

print(f"Centering Effect -> Centered Updates={upd_centered} vs Uncentered (+100 shift) Updates={upd_shifted}!")
print(f"XOR 2D Converged? {ok_2d} vs 3D Lift [x1,x2,x1*x2] Converged? {ok_3d} in {upd_3d} updates (w={w3}, b={b3:.2f}) | PASS")
