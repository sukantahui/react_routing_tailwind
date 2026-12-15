import numpy as np

# Topic 15 Lab: Model Majority-Loss Dominance vs Inverse-Group Reweighting Fix
rng = np.random.default_rng(115)
# Majority Group A (n=360, linear slope +2.0*x + 0.0) vs Minority Group B (n=40, shifted boundary!)
xA = rng.normal(0, 1, 360); yA = (2.0 * xA > 0.0).astype(int)
xB = rng.normal(0, 1, 40);  yB = (2.0 * xB + 1.8 > 0.0).astype(int)  # Lower positive threshold for Group B!

is_B = np.concatenate([np.zeros(360), np.ones(40)])
X = np.column_stack([np.ones(400), np.concatenate([xA, xB]), is_B])
y = np.concatenate([yA, yB])

def fit_weighted_logreg(weights, l2=0.05):
    w = np.zeros(3)
    for _ in range(700):
        p = 1.0 / (1.0 + np.exp(-np.clip(X @ w, -20, 20)))
        grad = (X.T @ (weights * (p - y))) / np.sum(weights) + l2 * np.array([0.0, w[1], w[2]])
        w -= 0.25 * grad
    return w

# Model 1: Unweighted naive Logistic + heavy L2 crushes Group B's intercept shift!
w_naive = fit_weighted_logreg(np.ones(400), l2=0.40)
# Model 2: Inverse-Group Reweighting gives Group B equal optimization voice + modest L2!
grp_weights = np.where(is_B == 1, 360.0 / 40.0, 1.0)
w_fair = fit_weighted_logreg(grp_weights, l2=0.02)

# Evaluate on held-out balanced Test Cohort (200 A + 200 B)
xAt = rng.normal(0, 1, 200); yAt = (2.0 * xAt > 0.0).astype(int)
xBt = rng.normal(0, 1, 200); yBt = (2.0 * xBt + 1.8 > 0.0).astype(int)
XB_test = np.column_stack([np.ones(200), xBt, np.ones(200)])

def tpr(w, Xm, ym):
    pred = (1.0 / (1.0 + np.exp(-(Xm @ w))) >= 0.50).astype(int)
    return float(np.mean(pred[ym == 1]))

tpr_B_naive = tpr(w_naive, XB_test, yBt)
tpr_B_fair = tpr(w_fair, XB_test, yBt)

assert tpr_B_fair > tpr_B_naive + 0.05
print(f"Majority-Dominated Model Minority Weight w[is_B]={w_naive[2]:.2f} -> Group B Test TPR = {tpr_B_naive:.2%}")
print(f"Reweighted Balanced Model Minority Weight w[is_B]={w_fair[2]:.2f} -> Group B Test TPR = {tpr_B_fair:.2%} | PASS")

