import numpy as np

# Topic 10 Lab: 4 Applied Model Validation Verification Drills & Bug Audits (Pure NumPy)
rng = np.random.default_rng(123)

print("=" * 84)
print("TOPIC 10 PRACTICE PROBLEMS: LEAKAGE, ARITHMETIC & DIAGNOSTIC ASSERTIONS")
print("=" * 84)

# Problem 1: Pure Zero-Signal Noise Proof (SelectKBest Before CV vs Inside Fold!)
N, D = 120, 400
X_noise = rng.normal(0, 1, size=(N, D))
y_coin  = rng.integers(0, 2, size=N)  # ZERO true relationship between X_noise & y_coin!

def fit_logreg_simple(X_tr, y_tr, X_va):
    Xb_tr = np.column_stack([np.ones(len(X_tr)), X_tr])
    Xb_va = np.column_stack([np.ones(len(X_va)), X_va])
    w, *_ = np.linalg.lstsq(Xb_tr, y_tr, rcond=None)
    return float(np.mean(((Xb_va @ w) >= 0.5).astype(int) == y_va))

folds = np.array_split(rng.permutation(N), 5)

# Buggy: Select top-8 highest correlated cols across ALL 120 rows BEFORE CV!
corrs_all = np.abs([np.corrcoef(X_noise[:, j], y_coin)[0, 1] for j in range(D)])
leaked_cols = np.argsort(corrs_all)[-8:]
buggy_accs = []
for k in range(5):
    va_i = folds[k]
    tr_i = np.concatenate([folds[j] for j in range(5) if j != k])
    y_va = y_coin[va_i]
    buggy_accs.append(fit_logreg_simple(X_noise[tr_i][:, leaked_cols], y_coin[tr_i], X_noise[va_i][:, leaked_cols]) * 100)

# Fixed: Select top-8 strictly INSIDE active 4 training folds per iteration!
clean_accs = []
for k in range(5):
    va_i = folds[k]
    tr_i = np.concatenate([folds[j] for j in range(5) if j != k])
    y_va = y_coin[va_i]
    corrs_fold = np.abs([np.corrcoef(X_noise[tr_i, j], y_coin[tr_i])[0, 1] for j in range(D)])
    fold_cols = np.argsort(corrs_fold)[-8:]
    clean_accs.append(fit_logreg_simple(X_noise[tr_i][:, fold_cols], y_coin[tr_i], X_noise[va_i][:, fold_cols]) * 100)

print(f"Problem 1 (Zero-Signal Random Coin Toss Baseline = 50%):")
print(f"  Buggy Pre-Split Feature Selection 5-Fold CV : {np.mean(buggy_accs):5.1f}% (FAKE ILLUSION!)")
print(f"  Clean Fold-Isolated Feature Selection 5-Fold: {np.mean(clean_accs):5.1f}% (HONEST TRUTH ~50%!)")
assert np.mean(buggy_accs) - np.mean(clean_accs) > 10.0

# Problem 2: Exact 70 / 15 / 15 Split Fraction Verification on N = 200
n_total = 200
n_test = round(n_total * 0.15)
rem = n_total - n_test
second_frac = 0.15 / (1.0 - 0.15)
n_val = round(rem * second_frac)
n_train = rem - n_val
assert (n_train, n_val, n_test) == (140, 30, 30)
print(f"Problem 2 (70/15/15 Split Check on N=200) -> Train={n_train}, Val={n_val}, Test={n_test}, second_frac={second_frac:.4f} PASS")

# Problem 3: Nested CV Fit Budget Check
k_out, k_in, grid_pts = 5, 4, 12
nested_fits = k_out * (grid_pts * k_in + 1)
assert nested_fits == 245
print(f"Problem 3 (Nested CV Fit Count: 5 outer x (12 grid x 4 inner + 1 refit)) -> {nested_fits} total fits PASS")

# Problem 4: Automated Diagnosis Assertion Helper
def diagnose(tr_acc, va_acc):
    if (tr_acc - va_acc) > 10.0: return "HIGH_VARIANCE_OVERFIT"
    if va_acc < 70.0 and abs(tr_acc - va_acc) <= 5.0: return "HIGH_BIAS_UNDERFIT"
    if va_acc > tr_acc + 8.0: return "SUSPICIOUS_LEAK_OR_SPLIT_BUG"
    return "HEALTHY_GENERALIZATION"

assert diagnose(99.2, 69.5) == "HIGH_VARIANCE_OVERFIT"
assert diagnose(64.0, 62.5) == "HIGH_BIAS_UNDERFIT"
assert diagnose(89.1, 87.4) == "HEALTHY_GENERALIZATION"
print("Problem 4 (Automated Diagnostic Classifier Assertions) -> ALL PASSED cleanly!")
print("=" * 84)
