import numpy as np

# Topic 10 Lab: Step-by-Step Numerical Check of Worked Example 1 (Part A EM Pruning + Part B Query Classification!)
# Part A: One Type-II ARD Precision Update on 4 Candidate Bases:
w_mp = np.array([2.50, 0.04, -2.40, 0.02])
alpha_old = np.array([0.20, 20.0, 0.25, 40.0])
Sigma_diag = np.array([0.050, 0.045, 0.050, 0.024])

gamma = 1.0 - alpha_old * Sigma_diag
alpha_new = gamma / (w_mp ** 2)

assert np.all((gamma >= 0.0) & (gamma <= 1.0))
assert np.allclose(gamma, [0.99, 0.10, 0.9875, 0.04])
assert alpha_new[0] < alpha_old[0] and alpha_new[2] < alpha_old[2]  # Strong prototypes relax cleanly!
assert alpha_new[1] > alpha_old[1] * 3.0 and alpha_new[3] > alpha_old[3] * 2.0  # Noise explodes toward pruning!

# Part B: Classify Unseen Queries using ONLY the 2 Retained Relevance Vectors x1=(2,2), x3=(-2,-2):
x_rvs = np.array([[2.0, 2.0], [-2.0, -2.0]])
w_rvs = np.array([3.0, -3.0])
sigmoid = lambda z: 1.0 / (1.0 + np.exp(-z))

def eval_rvm_query(x_q, var_s2=0.40, gamma_rbf=0.25):
    k_vec = np.exp(-gamma_rbf * np.sum((x_rvs - x_q) ** 2, axis=1))
    mu_a = float(np.dot(w_rvs, k_vec))
    p_plugin = float(sigmoid(mu_a))
    kappa = 1.0 / np.sqrt(1.0 + (np.pi / 8.0) * var_s2)
    p_mackay = float(sigmoid(kappa * mu_a))
    return k_vec, mu_a, p_plugin, p_mackay

k_12, mu_12, pp_12, pm_12 = eval_rvm_query(np.array([1.0, 2.0]), var_s2=0.40)
_, mu_00, _, pm_00 = eval_rvm_query(np.array([0.0, 0.0]), var_s2=0.40)

assert np.isclose(mu_12, 3.0 * np.exp(-0.25) - 3.0 * np.exp(-6.25))
assert pm_12 < pp_12 and abs(pm_12 - 0.8972) < 0.002  # MacKay softens 91.14% -> 89.72% cleanly!
assert np.isclose(mu_00, 0.0) and np.isclose(pm_00, 0.5)

print("PART A (ARD PRECISION PRUNING TABLE):")
for idx, (wj, ao, gj, an) in enumerate(zip(w_mp, alpha_old, gamma, alpha_new), 1):
    tag = "RETAIN_RV" if an < ao else "PRUNE -> inf"
    print(f"  Basis {idx}: w={wj:+5.2f}, alpha_old={ao:5.2f} -> gamma={gj:6.4f}, alpha_new={an:7.3f} ({tag})")
print(f"PART B Query (1,2): K={np.round(k_12,4).tolist()} -> mu_a={mu_12:.4f} | PlugIn={pp_12:.4f} vs MacKay={pm_12:.4f}")
print(f"Symmetric Midpoint (0,0) -> P={pm_00:.4f} (Exact 50/50 Neutral!) | PASS")
