import numpy as np

# Topic 0 Lab: Problem Definition Audit — Asymmetric Cost Charter & Baseline Utility Floor
rng = np.random.default_rng(10)
n = 300
# Simulated simple screening problem where missing positive costs 9x false alarm (tau* = 0.10!)
c_fp, c_fn = 100.0, 900.0
tau_star = c_fp / (c_fp + c_fn)

# Calibrated probability predictions where y_true matches true conditional risk P(Y=1|x)
x_lat = rng.normal(-2.0, 1.4, n)
score = 1.0 / (1.0 + np.exp(-x_lat))
y_true = (rng.uniform(0, 1, n) < score).astype(int)

def charter_loss(threshold):
    pred = (score >= threshold).astype(int)
    fp = int(np.sum((pred == 1) & (y_true == 0)))
    fn = int(np.sum((pred == 0) & (y_true == 1)))
    return fp, fn, float(fp * c_fp + fn * c_fn)

fp_all0, fn_all0, loss_dummy = charter_loss(1.01)  # Majority Dummy (all 0s)
fp_50, fn_50, loss_naive50 = charter_loss(0.50)    # Unaligned 0.50 accuracy default
fp_opt, fn_opt, loss_opt = charter_loss(tau_star)  # Cost-chartered Bayes tau* = 0.10!

assert loss_opt < loss_naive50 and loss_opt < loss_dummy
print(f"Problem Charter: Target Base={y_true.mean():.1%} | C_FP={c_fp:.0f}, C_FN={c_fn:.0f} -> Optimal tau*={tau_star:.2f}")
print(f"  Majority Dummy (All 0): FP={fp_all0}, FN={fn_all0} -> Loss = Rs {loss_dummy:,.0f}")
print(f"  Naive 0.50 Cutoff     : FP={fp_50}, FN={fn_50} -> Loss = Rs {loss_naive50:,.0f}")
print(f"  Charter Bayes tau*    : FP={fp_opt}, FN={fn_opt} -> Loss = Rs {loss_opt:,.0f} | PASS")

