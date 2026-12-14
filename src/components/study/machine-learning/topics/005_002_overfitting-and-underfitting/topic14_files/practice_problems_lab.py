import numpy as np

# Topic 14 Lab: Automated Verification Suite of 5 Classic Overfitting & Underfitting Drills!
print("=" * 84)
print("TOPIC 14 PRACTICE PROBLEMS: QUANTITATIVE CHECKS, KNOB DIRECTIONS & ASSERTIONS")
print("=" * 84)

# Drill 1: Exact Bias^2 + Variance + sigma^2 Numerical Sum
bias, variance, noise_std = 0.50, 0.15, 0.40
expected_mse = round((bias ** 2) + variance + (noise_std ** 2), 4)
assert expected_mse == 0.56
print(f"Drill 1 (MSE Math): Bias=0.5, Var=0.15, sigma=0.4 -> Expected Test MSE = {expected_mse:.2f} PASS")

# Drill 2: Decision Tree Effective Max Leaves Cap
def max_possible_leaves(n_train, max_d, min_leaf):
    if 2 * min_leaf > n_train:
        return 1  # Root collapse!
    return min(2 ** max_d, n_train // min_leaf)

assert max_possible_leaves(400, max_d=10, min_leaf=25) == 16
assert max_possible_leaves(100, max_d=6,  min_leaf=55) == 1
print(f"Drill 2 (Leaf Bounds): (N=400, D=10, L=25) -> {max_possible_leaves(400,10,25)} leaves | (N=100, L=55) -> {max_possible_leaves(100,6,55)} leaf PASS")

# Drill 3: Relative Error Reduction (RER) Calculator
def rer(acc_base, acc_model):
    err0, err1 = 100.0 - acc_base, 100.0 - acc_model
    return round(((err0 - err1) / err0) * 100.0, 2)

assert rer(90.0, 95.0) == 50.0
assert rer(60.0, 85.0) == 62.5
print(f"Drill 3 (RER Score): 90% -> 95% cuts errors by {rer(90, 95):.1f}% | 60% -> 85% cuts by {rer(60, 85):.1f}% PASS")

# Drill 4: Automated Remedy Selector for Any Triage Case
def prescribe_fix(tr_acc, cv_acc, dummy_acc):
    gap = tr_acc - cv_acc
    if gap > 10.0:
        return "OVERFIT: +alpha / -C / -depth / +min_leaf / Bagging / +Data"
    if (cv_acc - dummy_acc) < 12.0 and gap < 4.0:
        return "UNDERFIT: -alpha / +C / +depth / Engineering / Boosting / Fix Scale"
    return "HEALTHY: Certify once on Sealed Test & Ship"

assert prescribe_fix(99.4, 71.0, 55.0).startswith("OVERFIT")
assert prescribe_fix(62.0, 61.0, 55.0).startswith("UNDERFIT")
assert prescribe_fix(90.5, 88.8, 55.0).startswith("HEALTHY")
print("Drill 4 (Triage Remedy Rules): Overfit / Underfit / Healthy diagnostics ALL PASSED cleanly!")

# Drill 5: Empirical Confirmation That Adding Noise Columns Hurts Test Even When Train Improves
rng = np.random.default_rng(1414)
X_sig = rng.normal(0, 1, size=(160, 2))
y_t = 2.0 * X_sig[:, 0] - 1.5 * X_sig[:, 1] + rng.normal(0, 0.7, 160)
X_bloated = np.hstack([X_sig, rng.normal(0, 1, size=(160, 45))])

def tr_te(Xm):
    Xt, Xe = Xm[:70], Xm[70:]
    yt, ye = y_t[:70], y_t[70:]
    w, *_ = np.linalg.lstsq(np.column_stack([np.ones(len(Xt)), Xt]), yt, rcond=None)
    return float(np.mean((yt - np.column_stack([np.ones(len(Xt)), Xt]) @ w) ** 2)), float(np.mean((ye - np.column_stack([np.ones(len(Xe)), Xe]) @ w) ** 2))

tr_2, te_2 = tr_te(X_sig)
tr_47, te_47 = tr_te(X_bloated)
assert tr_47 <= tr_2 and te_47 > te_2  # Bloated features ALWAYS lower Train MSE while hurting Test MSE!
print(f"Drill 5 (Bloat Proof): 2 cols (Tr={tr_2:.3f}, Te={te_2:.3f}) vs 47 cols (Tr={tr_47:.3f}, Te={te_47:.3f}) PASS")
print("=" * 84)
