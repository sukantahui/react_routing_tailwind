import numpy as np

# Topic 7 Lab: Student Score Regression (MAE/RMSE) + At-Risk Classification F2
rng = np.random.default_rng(14)
n = 280
att = rng.uniform(0.50, 1.0, n)         # Early attendance (0..1)
lab_pts = rng.uniform(0.35, 1.0, n)     # Week 1-4 lab completion
quiz1 = rng.uniform(0.30, 1.0, n)       # Early diagnostic quiz

final_score = 18.0 + 30.0 * att + 26.0 * lab_pts + 24.0 * quiz1 + rng.normal(0, 4.5, n)
final_score = np.clip(final_score, 0.0, 100.0)
at_risk = (final_score < 55.0).astype(int)

# Batch chronological split: 200 Batch 2024 train -> 80 Batch 2025 test
X = np.column_stack([np.ones(n), att, lab_pts, quiz1])
X_tr, X_te = X[:200], X[200:]
y_tr, y_te = final_score[:200], final_score[200:]
r_te = at_risk[200:]

# Closed-form OLS for clean interpretable mark weights
beta, *_ = np.linalg.lstsq(X_tr, y_tr, rcond=None)
preds = X_te @ beta
mae = float(np.mean(np.abs(y_te - preds)))
rmse = float(np.sqrt(np.mean((y_te - preds) ** 2)))

# Convert score prediction -> at-risk triage flag (< 58 safety buffer!)
flag = (preds < 58.0).astype(int)
tp = np.sum((flag == 1) & (r_te == 1))
fp = np.sum((flag == 1) & (r_te == 0))
fn = np.sum((flag == 0) & (r_te == 1))
prec = tp / max(1, tp + fp)
rec = tp / max(1, tp + fn)
f2 = (5 * prec * rec) / max(1e-9, 4 * prec + rec)

assert mae < 6.0 and rec >= 0.70
print(f"Batch 2025 Linear Weights [bias, att, lab, quiz] = {np.round(beta, 1)}")
print(f"Score Forecast MAE = {mae:.2f} marks, RMSE = {rmse:.2f} marks")
print(f"At-Risk Triage (Pred < 58): Prec={prec:.2f}, Recall={rec:.2f}, F2={f2:.3f} | PASS")

