import numpy as np

# Topic 10 Lab: Argmax Monotonic Equivalence, Cost-Optimal Bayes Thresholding & Temperature Calibration!
rng = np.random.default_rng(770)

def softmax(Z, T=1.0):
    Zs = (Z / T) - np.max(Z / T, axis=1, keepdims=True)
    ex = np.exp(Zs)
    return ex / np.sum(ex, axis=1, keepdims=True)

# 1. Argmax(z) == Argmax(Softmax(z)) Exact Verification on 500 Random 6-Class Logit Rows!
Z_mc = rng.normal(0, 3.0, (500, 6))
P_mc = softmax(Z_mc)
assert np.array_equal(np.argmax(Z_mc, axis=1), np.argmax(P_mc, axis=1))

# 2. Cost-Skewed Decision Thresholding: C_FN = 15, C_FP = 1 -> Optimal Bayes Cutoff = 1 / 16 = 0.0625!
N = 2000
z_bin = rng.normal(-2.2, 1.4, N)  # ~10-12% positive prevalence!
p_true = 1.0 / (1.0 + np.exp(-z_bin))
y_obs  = (rng.random(N) < p_true).astype(int)

def eval_cost(tau, c_fn=15.0, c_fp=1.0):
    pred = (p_true >= tau).astype(int)
    fn = int(np.sum((pred == 0) & (y_obs == 1)))
    fp = int(np.sum((pred == 1) & (y_obs == 0)))
    return fn * c_fn + fp * c_fp

cost_05  = eval_cost(0.50)
tau_opt  = 1.0 / (1.0 + 15.0)  # Exact 0.0625!
cost_opt = eval_cost(tau_opt)
assert cost_opt < cost_05 * 0.65

# 3. Temperature Scaling (T > 1) reduces overconfident Negative Log-Likelihood on over-scaled logits!
logits_over = Z_mc * 3.0  # Artificially 3x overconfident!
true_probs  = softmax(Z_mc, T=1.0)
y_samp = np.array([rng.choice(6, p=row) for row in true_probs])
nll_t1 = float(-np.mean(np.log(softmax(logits_over, T=1.0)[np.arange(500), y_samp] + 1e-15)))
nll_t3 = float(-np.mean(np.log(softmax(logits_over, T=3.0)[np.arange(500), y_samp] + 1e-15)))
assert nll_t3 < nll_t1  # Exact calibration recovery!

print(f"Argmax Match=500/500 | Cost: tau=0.50 ({cost_05:.0f}) vs Optimal tau=0.0625 ({cost_opt:.0f}) | Calib NLL: T=1 ({nll_t1:.3f}) -> T=3 ({nll_t3:.3f}) | PASS")
