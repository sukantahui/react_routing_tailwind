import numpy as np

# Topic 0 Lab: MLE Bluffing vs Bayesian Posterior Distribution & Predictive Averaging!
# Coin-flip / Conversion trial: 4 successes in 4 trials (HHHH!)
wins, trials = 4, 4
theta_mle = wins / trials  # 1.000 -> predicts zero probability of failure!

# Uniform Prior Beta(alpha0=1, beta0=1) -> Posterior Beta(alpha0+wins, beta0+losses)
alpha0, beta0 = 1.0, 1.0
alpha_post = alpha0 + wins      # 5.0
beta_post = beta0 + (trials - wins)  # 1.0

# Exact Posterior Predictive mean E[theta | D] = alpha_post / (alpha_post + beta_post)
p_next_bayes = alpha_post / (alpha_post + beta_post)
post_var = (alpha_post * beta_post) / (((alpha_post + beta_post) ** 2) * (alpha_post + beta_post + 1.0))

# Compare Discrete Hypothesis Updating across 5 candidate bias coins
H_grid = np.array([0.1, 0.3, 0.5, 0.7, 0.9])
P_prior = np.array([0.10, 0.20, 0.40, 0.20, 0.10])  # Skeptical fair-coin peak at 0.5
likelihoods = (H_grid ** wins) * ((1.0 - H_grid) ** (trials - wins))
evidence = float(np.sum(likelihoods * P_prior))
P_post = (likelihoods * P_prior) / evidence
bma_pred = float(np.sum(H_grid * P_post))

assert np.isclose(np.sum(P_post), 1.0)
assert abs(theta_mle - 1.0) < 1e-9
assert 0.75 < p_next_bayes < 0.90  # Calibrated: ~83.3%, NOT 100%!
assert P_post[-1] > P_post[2]       # Evidence shifts mass strongly toward 0.9!

print(f"MLE Point Estimate (4/4 H)   = {theta_mle:.3f} (Overconfident -> predicts Tails=0%!)")
print(f"Bayes Predictive Beta(1,1)   = {p_next_bayes:.4f} (SD={np.sqrt(post_var):.4f})")
print(f"Discrete Grid Posterior Mass = {np.round(P_post, 4)} | BMA E[Head] = {bma_pred:.4f} | PASS")
