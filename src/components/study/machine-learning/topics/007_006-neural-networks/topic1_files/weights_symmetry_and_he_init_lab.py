import numpy as np

# Topic 1 Lab: Zero-Weight Symmetry Trap vs He Init 10-Layer Signal Variance Stability!
rng = np.random.default_rng(761)
relu = lambda z: np.maximum(0.0, z)

# 1. Symmetry Collapse Check: 4 hidden ReLU units initialized all-zeros (or identical rows) share identical gradients!
X = rng.normal(0, 1.0, (16, 3))
y = (X[:, 0] * X[:, 1] > 0).astype(float)
W1_sym = np.zeros((3, 4))
b1_sym = np.zeros(4)
w2_sym = np.ones((4, 1)) * 0.5  # Equal downstream weights

# Forward & check identical hidden columns!
H_sym = relu(X @ W1_sym + b1_sym)
assert np.allclose(H_sym[:, 0], H_sym[:, 1]) and np.allclose(H_sym[:, 1], H_sym[:, 3])
# Even with tiny equal constant 0.1 rows -> gradients wrt every hidden unit stay IDENTICAL!
W1_eq = np.full((3, 4), 0.1)
H_eq = relu(X @ W1_eq + b1_sym)
err = (H_eq @ w2_sym).ravel() - y
grad_W1_eq = X.T @ (np.outer(err, w2_sym.ravel()) * (H_eq > 0)) / len(X)
assert np.allclose(grad_W1_eq[:, 0], grad_W1_eq[:, 1]) and np.allclose(grad_W1_eq[:, 0], grad_W1_eq[:, 3])

# 2. 10-Layer Forward Activation Std-Dev Stability (Width = 128 ReLU Stack): Naive N(0,1) vs He sqrt(2/128)!
x0 = rng.normal(0, 1.0, (64, 128))
def run_deep(init_mode):
    a = x0.copy()
    for _ in range(10):
        std = 1.0 if init_mode == "naive" else np.sqrt(2.0 / 128.0)
        W = rng.normal(0, std, (128, 128))
        a = relu(a @ W)
    return float(np.std(a))

std_naive = run_deep("naive")
std_he    = run_deep("he")
assert std_naive > 1e6 and 0.3 < std_he < 2.5

print(f"Identical-Init Gradient Columns Diff=0.0 (COLLAPSED!) | 10-Layer ReLU Out Std: Naive N(0,1)={std_naive:.1e} vs He={std_he:.3f} (STABLE!) | PASS")
