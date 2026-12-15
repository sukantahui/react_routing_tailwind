import numpy as np

# Topic 11 Lab: Loan Underwriting — Calibrated PD*, Portfolio Profit & Reason Codes
rng = np.random.default_rng(66)
n = 400
dti = rng.uniform(0.10, 0.72, n)         # Debt-to-Income ratio
late_cnt = rng.integers(0, 4, n)         # Past 12m delinquencies
util = rng.uniform(0.05, 0.98, n)        # Revolving credit utilization

z_def = 3.6 * dti + 0.85 * late_cnt + 2.2 * util - 4.7
p_true = 1.0 / (1.0 + np.exp(-z_def))
y_def = (rng.uniform(0, 1, n) < p_true).astype(int)

# Chronological origination split (280 past -> 120 recent)
X = np.column_stack([dti, late_cnt, util])
X_tr, X_te = X[:280], X[280:]
y_tr, y_te = y_def[:280], y_def[280:]

mu, sd = X_tr.mean(0), X_tr.std(0)
Z_tr, Z_te = (X_tr - mu) / sd, (X_te - mu) / sd
w, b = np.zeros(3), 0.0
for _ in range(600):
    p = 1.0 / (1.0 + np.exp(-(Z_tr @ w + b)))
    w -= 0.18 * ((Z_tr.T @ (p - y_tr)) / len(y_tr))
    b -= 0.18 * np.mean(p - y_tr)

# Sanity: Monotonic weights! Higher DTI, Late Count, Utilization -> Positive risk weight!
assert np.all(w > 0)

pd_te = 1.0 / (1.0 + np.exp(-(Z_te @ w + b)))
margin, lgd = 12000.0, 88000.0
pd_star = margin / (margin + lgd)  # 0.12 break-even default threshold!

def realized_profit(threshold):
    app = pd_te < threshold
    net = np.where(y_te[app] == 0, margin, -lgd)
    return int(app.sum()), float(np.sum(net))

cnt50, prof50 = realized_profit(0.50)
cnt_star, prof_star = realized_profit(pd_star)

assert prof_star > prof50
# Emit Reason Code for highest-risk rejected test applicant
worst = int(np.argmax(pd_te))
names = ["High DTI", "Past Delinquencies", "High Utilization"]
contribs = Z_te[worst] * w
top_reason = names[int(np.argmax(contribs))]

print(f"Monotonic Risk Weights [DTI, Late, Util] = {np.round(w, 2)} (All > 0!)")
print(f"0.50 Naive Rule: Approved={cnt50} -> Realized Portfolio Profit = Rs {prof50:,.0f}")
print(f"Bayes PD*={pd_star:.2f} Rule: Approved={cnt_star} -> Realized Profit = Rs {prof_star:,.0f}")
print(f"Highest-Risk Applicant PD={pd_te[worst]:.2f} | Primary Adverse-Action Reason: '{top_reason}' | PASS")

