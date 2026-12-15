import numpy as np

# Topic 18 Lab (Example Project 4): Complete End-to-End Loan Approval Underwriting Capstone
rng = np.random.default_rng(1818)
n = 500
group_B = rng.binomial(1, 0.35, n)       # Unprivileged attribute (audited, excluded from predictors!)
dti = rng.uniform(0.10, 0.72, n)
late = rng.integers(0, 4, n)
util = rng.uniform(0.05, 0.96, n)

z_def = 3.8 * dti + 0.85 * late + 2.3 * util - 4.7
y_def = (rng.uniform(0, 1, n) < (1.0 / (1.0 + np.exp(-z_def)))).astype(int)

# 1. Seal Future Origination Cohort (last 150) upfront!
X = np.column_stack([dti, late, util])
X_pool, X_fut = X[:350], X[350:]
y_pool, y_fut = y_def[:350], y_def[350:]
gB_fut = group_B[350:]

margin, lgd = 12000.0, 88000.0
pd_star = margin / (margin + lgd)  # 0.12 exact Bayes approval ceiling!

def portfolio_profit(yt, pd_est, cutoff):
    approve = pd_est < cutoff
    return int(approve.sum()), float(np.sum(np.where(yt[approve] == 0, margin, -lgd)))

# 2. 5-Fold CV Scaled Monotonic Logistic Tuning vs Naive DTI Rule
best_l2, best_prof = 0.05, -1e18
folds = np.array_split(np.arange(350), 5)
for l2 in [0.01, 0.1, 1.0]:
    profs = []
    for k in range(5):
        va = folds[k]; tr = np.setdiff1d(np.arange(350), va)
        mu, sd = X_pool[tr].mean(0), X_pool[tr].std(0)
        Ztr, Zva = (X_pool[tr] - mu) / sd, (X_pool[va] - mu) / sd
        w, b = np.zeros(3), 0.0
        for _ in range(550):
            p = 1.0 / (1.0 + np.exp(-(Ztr @ w + b)))
            w -= 0.18 * ((Ztr.T @ (p - y_pool[tr])) / len(tr) + l2 * w)
            b -= 0.18 * np.mean(p - y_pool[tr])
        p_va = 1.0 / (1.0 + np.exp(-(Zva @ w + b)))
        _, pf = portfolio_profit(y_pool[va], p_va, pd_star)
        profs.append(pf)
    if np.mean(profs) > best_prof:
        best_prof, best_l2 = float(np.mean(profs)), l2

# 3. Refit 100% Train_Pool -> Certify ONCE on Sealed Future Cohort!
mu, sd = X_pool.mean(0), X_pool.std(0)
Zpool, Zfut = (X_pool - mu) / sd, (X_fut - mu) / sd
w, b = np.zeros(3), 0.0
for _ in range(600):
    p = 1.0 / (1.0 + np.exp(-(Zpool @ w + b)))
    w -= 0.18 * ((Zpool.T @ (p - y_pool)) / len(y_pool) + best_l2 * w)
    b -= 0.18 * np.mean(p - y_pool)

assert np.all(w > 0)  # Strict monotonic risk check: DTI, Late, Util all increase default odds!
pd_fut = 1.0 / (1.0 + np.exp(-(Zfut @ w + b)))
pd_pool = 1.0 / (1.0 + np.exp(-(Zpool @ w + b)))

cnt_50, prof_50 = portfolio_profit(y_fut, pd_fut, 0.50)
cnt_star, prof_star = portfolio_profit(y_fut, pd_fut, pd_star)

# 4. Adverse-Action Reason Code + Four-Fifths DI Audit + Score PSI
worst_i = int(np.argmax(pd_fut))
drivers = ["High DTI", "Past Delinquencies", "Credit Utilization"]
reason_1 = drivers[int(np.argmax(Zfut[worst_i] * w))]

app_B = float(np.mean(pd_fut[gB_fut == 1] < pd_star))
app_A = float(np.mean(pd_fut[gB_fut == 0] < pd_star))
di = app_B / max(1e-9, app_A)

bins = np.linspace(0, 1, 6)
h_p = np.clip(np.histogram(pd_pool, bins=bins)[0] / len(pd_pool), 1e-4, 1.0)
h_f = np.clip(np.histogram(pd_fut, bins=bins)[0] / len(pd_fut), 1e-4, 1.0)
psi = float(np.sum((h_f - h_p) * np.log(h_f / h_p)))

assert prof_star > prof_50 and di >= 0.80 and psi < 0.25
print(f"Monotonic Weights [DTI, Late, Util] = {np.round(w, 2)} (All > 0!)")
print(f"Flat 0.50 Cutoff (Approved={cnt_50:3d}) -> Profit = Rs {prof_50:,.0f}")
print(f"Bayes PD*={pd_star:.2f} (Approved={cnt_star:3d}) -> Profit = Rs {prof_star:,.0f} (L2={best_l2})")
print(f"Top Denial #{worst_i} PD={pd_fut[worst_i]:.2f} Reason='{reason_1}' | DI={di:.2f} (>=0.80) | PSI={psi:.4f} -> PASS")

