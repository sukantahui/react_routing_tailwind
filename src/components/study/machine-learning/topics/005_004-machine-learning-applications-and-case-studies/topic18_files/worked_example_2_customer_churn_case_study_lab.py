import numpy as np

# Topic 18 Lab (Worked Example 2): End-to-End Churn Velocity, Lift@20% & LTV ROI Cutoff vs 0.50
rng = np.random.default_rng(182)
n = 480
usage_slope = rng.uniform(0.20, 1.35, n)   # Recent/Baseline ratio
tickets = rng.integers(0, 5, n)
tenure_mo = rng.uniform(2, 48, n)
ltv = rng.uniform(1200.0, 11000.0, n)

logit = -2.6 * usage_slope + 0.62 * tickets - 0.03 * tenure_mo + 1.1
y = (rng.uniform(0, 1, n) < (1.0 / (1.0 + np.exp(-logit)))).astype(int)

# Split strictly into Past Pool (320) -> Sealed Future Month Holdout (160)
X = np.column_stack([usage_slope, tickets, tenure_mo])
X_tr, X_te = X[:320], X[320:]
y_tr, y_te, ltv_te = y[:320], y[320:], ltv[320:]

mu, sd = X_tr.mean(0), X_tr.std(0)
Z_tr, Z_te = (X_tr - mu) / sd, (X_te - mu) / sd
w, b = np.zeros(3), 0.0
for _ in range(600):
    p = 1.0 / (1.0 + np.exp(-(Z_tr @ w + b)))
    w -= 0.18 * ((Z_tr.T @ (p - y_tr)) / len(y_tr) + 0.02 * w)
    b -= 0.18 * np.mean(p - y_tr)

p_te = 1.0 / (1.0 + np.exp(-(Z_te @ w + b)))
save_rate, offer_cost = 0.40, 450.0

# Compare Realized Net Retained Profit: Blanket All vs Flat 0.50 vs LTV-ROI Rule!
def sim_profit(call_mask):
    # Realized net gain on actually churning called users (save_rate * LTV saved) minus offer cost on ALL called!
    saved_rev = y_te[call_mask] * save_rate * ltv_te[call_mask]
    costs = np.full(np.sum(call_mask), offer_cost)
    return int(np.sum(call_mask)), float(np.sum(saved_rev - costs))

n_all, prof_all = sim_profit(np.ones(len(y_te), dtype=bool))
n_50, prof_50 = sim_profit(p_te >= 0.50)
n_roi, prof_roi = sim_profit((p_te * save_rate * ltv_te - offer_cost) > 0.0)

top20 = np.argsort(-p_te)[:max(1, int(0.20 * len(y_te)))]
lift_20 = float(np.mean(y_te[top20]) / max(1e-6, np.mean(y_te)))

assert lift_20 > 1.5 and prof_roi >= prof_50 and prof_roi > prof_all
print(f"Future Month Churn Base={np.mean(y_te):.1%} | Top-20% Lift = {lift_20:.2f}x")
print(f"Policy 1 Blanket ({n_all:3d} calls): Net Retained = Rs {prof_all:,.0f}")
print(f"Policy 2 Flat 0.50 ({n_50:3d} calls): Net Retained = Rs {prof_50:,.0f}")
print(f"Policy 3 LTV-ROI   ({n_roi:3d} calls): Net Retained = Rs {prof_roi:,.0f} | PASS")

