import numpy as np

# Topic 8 Lab: Proving Bishop's Far-OOD Paradox (Local RBF RVM Collapse vs Honest Gaussian Process Widening!)
rng = np.random.default_rng(808)
# Train cleanly ONLY inside [-4, -1.5] U [1.5, 4] (NO bias column so RBF decay is crystal clear!):
x_tr = np.concatenate([np.linspace(-4.0, -1.5, 18), np.linspace(1.5, 4.0, 18)])
sigma_noise = 0.10
beta = 1.0 / (sigma_noise ** 2)
y_tr = np.sin(x_tr) + rng.normal(0, sigma_noise, size=len(x_tr))

rbf_only = lambda A, B: np.exp(-0.8 * (A[:, None] - B[None, :]) ** 2)
Phi = rbf_only(x_tr, x_tr)
N, M = Phi.shape

# Train Sparse RVM cleanly:
alpha = np.ones(M); active = np.arange(M)
for _ in range(120):
    Pa = Phi[:, active]
    Sigma = np.linalg.inv(np.diag(alpha[active]) + beta * (Pa.T @ Pa))
    mu = beta * (Sigma @ Pa.T @ y_tr)
    gamma = 1.0 - alpha[active] * np.diag(Sigma)
    alpha[active] = np.clip(np.where(np.abs(mu) > 1e-6, gamma / (mu ** 2 + 1e-12), 1e10), 1e-6, 1e10)
    keep = alpha[active] < 1e6
    if np.sum(keep) >= 2:
        active = active[keep]
Pa_f = Phi[:, active]
Sigma_rvm = np.linalg.inv(np.diag(alpha[active]) + beta * (Pa_f.T @ Pa_f))

# Exact Gaussian Process Posterior Variance (same RBF length scale!):
K_gp = rbf_only(x_tr, x_tr) + (1.0 / beta) * np.eye(N)
K_gp_inv = np.linalg.inv(K_gp)

# Compare Uncertainty Std at: (A) Covered x=-2.5, (B) Gap x=0.0, (C) Far OOD x=+12.0!
x_q = np.array([-2.5, 0.0, 12.0])
Phi_q_rvm = rbf_only(x_q, x_tr)[:, active]
std_rvm = np.sqrt((1.0 / beta) + np.sum((Phi_q_rvm @ Sigma_rvm) * Phi_q_rvm, axis=1))

k_star = rbf_only(x_q, x_tr)
gp_var = (1.0 + 1.0 / beta) - np.sum((k_star @ K_gp_inv) * k_star, axis=1)
std_gp = np.sqrt(np.maximum(1e-9, gp_var))

# Prove RVM collapses erroneously down to ~0.10 at Far-OOD (x=12) while GP widens cleanly to ~1.0!
assert std_rvm[2] < 0.12
assert std_gp[2] > 0.95

print("FAR-OOD UNCERTAINTY PARADOX (True Aleatoric Floor = 0.100):")
for tag, sr, sg in zip(["Covered(-2.5)", "MiddleGap(0.0)", "FarOOD(+12.0)"], std_rvm, std_gp):
    print(f"  {tag:14s} | RVM Predictive Std = {sr:.4f} | Exact GP Std = {sg:.4f}")
print("Confirmed: Far outside RBF clusters, RVM shrinks blindly back to noise floor while GP widens honestly! | PASS")
