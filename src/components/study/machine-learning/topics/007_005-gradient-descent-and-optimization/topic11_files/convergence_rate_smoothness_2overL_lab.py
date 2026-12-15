import numpy as np

# Topic 11 Lab: Verifying Optimal Linear Convergence Factor (kappa-1)/(kappa+1) & Exact 2/L Boundary!
# J(w0, w1) = 0.5 * (mu * w0^2 + L * w1^2) with mu = 2.0, L = 10.0 -> kappa = 5.0
mu, L = 2.0, 10.0
kappa = L / mu
rho_theory = (kappa - 1.0) / (kappa + 1.0)  # Exact (5-1)/(5+1) = 4/6 = 2/3!

def run_quad(eta, w_init, steps):
    w = np.array(w_init, dtype=float)
    norms = [float(np.linalg.norm(w))]
    for _ in range(steps):
        g = np.array([mu * w[0], L * w[1]])
        w = w - eta * g
        norms.append(float(np.linalg.norm(w)))
    return norms

# 1. Exact Optimal Step eta_opt = 2 / (mu + L) = 2 / 12 = 1/6
eta_opt = 2.0 / (mu + L)
norms_opt = run_quad(eta_opt, [3.0, 3.0], 25)
step_ratios = [norms_opt[t + 1] / norms_opt[t] for t in range(len(norms_opt) - 1)]
# Contraction ratio on EVERY single step must equal exact 2/3 = 0.666666...!!
assert np.allclose(step_ratios, rho_theory, atol=1e-12)
assert norms_opt[-1] < 2e-4

# 2. Exact Critical Step eta = 2 / L = 0.20 on w1 axis -> Zero Decay Period-2 Bounce (+3 -> -3 -> +3)!
norms_crit = run_quad(2.0 / L, [0.0, 3.0], 10)
assert np.allclose(norms_crit, 3.0, atol=1e-12)

# 3. Super-Critical Step eta = 0.22 > 2/L -> Exponential Divergence!
norms_div = run_quad(0.22, [0.0, 3.0], 10)
assert norms_div[-1] > 10.0 and norms_div[-1] > norms_div[0]

print(f"Optimal eta=1/6: exact contraction rho={step_ratios[0]:.4f} (Theory=2/3) | 2/L norm={norms_crit[-1]:.1f} (Frozen Bounce) | >2/L norm={norms_div[-1]:.2f} (Diverged!) | PASS")
