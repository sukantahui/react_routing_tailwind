import numpy as np

# Topic 20 Lab (Mini Project Capstone): Full 6-Gate Production ML Pipeline Certification!
rng = np.random.default_rng(2026)
n = 500
group_B = rng.binomial(1, 0.35, n)       # Unprivileged subgroup indicator (audited, NEVER fed blindly as penalty!)
score_dti = rng.uniform(0.10, 0.70, n)
past_late = rng.integers(0, 4, n)
income_k = rng.uniform(25.0, 140.0, n)

logit = 3.5 * score_dti + 0.80 * past_late - 0.02 * income_k - 0.85
y = (rng.uniform(0, 1, n) < (1.0 / (1.0 + np.exp(-logit)))).astype(int)  # 1 = Default Risk!

# Gate 1: Seal Future Test Cohort (last 150) upfront!
X_raw = np.column_stack([score_dti, past_late, income_k])
X_pool, X_test = X_raw[:350], X_raw[350:]
y_pool, y_test = y[:350], y[350:]
gB_test = group_B[350:]

# Gate 2: Baseline Floor + 5-Fold CV Scaled Logistic Showdown (C_FP=10k margin miss vs C_FN=80k default -> tau* = 10/90 = 0.11!)
c_fp, c_fn = 10000.0, 80000.0
tau_star = c_fp / (c_fp + c_fn)

def net_profit(yt, p_est, tau):
    approve = p_est < tau
    return float(np.sum(np.where(yt[approve] == 0, c_fp, -c_fn)))

dummy_pool_prob = np.full(len(y_pool), float(np.mean(y_pool)))
cv_profits_log, cv_profits_rule = [], []
folds = np.array_split(np.arange(350), 5)
for k in range(5):
    va = folds[k]; tr = np.setdiff1d(np.arange(350), va)
    mu, sd = X_pool[tr].mean(0), X_pool[tr].std(0)
    Ztr, Zva = (X_pool[tr] - mu) / sd, (X_pool[va] - mu) / sd
    w, b = np.zeros(3), 0.0
    for _ in range(550):
        p = 1.0 / (1.0 + np.exp(-(Ztr @ w + b)))
        w -= 0.18 * ((Ztr.T @ (p - y_pool[tr])) / len(tr) + 0.05 * w)
        b -= 0.18 * np.mean(p - y_pool[tr])
    p_va = 1.0 / (1.0 + np.exp(-(Zva @ w + b)))
    cv_profits_log.append(net_profit(y_pool[va], p_va, tau_star))
    # Rule baseline: flag high DTI >= 0.48
    rule_p = np.where(X_pool[va, 0] >= 0.48, 0.80, 0.05)
    cv_profits_rule.append(net_profit(y_pool[va], rule_p, tau_star))

# Gate 3: Refit Champion on 100% Train_Pool -> Certify ONCE on Sealed Future Test
mu, sd = X_pool.mean(0), X_pool.std(0)
Zpool, Ztest = (X_pool - mu) / sd, (X_test - mu) / sd
w, b = np.zeros(3), 0.0
for _ in range(600):
    p = 1.0 / (1.0 + np.exp(-(Zpool @ w + b)))
    w -= 0.18 * ((Zpool.T @ (p - y_pool)) / len(y_pool) + 0.05 * w)
    b -= 0.18 * np.mean(p - y_pool)

p_test = 1.0 / (1.0 + np.exp(-(Ztest @ w + b)))
test_prof_star = net_profit(y_test, p_test, tau_star)
test_prof_50 = net_profit(y_test, p_test, 0.50)

# Gate 4: Fairness Disparate Impact Audit (Approval Rate Group B vs Group A)
app_B = np.mean(p_test[gB_test == 1] < tau_star)
app_A = np.mean(p_test[gB_test == 0] < tau_star)
di_ratio = float(app_B / max(1e-9, app_A))

# Gate 5: Production Baseline PSI Drift Gate (<0.10 safe!)
p_pool = 1.0 / (1.0 + np.exp(-(Zpool @ w + b)))
bins = np.linspace(0.0, 1.0, 6)
tr_h = np.clip(np.histogram(p_pool, bins=bins)[0] / len(p_pool), 1e-4, 1.0)
te_h = np.clip(np.histogram(p_test, bins=bins)[0] / len(p_test), 1e-4, 1.0)
psi = float(np.sum((te_h - tr_h) * np.log(te_h / tr_h)))

assert np.mean(cv_profits_log) > np.mean(cv_profits_rule)
assert test_prof_star > test_prof_50
assert di_ratio >= 0.80 and psi < 0.25

print(f"Gate 2 CV Avg Net Profit: Rule=Rs {np.mean(cv_profits_rule):,.0f} vs Tuned LogReg=Rs {np.mean(cv_profits_log):,.0f}")
print(f"Gate 3 Sealed Test Profit: @0.50=Rs {test_prof_50:,.0f} -> @Bayes tau*={tau_star:.2f}=Rs {test_prof_star:,.0f}")
print(f"Gate 4 Fairness Check: Approval B={app_B:.2f} / A={app_A:.2f} -> Disparate Impact = {di_ratio:.2f} (>=0.80 OK)")
print(f"Gate 5 Score Drift Check: PSI = {psi:.4f} (<0.25 OK) -> RELEASE SIGN-OFF PASS!")

