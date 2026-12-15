import numpy as np
from math import comb

# Topic 1 Lab: Pure-NumPy Multivariate Degree-2 Polynomial Builder + Stars-and-Bars Dimension Check!
def poly_deg2_expand(X, include_bias=False, interaction_only=False):
    n_samples, n_feat = X.shape
    cols = []
    if include_bias:
        cols.append(np.ones(n_samples))
    for i in range(n_feat):
        cols.append(X[:, i])
    if not interaction_only:
        for i in range(n_feat):
            cols.append(X[:, i] ** 2)
    for i in range(n_feat):
        for j in range(i + 1, n_feat):
            cols.append(X[:, i] * X[:, j])
    return np.column_stack(cols)

# Verify exact C(n + d, d) combinatorial predictions across n=2, 3, 4!
for n in [2, 3, 4]:
    X_rnd = np.ones((5, n))
    P_bias = poly_deg2_expand(X_rnd, include_bias=True).shape[1]
    P_nobias = poly_deg2_expand(X_rnd, include_bias=False).shape[1]
    assert P_bias == comb(n + 2, 2)
    assert P_nobias == comb(n + 2, 2) - 1 == n * (n + 3) // 2

# Demonstrate binary One-Hot exact duplicate singularity bug vs interaction_only fix:
X_bin = np.array([[1, 0], [0, 1], [1, 1], [0, 0]], dtype=float)
Phi_full = poly_deg2_expand(X_bin, include_bias=False, interaction_only=False)  # [x1, x2, x1^2, x2^2, x1*x2]
Phi_inter = poly_deg2_expand(X_bin, include_bias=False, interaction_only=True)  # [x1, x2, x1*x2]
rank_full = int(np.linalg.matrix_rank(Phi_full))
rank_inter = int(np.linalg.matrix_rank(Phi_inter))
assert np.array_equal(Phi_full[:, 0], Phi_full[:, 2])  # Exact duplicate x1 == x1^2!
assert rank_full == 3 < Phi_full.shape[1] == 5 and rank_inter == Phi_inter.shape[1] == 3

print(f"n=4 Deg-2 Features: {comb(4+2, 2)} total ({comb(4+2, 2)-1} non-bias) exact match!")
print(f"Binary Full Rank={rank_full}/5 cols (2 Duplicate Squares!) vs interaction_only Rank={rank_inter}/3 | PASS")
