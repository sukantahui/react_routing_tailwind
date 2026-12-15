import numpy as np

# Topic 5 Lab: Softmax Overflow Defense (Max Trick), 2-Class == Sigmoid, & Coupled Jacobian Verification!
def softmax_safe(z, T=1.0):
    z = np.asarray(z, dtype=float) / T
    z_shift = z - np.max(z)
    exps = np.exp(z_shift)
    return exps / np.sum(exps)

# 1. NaN Catastrophe on Large Logits vs Exact Shift-Invariant Equality!
z_base = np.array([2.0, 1.0, 0.1])
z_huge = z_base + 1000.0

with np.errstate(over="ignore", invalid="ignore"):
    naive_bad = np.exp(z_huge) / np.sum(np.exp(z_huge))
assert np.all(np.isnan(naive_bad))  # Naive exp(1002) crashes cleanly to NaN!

p_base = softmax_safe(z_base)
p_huge = softmax_safe(z_huge)
assert np.allclose(p_base, p_huge, atol=1e-12) and abs(np.sum(p_huge) - 1.0) < 1e-12

# 2. Prove K=2 Softmax Reduces Exactly to Binary Sigmoid(z1 - z2)
z2 = np.array([5.0, 2.0])
p2 = softmax_safe(z2)
sig_diff = 1.0 / (1.0 + np.exp(-(z2[0] - z2[1])))
assert abs(p2[0] - sig_diff) < 1e-12

# 3. Verify Full 3x3 Coupled Jacobian J_ij = p_i * (delta_ij - p_j) Against Central Finite Differences!
J_analytic = np.diag(p_base) - np.outer(p_base, p_base)
eps = 1e-6
J_fd = np.zeros((3, 3))
for j in range(3):
    e_j = np.zeros(3); e_j[j] = eps
    J_fd[:, j] = (softmax_safe(z_base + e_j) - softmax_safe(z_base - e_j)) / (2 * eps)

max_j_err = float(np.max(np.abs(J_analytic - J_fd)))
assert max_j_err < 1e-9
assert np.allclose(np.sum(J_analytic, axis=1), 0.0, atol=1e-12)  # Prob sum=1 invariance!

print(f"Naive exp([1002,1001,1000.1]) = {naive_bad} vs Safe Shift = {np.round(p_huge, 4)}")
print(f"K=2 Softmax[5,2]_0={p2[0]:.6f} == Sigmoid(3)={sig_diff:.6f} | Jacobian FD Err={max_j_err:.2e} | PASS")
