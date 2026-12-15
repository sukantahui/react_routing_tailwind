import numpy as np

# Topic 16 Lab (Example Project 2): Complete Student Early-Warning Capstone (Week-4 -> Batch 2025 + TPR Parity)
rng = np.random.default_rng(1616)
n = 360
rural = rng.binomial(1, 0.35, n)
att = rng.uniform(0.45, 1.0, n)
labs = rng.uniform(0.30, 1.0, n)
quiz1_z = rng.normal(0.0, 1.0, n)

logit = -5.0 * att - 3.6 * labs - 1.1 * quiz1_z + 5.6
p_fail = 1.0 / (1.0 + np.exp(-logit))
y_fail = (rng.uniform(0, 1, n) < p_fail).astype(int)

# 1. Seal Batch 2025 (last 120) upfront! Zero demographics passed to X!
X = np.column_stack([att, labs, quiz1_z])
X_pool, X_25 = X[:240], X[240:]
y_pool, y_25 = y_fail[:240], y_fail[240:]
rural_25 = rural[240:]

def eval_f2(yt, pred):
    tp = np.sum((pred == 1) & (yt == 1)); fp = np.sum((pred == 1) & (yt == 0)); fn = np.sum((pred == 0) & (yt == 1))
    prec = tp / max(1, tp + fp); rec = tp / max(1, tp + fn)
    return float((5 * prec * rec) / max(1e-9, 4 * prec + rec)), float(rec), float(prec)

# 2. Naive Heuristic Floor (Att < 0.70)
f2_rule, rec_rule, _ = eval_f2(y_25, (X_25[:, 0] < 0.70).astype(int))

# 3. 5-Fold CV Scaled Logistic Tuning inside folds
best_l2, best_cv = 0.01, -1.0
folds = np.array_split(np.arange(240), 5)
for l2 in [0.005, 0.05, 0.5]:
    vals = []
    for k in range(5):
        va = folds[k]; tr = np.setdiff1d(np.arange(240), va)
        mu, sd = X_pool[tr].mean(0), X_pool[tr].std(0)
        Ztr, Zva = (X_pool[tr] - mu) / sd, (X_pool[va] - mu) / sd
        w, b = np.zeros(3), 0.0
        for _ in range(500):
            p = 1.0 / (1.0 + np.exp(-(Ztr @ w + b)))
            w -= 0.18 * ((Ztr.T @ (p - y_pool[tr])) / len(tr) + l2 * w)
            b -= 0.18 * np.mean(p - y_pool[tr])
        p_va = 1.0 / (1.0 + np.exp(-(Zva @ w + b)))
        f2v, _, _ = eval_f2(y_pool[va], (p_va >= 0.28).astype(int))
        vals.append(f2v)
    if np.mean(vals) > best_cv:
        best_cv, best_l2 = float(np.mean(vals)), l2

# 4. Refit 100% Batch 2024 -> Single Certification on Batch 2025 + Domain Signs + Subgroup TPR
mu, sd = X_pool.mean(0), X_pool.std(0)
Zpool, Z25 = (X_pool - mu) / sd, (X_25 - mu) / sd
w, b = np.zeros(3), 0.0
for _ in range(600):
    p = 1.0 / (1.0 + np.exp(-(Zpool @ w + b)))
    w -= 0.18 * ((Zpool.T @ (p - y_pool)) / len(y_pool) + best_l2 * w)
    b -= 0.18 * np.mean(p - y_pool)

assert np.all(w < 0)  # Domain sanity: more attendance/labs/quiz strictly lowers failure risk!
risk_25 = 1.0 / (1.0 + np.exp(-(Z25 @ w + b)))
f2_50, rec_50, _ = eval_f2(y_25, (risk_25 >= 0.50).astype(int))
f2_opt, rec_opt, prec_opt = eval_f2(y_25, (risk_25 >= 0.28).astype(int))

top30_recall = float(y_25[np.argsort(-risk_25)[:30]].sum() / max(1, y_25.sum()))
tpr_r = float(np.mean((risk_25[(rural_25 == 1) & (y_25 == 1)] >= 0.28)))
tpr_m = float(np.mean((risk_25[(rural_25 == 0) & (y_25 == 1)] >= 0.28)))

assert f2_opt > f2_rule and rec_opt >= 0.70 and abs(tpr_r - tpr_m) < 0.25
print(f"Batch 2025 Weights [Att, Labs, QuizZ] = {np.round(w, 2)} (All Negative Domain Sanity!)")
print(f"  Att Rule (<70%): F2={f2_rule:.3f}, Rec={rec_rule:.1%} | Default 0.50: F2={f2_50:.3f}, Rec={rec_50:.1%}")
print(f"  Tuned Triage (tau=0.28): F2={f2_opt:.3f}, Rec={rec_opt:.1%}, Prec={prec_opt:.1%}, Top-30 Recall={top30_recall:.1%}")
print(f"  Subgroup Parity -> Rural TPR={tpr_r:.2f} vs Metro TPR={tpr_m:.2f} | PASS")

