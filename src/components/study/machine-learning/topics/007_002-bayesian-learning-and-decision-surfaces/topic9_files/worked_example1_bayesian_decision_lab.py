import numpy as np

# Topic 9 Lab: Exact Verification of Worked Example 1 (Industrial Turbine Crack Bayesian Decision!)
p_crack = 0.02
p_safe = 1.0 - p_crack
sens = 0.95          # P(+ | Crack)
fp_rate = 0.08       # P(+ | Safe)

# Step 1 & 2: Exact Bayes Posterior for Alarm (+) and Quiet (-)
j_pos_crack = sens * p_crack                 # 0.0190
j_pos_safe  = fp_rate * p_safe               # 0.0784
ev_pos      = j_pos_crack + j_pos_safe       # 0.0974
p_crack_pos = j_pos_crack / ev_pos           # 0.19507187 -> 19.51%

j_neg_crack = (1.0 - sens) * p_crack         # 0.0010
j_neg_safe  = (1.0 - fp_rate) * p_safe       # 0.9016
ev_neg      = j_neg_crack + j_neg_safe       # 0.9026
p_crack_neg = j_neg_crack / ev_neg           # 0.0011079 -> 0.111%

# Step 3: Expected Risks (Costs in $1,000s: L_Shut_Safe = 2, L_Run_Crack = 100)
L_FP, L_FN = 2.0, 100.0
r_run_pos  = L_FN * p_crack_pos              # $19.507k
r_shut_pos = L_FP * (1.0 - p_crack_pos)      # $1.610k
cutoff = L_FP / (L_FP + L_FN)                # 0.01961 (1.96%)

assert abs(p_crack_pos - (190.0 / 974.0)) < 1e-12
assert p_crack_pos < 0.50 and p_crack_pos > cutoff
assert r_shut_pos < r_run_pos and p_crack_neg < cutoff

# Step 4: Two Sequential Positive Tests Check (Using p_crack_pos as Prior for 2nd Scan sens=0.90, fp=0.08)
p_crack_two_pos = (0.90 * p_crack_pos) / (0.90 * p_crack_pos + 0.08 * (1.0 - p_crack_pos))
assert 0.73 < p_crack_two_pos < 0.74

# Step 5: Monte Carlo 100,000 Blades Total Cost Audit
rng = np.random.default_rng(909)
N = 100000
true_crack = rng.random(N) < p_crack
alarm = np.where(true_crack, rng.random(N) < sens, rng.random(N) < fp_rate)

# Naive Rule (Threshold 0.50 -> Never Shuts Down since 19.51% < 50%) vs Bayes Rule (Shut if Alarm)
cost_naive = np.mean(np.where(true_crack, L_FN, 0.0))
cost_bayes = np.mean(np.where(alarm, np.where(true_crack, 0.0, L_FP), np.where(true_crack, L_FN, 0.0)))
assert cost_bayes < cost_naive * 0.20  # Saves > 80% of catastrophic blade failures!

print(f"Posterior P(Crack | +) = {p_crack_pos:.2%} | P(Crack | -) = {p_crack_neg:.3%} | 2nd Scan (+) = {p_crack_two_pos:.2%}")
print(f"Alarm Risks: R(Run)=${r_run_pos:.2f}k vs R(Shut)=${r_shut_pos:.2f}k (Cutoff={cutoff:.2%})")
print(f"100k Simulation Mean Cost/Blade: Naive=${cost_naive:.3f}k -> Bayes Optimal=${cost_bayes:.3f}k | PASS")
