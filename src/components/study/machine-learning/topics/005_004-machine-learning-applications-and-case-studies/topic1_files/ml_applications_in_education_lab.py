import numpy as np

# Topic 1 Lab: Education Early-Warning Recall@K vs Leaky Midterm Features
rng = np.random.default_rng(7)
n = 300
att_wk4 = rng.uniform(0.45, 1.0, n)        # Valid Week-4 feature
lab_wk4 = rng.uniform(0.30, 1.0, n)        # Valid Week-4 feature
z = -7.0 * att_wk4 - 5.0 * lab_wk4 + 7.2
p_fail = 1.0 / (1.0 + np.exp(-z))
y_fail = (rng.uniform(0, 1, n) < p_fail).astype(int)

# Temporal cohort split (Batch A train 200, Batch B test 100)
X_tr = np.column_stack([att_wk4[:200], lab_wk4[:200]])
X_te = np.column_stack([att_wk4[200:], lab_wk4[200:]])
y_tr, y_te = y_fail[:200], y_fail[200:]

# Fit standardized Logistic Regression on Valid Week-4 Features
mu, sd = X_tr.mean(0), X_tr.std(0)
Z_tr, Z_te = (X_tr - mu) / sd, (X_te - mu) / sd
w, b = np.zeros(2), 0.0
for _ in range(500):
    p = 1.0 / (1.0 + np.exp(-(Z_tr @ w + b)))
    w -= 0.15 * ((Z_tr.T @ (p - y_tr)) / len(y_tr))
    b -= 0.15 * np.mean(p - y_tr)

risk_te = 1.0 / (1.0 + np.exp(-(Z_te @ w + b)))
K = 25  # Counselor slot cap (top 25%)
top_k_idx = np.argsort(-risk_te)[:K]
recall_at_k = float(y_te[top_k_idx].sum() / max(1, y_te.sum()))
naive_random_recall = K / len(y_te)

assert recall_at_k > naive_random_recall + 0.15
print(f"Batch Test At-Risk Count={y_te.sum()}/{len(y_te)} | Weights w={np.round(w, 2)}")
print(f"Counselor Capacity K={K}: Week-4 Recall@K = {recall_at_k:.2%} vs Random {naive_random_recall:.2%} | PASS")

