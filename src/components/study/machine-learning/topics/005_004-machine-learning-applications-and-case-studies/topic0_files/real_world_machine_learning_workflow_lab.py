import numpy as np

# Topic 0 Lab: End-to-End Leakage-Proof Split, Baseline Floor, Bayes Cost Cutoff & PSI Check
rng = np.random.default_rng(42)
n = 400
months = np.repeat(np.arange(1, 9), n // 8)
score = rng.normal(0, 1, n)
prob_true = 1.0 / (1.0 + np.exp(-(1.8 * score - 1.4)))
y = (rng.uniform(0, 1, n) < prob_true).astype(int)

# Stage 2: Strict Temporal Split (Months 1-6 Train, Months 7-8 Sealed Test)
train_mask = months <= 6
test_mask = months >= 7
assert np.max(months[train_mask]) < np.min(months[test_mask])

# Stage 3: Fit Standardizer Strictly on Train!
mu, sd = score[train_mask].mean(), score[train_mask].std()
z_tr = (score[train_mask] - mu) / sd
z_te = (score[test_mask] - mu) / sd

# Fit 1D Logistic Score via Gradient Descent cleanly
w, b = 0.0, 0.0
for _ in range(400):
    p = 1.0 / (1.0 + np.exp(-(w * z_tr + b)))
    w -= 0.2 * np.mean((p - y[train_mask]) * z_tr)
    b -= 0.2 * np.mean(p - y[train_mask])

p_te = 1.0 / (1.0 + np.exp(-(w * z_te + b)))

# Stage 4: Bayes Cost Cutoff (FP=100, FN=900 -> tau* = 0.10)
c_fp, c_fn = 100.0, 900.0
tau_star = c_fp / (c_fp + c_fn)

def eval_loss(tau):
    pred = (p_te >= tau).astype(int)
    fp = np.sum((pred == 1) & (y[test_mask] == 0))
    fn = np.sum((pred == 0) & (y[test_mask] == 1))
    return float(fp * c_fp + fn * c_fn)

loss_naive = eval_loss(0.50)
loss_opt = eval_loss(tau_star)
assert loss_opt <= loss_naive

# Stage 5: Population Stability Index (PSI) across 4 quantile bins
bins = np.quantile(score[train_mask], [0.0, 0.25, 0.50, 0.75, 1.0])
tr_hist, _ = np.histogram(score[train_mask], bins=bins)
te_hist, _ = np.histogram(score[test_mask], bins=bins)
tr_p = np.clip(tr_hist / tr_hist.sum(), 1e-4, 1.0)
te_p = np.clip(te_hist / te_hist.sum(), 1e-4, 1.0)
psi = float(np.sum((te_p - tr_p) * np.log(te_p / tr_p)))

print(f"Temporal Train={train_mask.sum()}, Test={test_mask.sum()} | Fitted w={w:.3f}, b={b:.3f}")
print(f"Loss @ 0.50 = {loss_naive:.0f} vs Bayes Cutoff (tau*={tau_star:.2f}) Loss = {loss_opt:.0f}")
print(f"Production Drift Check PSI = {psi:.4f} ({'STABLE' if psi < 0.10 else 'SHIFT'}) | PASS")

