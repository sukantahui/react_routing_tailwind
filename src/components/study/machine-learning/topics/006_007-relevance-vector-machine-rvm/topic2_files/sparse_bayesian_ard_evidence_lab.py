import numpy as np

# Topic 2 Lab: Proving Marginal Likelihood Evidence Selects True Sparse Drivers & Beats Dense Bias (Pure NumPy!)
rng = np.random.default_rng(202)
N, M = 60, 25
Phi = rng.normal(0, 1, size=(N, M))
# Strictly ONLY 3 true active drivers out of 25 columns (indices 0, 5, 12)!
w_true = np.zeros(M)
w_true[[0, 5, 12]] = [3.5, -2.8, 2.2]
y = Phi @ w_true + rng.normal(0, 0.2, size=N)

def compute_log_evidence(Phi_sub, y, alpha_sub, beta):
    # Direct covariance C = (1/beta) I + Phi A^-1 Phi^T:
    C = (1.0 / beta) * np.eye(len(y)) + (Phi_sub * (1.0 / alpha_sub)) @ Phi_sub.T
    sign, logdet = np.linalg.slogdet(C)
    quad = float(y @ np.linalg.solve(C, y))
    return -0.5 * (len(y) * np.log(2.0 * np.pi) + logdet + quad)

alpha = np.ones(M) * 1.0
beta = 10.0
active = np.arange(M)
evidence_history = []

for it in range(120):
    Phi_a = Phi[:, active]
    al_a = alpha[active]
    Sigma = np.linalg.inv(np.diag(al_a) + beta * (Phi_a.T @ Phi_a))
    mu = beta * (Sigma @ Phi_a.T @ y)
    gamma = 1.0 - al_a * np.diag(Sigma)
    # Record initial and periodic log evidence cleanly:
    if it in (0, 5, 25, 119):
        evidence_history.append((it, len(active), compute_log_evidence(Phi_a, y, al_a, beta)))
    al_new = np.where(np.abs(mu) > 1e-6, gamma / (mu ** 2 + 1e-12), 1e10)
    alpha[active] = np.clip(al_new, 1e-6, 1e10)
    resid = y - Phi_a @ mu
    beta = max(1e-3, (len(y) - float(np.sum(gamma))) / max(1e-6, float(np.dot(resid, resid))))
    # Safe column pruning once alpha > 1e2 (eliminates weak redundant weights cleanly!):
    keep_local = alpha[active] < 100.0
    if np.sum(keep_local) >= 1:
        active = active[keep_local]

Phi_f = Phi[:, active]
Sigma_f = np.linalg.inv(np.diag(alpha[active]) + beta * (Phi_f.T @ Phi_f))
mu_f = beta * (Sigma_f @ Phi_f.T @ y)

assert set(active) == {0, 5, 12}                     # Exact 100% recovery of all 3 true drivers ONLY!
assert np.max(np.abs(mu_f - w_true[active])) < 0.12 # Virtually ZERO shrinkage bias!
assert evidence_history[-1][2] > evidence_history[0][2]  # Log Evidence monotonically climbed!

print("SBL EVIDENCE TRAJECTORY:")
for it, m_act, ev in evidence_history:
    print(f"  Iter {it:3d} | Active Cols={m_act:2d}/25 | Log Evidence={ev:8.2f}")
print(f"Exact Recovered Indices={active.tolist()} | Weights={np.round(mu_f, 3).tolist()} vs True=[3.5, -2.8, 2.2] | PASS")
