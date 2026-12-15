import numpy as np

# Topic 17 Lab (Worked Example 1): Complete End-to-End Student Risk Case Study
rng = np.random.default_rng(171)
n = 360
is_rural = rng.binomial(1, 0.35, n)
att = rng.uniform(0.45, 1.0, n)
labs = rng.uniform(0.30, 1.0, n)
quiz1 = rng.uniform(0.30, 1.0, n)

logit = -4.0 * att - 2.8 * labs - 2.0 * quiz1 + 5.2
p_fail = 1.0 / (1.0 + np.exp(-logit))
y = (rng.uniform(0, 1, n) < p_fail).astype(int)

# 1. Seal Batch 2025 (last 120) upfront!
X_raw = np.column_stack([att, labs, quiz1])
X_pool, X_2025 = X_raw[:240], X_raw[240:]
y_pool, y_2025 = y[:240], y[240:]
rural_2025 = is_rural[240:]

def f2_score(yt, pred):
    tp = np.sum((pred == 1) & (yt == 1))
    fp = np.sum((pred == 1) & (yt == 0))
    fn = np.sum((pred == 0) & (yt == 1))
    prec = tp / max(1, tp + fp); rec = tp / max(1, tp + fn)
    return float((5 * prec * rec) / max(1e-9, 4 * prec + rec)), float(rec)

# 2. Naive Rule Floor on 5-Fold Pool
rule_f2, _ = f2_score(y_pool, (X_pool[:, 0] < 0.70).astype(int))

# 3. 5-Fold CV Logistic Tuning (C_l2 grid) cleanly inside fold scaling!
best_l2, best_cv = 0.01, -1.0
idx = np.arange(240)
folds = np.array_split(idx, 5)
for l2 in [0.001, 0.05, 0.5]:
    fold_f2 = []
    for k in range(5):
        va = folds[k]
        tr = np.setdiff1d(idx, va)
        mu, sd = X_pool[tr].mean(0), X_pool[tr].std(0)
        Ztr, Zva = (X_pool[tr] - mu) / sd, (X_pool[va] - mu) / sd
        w, b = np.zeros(3), 0.0
        for _ in range(450):
            p = 1.0 / (1.0 + np.exp(-(Ztr @ w + b)))
            w -= 0.18 * ((Ztr.T @ (p - y_pool[tr])) / len(tr) + l2 * w)
            b -= 0.18 * np.mean(p - y_pool[tr])
        p_va = 1.0 / (1.0 + np.exp(-(Zva @ w + b)))
        f2v, _ = f2_score(y_pool[va], (p_va >= 0.28).astype(int))
        fold_f2.append(f2v)
    if np.mean(fold_f2) > best_cv:
        best_cv, best_l2 = float(np.mean(fold_f2)), l2

# 4. Refit 100% Batch 2024 Pool -> Certify ONCE on Sealed Batch 2025 + Fairness Slice!
mu, sd = X_pool.mean(0), X_pool.std(0)
Zpool, Z25 = (X_pool - mu) / sd, (X_2025 - mu) / sd
w, b = np.zeros(3), 0.0
for _ in range(550):
    p = 1.0 / (1.0 + np.exp(-(Zpool @ w + b)))
    w -= 0.18 * ((Zpool.T @ (p - y_pool)) / len(y_pool) + best_l2 * w)
    b -= 0.18 * np.mean(p - y_pool)

p_25 = 1.0 / (1.0 + np.exp(-(Z25 @ w + b)))
pred_25 = (p_25 >= 0.28).astype(int)
test_f2, test_rec = f2_score(y_2025, pred_25)
tpr_r = float(np.mean(pred_25[(rural_2025 == 1) & (y_2025 == 1)]))
tpr_m = float(np.mean(pred_25[(rural_2025 == 0) & (y_2025 == 1)]))

assert test_f2 > rule_f2 and test_rec >= 0.75
print(f"Naive Rule F2={rule_f2:.3f} | Tuned CV Logistic (L2={best_l2}) F2={best_cv:.3f}")
print(f"Sealed Batch 2025 Test: F2={test_f2:.3f}, Recall={test_rec:.2%} | TPR Rural={tpr_r:.2f} vs Metro={tpr_m:.2f} | PASS")

