import numpy as np

# Topic 3 Lab: Proving Batch vs Sequential Posterior Equivalence + Conjugate Precision Shrinkage!
# 1. Exact Gaussian Conjugate Update: Batch D=[D1, D2] vs Streaming D1 -> D2
mu_0, sd_0 = 0.0, 2.0
tau_0 = 1.0 / (sd_0 ** 2)   # 0.25
sigma = 1.5                 # Known observation SD
tau_obs = 1.0 / (sigma ** 2)

rng = np.random.default_rng(303)
D1 = rng.normal(2.2, sigma, size=10)
D2 = rng.normal(2.2, sigma, size=25)
D_all = np.concatenate([D1, D2])

def bayes_gauss_update(m0, t0, data):
    n = len(data)
    t_post = t0 + n * tau_obs
    m_post = (t0 * m0 + np.sum(data) * tau_obs) / t_post
    return m_post, t_post

# One-shot Batch Posterior
mu_batch, tau_batch = bayes_gauss_update(mu_0, tau_0, D_all)

# Streaming Sequential Posterior (Day 1 -> Day 2)
mu_step1, tau_step1 = bayes_gauss_update(mu_0, tau_0, D1)
mu_seq, tau_seq = bayes_gauss_update(mu_step1, tau_step1, D2)

assert np.isclose(mu_batch, mu_seq, atol=1e-12)
assert np.isclose(tau_batch, tau_seq, atol=1e-12)
assert tau_seq > tau_step1 > tau_0  # Epistemic variance strictly drops!

# 2. Rare-Event Inverse Fallacy Check: Prevalence=0.002, Sens=0.99, FP=0.01
p_dis = 0.002
p_pos_given_dis, p_pos_given_hlth = 0.99, 0.01
p_pos = p_pos_given_dis * p_dis + p_pos_given_hlth * (1.0 - p_dis)
p_dis_given_pos = (p_pos_given_dis * p_dis) / p_pos
assert 0.16 < p_dis_given_pos < 0.17

print(f"Batch vs Sequential Mu = {mu_batch:.6f} == {mu_seq:.6f} (Tau={tau_seq:.4f}) -> IDENTICAL!")
print(f"Rare Disease P(Disease | +) despite 99% test = {p_dis_given_pos:.2%} (Base-rate caution!) | PASS")
