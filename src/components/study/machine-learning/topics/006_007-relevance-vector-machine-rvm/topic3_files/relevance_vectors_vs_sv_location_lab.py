import numpy as np

# Topic 3 Lab: Proving Geometrically That RVs Cluster Near Cores While Boundary Points Are Pruned (Pure NumPy!)
rng = np.random.default_rng(303)
# 1D overlapping binary/regression-target mixture: -1 centered near x=-2, +1 centered near x=+2 (with overlap near 0!)
X_neg = rng.normal(-2.0, 0.85, 30)
X_pos = rng.normal(+2.0, 0.85, 30)
X = np.concatenate([X_neg, X_pos])
# Smooth underlying log-odds / regression signal across overlap:
y = np.tanh(1.2 * X) + rng.normal(0, 0.08, size=len(X))

# Construct RBF basis on ALL 60 rows (gamma = 0.25):
Phi_k = np.exp(-0.25 * (X[:, None] - X[None, :]) ** 2)
Phi = np.column_stack([np.ones(len(X)), Phi_k])
N, M = Phi.shape

alpha = np.ones(M) * 1.0
beta = 25.0
active = np.arange(M)

for _ in range(150):
    Pa = Phi[:, active]
    Sigma = np.linalg.inv(np.diag(alpha[active]) + beta * (Pa.T @ Pa))
    mu = beta * (Sigma @ Pa.T @ y)
    gamma = 1.0 - alpha[active] * np.diag(Sigma)
    alpha[active] = np.clip(np.where(np.abs(mu) > 1e-6, gamma / (mu ** 2 + 1e-12), 1e10), 1e-6, 1e10)
    resid = y - Pa @ mu
    beta = max(1e-3, (N - float(np.sum(gamma))) / max(1e-6, float(np.dot(resid, resid))))
    keep = alpha[active] < 1e3
    if np.sum(keep) >= 1:
        active = active[keep]

rv_sample_indices = active[active > 0] - 1  # map back to 0..59 X coordinates
rv_coords = X[rv_sample_indices]
boundary_count = int(np.sum(np.abs(X) < 0.8))  # How many noisy boundary points near x=0 exist!

assert len(rv_sample_indices) <= 10             # Ultra-sparse <= 10 prototypes out of 60 rows!
assert np.mean(np.abs(rv_coords)) > 0.8         # Prototypes sit cleanly outside noisy border x~0!

print(f"Total Border Overlap Points (|x| < 0.8) = {boundary_count} (Would become SVs in noisy SVM!)")
print(f"RVM Retained Strictly {len(rv_sample_indices)}/{N} Prototypes at x = {np.round(np.sort(rv_coords), 2).tolist()} | PASS")
