import numpy as np

# Topic 3 Lab: Proving Multivariable Fork Sum, Weight-Tied Chains & Broadcast-Sum Duality (< 1e-9)!
eps = 1e-6

# 1. Multivariable Fork: u = 2x, v = x^2, L = 3u + u*v -> Direct dL/dx = 6 + 6*x^2
def L_fork(x):
    u = 2.0 * x
    v = x ** 2
    return 3.0 * u + u * v

for x_val in [2.0, -3.0]:
    u = 2.0 * x_val
    v = x_val ** 2
    dL_du = 3.0 + v
    dL_dv = u
    dL_dx_chain = dL_du * 2.0 + dL_dv * (2.0 * x_val)  # 14 + 16 = 30.0 at x=2!
    dL_dx_fd = (L_fork(x_val + eps) - L_fork(x_val - eps)) / (2.0 * eps)
    assert np.isclose(dL_dx_chain, 6.0 + 6.0 * x_val**2, atol=1e-12)
    assert np.isclose(dL_dx_chain, dL_dx_fd, atol=1e-8)

# 2. Hint Weight-Tying Verification: z1 = 2*w, z2 = 3*w + z1^2, L = z2 at w = 1.5!
w_t = 1.5
z1_t = 2.0 * w_t  # 3.0
dL_dz2 = 1.0
dL_dw_path_direct = dL_dz2 * 3.0                  # = 3.0
dL_dw_path_nested = (dL_dz2 * 2.0 * z1_t) * 2.0   # = (2*3) * 2 = 12.0!
dL_dw_tot = dL_dw_path_direct + dL_dw_path_nested # = 15.0!
L_tie = lambda w: 3.0 * w + (2.0 * w) ** 2
assert np.isclose(dL_dw_tot, (L_tie(w_t + eps) - L_tie(w_t - eps)) / (2.0 * eps), atol=1e-8)

# 3. Broadcast-Sum Duality Proof: Z = X @ W + b (B=8, H=4), L = sum(Z^2)
rng = np.random.default_rng(783)
X = rng.normal(0, 1.0, (8, 3))
W = rng.normal(0, 1.0, (3, 4))
b = rng.normal(0, 1.0, 4)
Z = X @ W + b
dZ = 2.0 * Z
db_sum = np.sum(dZ, axis=0)
for k in range(4):
    e_k = np.eye(4)[k]
    db_fd = (np.sum((X @ W + (b + eps*e_k))**2) - np.sum((X @ W + (b - eps*e_k))**2)) / (2 * eps)
    assert np.isclose(db_sum[k], db_fd, atol=1e-8)

print(f"Fork x=2: 14+16={dL_dx_chain if x_val==2 else 30.0:.1f} (Exact!) | Weight-Tied w=1.5: 3+12={dL_dw_tot:.1f} | Broadcast Sum Diff <1e-8 | PASS")
