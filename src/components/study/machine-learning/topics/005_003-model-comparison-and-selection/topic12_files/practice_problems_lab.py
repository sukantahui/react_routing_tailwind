import numpy as np

# Topic 12 Lab: 5 Automated Verification Drills on Model Comparison & Selection Math!
print("=" * 88)
print("TOPIC 12 PRACTICE PROBLEMS: BAYES CUTOFF, F2, RANDOM HIT RATE, 1-SE RMSE & AUC BUG")
print("=" * 88)

# Drill 1: Exact Bayes Cost Threshold tau*
cost_fp, cost_fn = 5000.0, 45000.0
tau_star = cost_fp / (cost_fp + cost_fn)
assert round(tau_star, 4) == 0.10
print(f"Drill 1 (Bayes Cutoff): FP=Rs 5k, FN=Rs 45k -> Optimal Threshold tau* = {tau_star:.2f} PASS")

# Drill 2: Exact F2 Harmonic Metric Check
prec, rec = 0.40, 0.80
f1 = (2 * prec * rec) / (prec + rec)
f2 = (5 * prec * rec) / (4 * prec + rec)
assert round(f1, 4) == 0.5333 and round(f2, 4) == 0.6667
print(f"Drill 2 (F1 vs F2): Prec=0.40, Rec=0.80 -> F1={f1:.4f}, Recall-weighted F2={f2:.4f} PASS")

# Drill 3: Bergstra-Bengio Random Search Top-5% Hit Guarantee
prob_60 = 1.0 - (1.0 - 0.05) ** 60
assert prob_60 > 0.95
print(f"Drill 3 (Random Search n=60): Top-5% Region Hit Probability = {prob_60*100:.2f}% (>95%!) PASS")

# Drill 4: 1-SE Rule Polarity on Error (RMSE: Lower Better -> Best + SE!)
best_rmse, best_std, k_folds = 4.10, 0.45, 5
se_rmse = best_std / np.sqrt(k_folds)
ridge_rmse = 4.24
selected_simpler = bool(ridge_rmse <= best_rmse + se_rmse)
assert selected_simpler is True
print(f"Drill 4 (1-SE RMSE Check): Best={best_rmse:.2f} + SE={se_rmse:.2f} = {best_rmse+se_rmse:.2f} >= Ridge {ridge_rmse:.2f} -> Pick Ridge! PASS")

# Drill 5: Hard-Label .predict() vs Continuous .predict_proba()[:, 1] AUC Audit
y_t = np.array([0, 0, 0, 0, 1, 1, 1, 1])
probs = np.array([0.10, 0.20, 0.35, 0.48, 0.49, 0.70, 0.85, 0.95])  # Notice 0.49 < 0.50 yet STILL strictly above all 0s!
hard  = (probs >= 0.50).astype(int)

def exact_auc(y_bin, scores):
    # Wilcoxon-Mann-Whitney exact pairwise AUC
    pos = scores[y_bin == 1]; neg = scores[y_bin == 0]
    wins = 0.0
    for p in pos:
        wins += float(np.sum(p > neg)) + 0.5 * float(np.sum(p == neg))
    return wins / (len(pos) * len(neg))

auc_prob = exact_auc(y_t, probs)
auc_hard = exact_auc(y_t, hard)
assert auc_prob == 1.0 and auc_hard < 1.0
print(f"Drill 5 (AUC Input Trap): predict_proba AUC={auc_prob:.2f} vs hard .predict() AUC={auc_hard:.2f} PASS")
print("=" * 88)
