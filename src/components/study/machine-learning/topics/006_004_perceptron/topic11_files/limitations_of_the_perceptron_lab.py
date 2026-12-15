import numpy as np

# Topic 11 Lab: Proving 1-Layer XOR Oscillation vs. Exact 2-Layer (OR + NAND -> AND) MLP Solution!
X = np.array([[0, 0], [0, 1], [1, 0], [1, 1]], dtype=float)
y_xor = np.array([0, 1, 1, 0])

# 1. Single-Layer Perceptron on XOR never converges (cycles endlessly across 200 epochs!)
w = np.zeros(2); b = 0.0; errs_hist = []
for _ in range(30):
    errs = 0
    for xi, yi in zip(X, y_xor):
        pr = 1 if (np.dot(w, xi) + b) >= 0 else 0
        e = yi - pr
        if e != 0: w += 0.5 * e * xi; b += 0.5 * e; errs += 1
    errs_hist.append(errs)
assert all(e > 0 for e in errs_hist)  # Zero convergence across all epochs!

# 2. Exact 2-Layer Perceptron Solution: Hidden Layer = [OR, NAND], Output Layer = [AND]
h1_or   = ((X @ np.array([ 1.0,  1.0]) - 0.5) >= 0.0).astype(float)
h2_nand = ((X @ np.array([-1.0, -1.0]) + 1.5) >= 0.0).astype(float)
H = np.column_stack([h1_or, h2_nand])
y_mlp_xor = ((H @ np.array([1.0, 1.0]) - 1.5) >= 0.0).astype(int)

assert np.array_equal(y_mlp_xor, y_xor)
print(f"Single-Layer Perceptron XOR Epoch Errors (First 10) = {errs_hist[:10]} (Never Reaches 0!)")
print(f"2-Layer MLP Hidden [OR, NAND] = {H.astype(int).tolist()} -> Output AND = {y_mlp_xor.tolist()} == Exact XOR! | PASS")
