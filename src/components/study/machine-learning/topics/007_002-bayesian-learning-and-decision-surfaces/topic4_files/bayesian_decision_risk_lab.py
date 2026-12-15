import numpy as np

# Topic 4 Lab: Verifying Bayes Optimal Asymmetric Cutoff & Irreducible Bayes Error Rate R*!
rng = np.random.default_rng(404)
# Overlapping 1D Gaussians: C0 ~ N(-1, 1), C1 ~ N(+1, 1), P(C1) = 0.25
N = 60000
p_c1_prior = 0.25
y = (rng.random(N) < p_c1_prior).astype(int)
x = np.where(y == 1, rng.normal(1.0, 1.0, N), rng.normal(-1.0, 1.0, N))

def gauss_pdf(v, mu, sd=1.0):
    return np.exp(-0.5 * ((v - mu) / sd) ** 2) / (sd * np.sqrt(2.0 * np.pi))

# Exact True Calibrated Posterior P(C1 | x)
lik0 = (1.0 - p_c1_prior) * gauss_pdf(x, -1.0)
lik1 = p_c1_prior * gauss_pdf(x, +1.0)
post_c1 = lik1 / (lik0 + lik1)

# Asymmetric Cost Matrix: Missing C1 (L_FN=9.0) hurts 9x more than False Positive (L_FP=1.0)
L_FP, L_FN = 1.0, 9.0
bayes_cutoff = L_FP / (L_FP + L_FN)  # Exact 0.1000!

def avg_cost(preds):
    fp = np.sum((preds == 1) & (y == 0))
    fn = np.sum((preds == 0) & (y == 1))
    return (L_FP * fp + L_FN * fn) / N

cost_naive_50 = avg_cost((post_c1 > 0.50).astype(int))
cost_bayes_opt = avg_cost((post_c1 > bayes_cutoff).astype(int))

# Verify grid sweep over cutoffs [0.02..0.90] confirms Bayes cutoff sits at exact minimum expected cost!
sweep_costs = [avg_cost((post_c1 > c).astype(int)) for c in np.linspace(0.02, 0.90, 45)]
assert cost_bayes_opt <= min(sweep_costs) + 0.003
assert cost_bayes_opt < cost_naive_50 * 0.55  # Massive risk savings over naive 0.50!

# Check Fraud Case Study: p=0.08, L_FP=15, L_FN=400
r_allow = 400.0 * 0.08    # 32.0
r_block = 15.0 * 0.92     # 13.8
assert r_block < r_allow

print(f"Naive 0.50 Cutoff Avg Cost = ${cost_naive_50:.4f} vs Bayes Optimal (t={bayes_cutoff:.2f}) = ${cost_bayes_opt:.4f}")
print(f"Fraud Check @ p=0.08: R(Block)=${r_block:.2f} < R(Allow)=${r_allow:.2f} -> Action: BLOCK | PASS")
