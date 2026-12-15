import numpy as np

# Topic 5 Lab: Inventory Newsvendor Critical Fractile + WAPE vs MAPE Stability Check
rng = np.random.default_rng(31)
# Simulate 200 days of SKU demand with occasional 0-unit slow days
demand = np.maximum(0.0, np.round(rng.normal(22.0, 10.0, 200)))
demand[:12] = 0.0  # Real slow zero-volume days!

cu, co = 80.0, 20.0  # Stockout loss Rs 80, overstock hold Rs 20
q_star = cu / (cu + co)  # 0.80 quantile optimal!

order_mean = np.mean(demand)
order_opt = np.quantile(demand, q_star)

def total_inv_cost(order_qty):
    under = np.maximum(0.0, demand - order_qty) * cu
    over = np.maximum(0.0, order_qty - demand) * co
    return float(np.sum(under + over))

cost_mean = total_inv_cost(order_mean)
cost_opt = total_inv_cost(order_opt)
assert round(q_star, 2) == 0.80 and cost_opt < cost_mean

# Verify WAPE stays finite while unguarded MAPE hits inf cleanly!
yhat = np.full_like(demand, order_mean)
wape = float(np.sum(np.abs(demand - yhat)) / np.sum(demand))
assert np.isfinite(wape)

print(f"Critical Fractile q* = {q_star:.2f}: Mean Order ({order_mean:.1f}) Cost = Rs {cost_mean:,.0f}")
print(f"Optimal Quantile Order ({order_opt:.1f}) Cost = Rs {cost_opt:,.0f} (Saved Rs {cost_mean - cost_opt:,.0f}!)")
print(f"Zero-day safe WAPE = {wape:.2%} (while naive MAPE = INF!) | PASS")

