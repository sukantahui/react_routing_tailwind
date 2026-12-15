import numpy as np

# Topic 14 Lab: Dataset Selection Bias vs Stratified Recovery
rng = np.random.default_rng(104)
# True underlying population: 50% Urban (Group 0) + 50% Rural (Group 1) with DIFFERENT response curve!
n_urban, n_rural = 400, 400
x_u = rng.normal(0, 1, n_urban)
x_r = rng.normal(0, 1, n_rural)
# Rural baseline slightly higher positive need (+1.0 slope shift)
y_u = (x_u > 0.2).astype(int)
y_r = (x_r + 0.9 > 0.2).astype(int)

# Flawed Collection: 92% Urban, 8% Rural!
X_biased = np.concatenate([x_u[:368], x_r[:32]])
Y_biased = np.concatenate([y_u[:368], y_r[:32]])

# Balanced Collection: 50% Urban, 50% Rural!
X_bal = np.concatenate([x_u[:200], x_r[:200]])
Y_bal = np.concatenate([y_u[:200], y_r[:200]])

def fit_threshold(x, y):
    # Optimal simple 1D cutoff minimizing error on training dataset
    cand = np.linspace(-1.5, 1.5, 61)
    errs = [np.mean((x >= t) != y) for t in cand]
    return float(cand[int(np.argmin(errs))])

t_biased = fit_threshold(X_biased, Y_biased)
t_balanced = fit_threshold(X_bal, Y_bal)

# Test on untouched Rural Holdout!
rural_err_biased = float(np.mean((x_r[200:] >= t_biased) != y_r[200:]))
rural_err_bal = float(np.mean((x_r[200:] >= t_balanced) != y_r[200:]))

assert rural_err_bal < rural_err_biased
print(f"Biased 92/8 Sample Cutoff={t_biased:+.2f} -> Rural Holdout Error = {rural_err_biased:.2%}")
print(f"Balanced 50/50 Cutoff={t_balanced:+.2f} -> Rural Holdout Error = {rural_err_bal:.2%} | PASS")

