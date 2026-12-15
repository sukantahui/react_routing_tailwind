import numpy as np

# Topic 6 Lab: Customer Churn Prediction, Decile Lift@10% & Retention ROI
rng = np.random.default_rng(23)
n = 500
usage_ratio = rng.uniform(0.25, 1.25, n)   # <1 means usage declining!
tickets_30d = rng.integers(0, 6, n)
ltv = rng.uniform(1200.0, 9000.0, n)

logit = -2.4 * usage_ratio + 0.55 * tickets_30d - 0.8
p_true = 1.0 / (1.0 + np.exp(-logit))
y_churn = (rng.uniform(0, 1, n) < p_true).astype(int)

# Temporal split (350 earlier snapshots -> 150 later snapshots)
X = np.column_stack([usage_ratio, tickets_30d])
X_tr, X_te = X[:350], X[350:]
y_tr, y_te, ltv_te = y_churn[:350], y_churn[350:], ltv[350:]

mu, sd = X_tr.mean(0), X_tr.std(0)
Z_tr, Z_te = (X_tr - mu) / sd, (X_te - mu) / sd
w, b = np.zeros(2), 0.0
for _ in range(500):
    p = 1.0 / (1.0 + np.exp(-(Z_tr @ w + b)))
    w -= 0.15 * ((Z_tr.T @ (p - y_tr)) / len(y_tr))
    b -= 0.15 * np.mean(p - y_tr)

scores = 1.0 / (1.0 + np.exp(-(Z_te @ w + b)))
top10 = max(1, int(0.10 * len(y_te)))
top_idx = np.argsort(-scores)[:top10]
base_rate = float(np.mean(y_te))
top_rate = float(np.mean(y_te[top_idx]))
lift_10 = top_rate / max(1e-6, base_rate)

# Expected Net Save Value assuming Save_Prob=0.35 & Offer Cost Rs 300
exp_save = scores * 0.35 * ltv_te - 300.0
profitable_calls = int(np.sum(exp_save > 0))

assert lift_10 > 1.5
print(f"Test Churn Base={base_rate:.2%} | Top-10% Rate={top_rate:.2%} -> Lift@10% = {lift_10:.2f}x")
print(f"LTV-Aware Profitable Outreach Customers = {profitable_calls}/{len(y_te)} | PASS")

