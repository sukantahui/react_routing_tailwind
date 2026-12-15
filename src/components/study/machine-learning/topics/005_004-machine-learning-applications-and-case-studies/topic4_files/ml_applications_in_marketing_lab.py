import numpy as np

# Topic 4 Lab: Propensity Trap vs Incremental Uplift Net Margin Calculation
rng = np.random.default_rng(19)
margin = 500.0
coupon = 150.0

# 3 Customer Segments (200 each): Sure Things, Persuadables, Lost Causes
p_ctrl = np.concatenate([np.full(200, 0.85), np.full(200, 0.12), np.full(200, 0.03)])
p_trtd = np.concatenate([np.full(200, 0.87), np.full(200, 0.48), np.full(200, 0.04)])
uplift = p_trtd - p_ctrl

# Strategy A: Naive Propensity targets Top-200 highest P_treated (picks Sure Things!)
idx_prop = np.argsort(-p_trtd)[:200]
# Strategy B: Uplift targets Top-200 highest (P_trtd - P_ctrl) (picks Persuadables!)
idx_uplift = np.argsort(-uplift)[:200]

def net_incremental_profit(indices):
    # Extra conversions*margin MINUS coupons redeemed by treated buyers
    extra_margin = uplift[indices] * margin
    coupon_burn = p_trtd[indices] * coupon
    return float(np.sum(extra_margin - coupon_burn))

gain_prop = net_incremental_profit(idx_prop)
gain_uplift = net_incremental_profit(idx_uplift)

assert gain_prop < 0.0 and gain_uplift > 15000.0
print(f"Naive Top-200 Propensity Net Incremental Gain = Rs {gain_prop:,.0f} (Burns Margin on Sure Things!)")
print(f"Top-200 Uplift Targeting Net Incremental Gain = Rs {gain_uplift:,.0f} (Captures Persuadables!) | PASS")

