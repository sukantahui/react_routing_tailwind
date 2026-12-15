import numpy as np

# Topic 6 Lab: Overflow-Proof LogSumExp CE, Fused Stable BCE, Label Smoothing & L2 Frobenius Objective!
# 1. Naive Softmax vs Fused LogSumExp at Extreme Logits z = [2000.0, -2000.0, 0.0]
z_ext = np.array([2000.0, -2000.0, 0.0])
def stable_ce(z_row, y_idx):
    m = float(np.max(z_row))
    lse = m + float(np.log(np.sum(np.exp(z_row - m))))
    return lse - float(z_row[y_idx])

loss_correct_cls = stable_ce(z_ext, 0)  # True is class 0 -> ~ 0.0!
loss_wrong_cls   = stable_ce(z_ext, 1)  # True is class 1 -> exact 4000.0 (2000 - (-2000))!
assert np.isfinite(loss_correct_cls) and abs(loss_correct_cls) < 1e-12
assert np.isclose(loss_wrong_cls, 4000.0, atol=1e-10)

# 2. Fused Stable Binary BCE: max(z, 0) - z*y + log(1 + exp(-|z|)) matches naive & survives +/-5000!
z_grid = np.array([-2.5, 0.0, 1.8])
y_grid = np.array([0.0, 1.0, 1.0])
p_grid = 1.0 / (1.0 + np.exp(-z_grid))
bce_naive = -(y_grid * np.log(p_grid) + (1.0 - y_grid) * np.log(1.0 - p_grid))
bce_fused = np.maximum(z_grid, 0.0) - z_grid * y_grid + np.log1p(np.exp(-np.abs(z_grid)))
assert np.allclose(bce_naive, bce_fused, atol=1e-13)

# Extreme +/-5000 check
bce_5k = float(np.maximum(5000.0, 0.0) - 5000.0 * 0.0 + np.log1p(np.exp(-5000.0)))
assert np.isclose(bce_5k, 5000.0, atol=1e-12)

# 3. Full MLP L2 Regularized Objective J = DataLoss + (lam/2)*(||W1||_F^2 + ||W2||_F^2) (Biases skipped!)
W1 = np.array([[1.0, -2.0], [0.5, 0.5]])   # ||W1||_F^2 = 1 + 4 + 0.25 + 0.25 = 5.5
W2 = np.array([[2.0], [-1.0]])             # ||W2||_F^2 = 4 + 1 = 5.0
lam = 0.2
reg_term = 0.5 * lam * (float(np.sum(W1 ** 2)) + float(np.sum(W2 ** 2)))
assert np.isclose(reg_term, 0.5 * 0.2 * 10.5, atol=1e-12)  # 1.05

print(f"Fused CE(z=2000): y=0->{loss_correct_cls:.1e}, y=1->{loss_wrong_cls:.1f} | Fused BCE Diff={np.max(np.abs(bce_naive-bce_fused)):.1e} | L2 Term={reg_term:.2f} | PASS")
