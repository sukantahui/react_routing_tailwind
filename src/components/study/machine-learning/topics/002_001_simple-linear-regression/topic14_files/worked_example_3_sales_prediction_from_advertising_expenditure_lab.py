"""
Topic 14: Worked Example 3 — Sales Prediction from Advertising Spend
Computes baseline organic sales, marginal ROAS across mixed units, and diminishing-returns check.
"""
import math

ads_k = [12.0, 18.0, 22.0, 30.0, 35.0, 44.0, 50.0, 65.0]
sales_l = [5.60, 5.85, 6.10, 6.75, 7.10, 7.62, 8.00, 9.10]
n = len(ads_k)

mx, my = sum(ads_k) / n, sum(sales_l) / n
sxx = sum((x - mx) ** 2 for x in ads_k)
syy = sum((y - my) ** 2 for y in sales_l)
sxy = sum((x - mx) * (y - my) for x, y in zip(ads_k, sales_l))

b1 = sxy / sxx
b0 = my - b1 * mx
sse = sum((y - (b0 + b1 * x)) ** 2 for x, y in zip(ads_k, sales_l))
rmse = math.sqrt(sse / n)
r2 = 1.0 - sse / syy
roas = b1 * 100.0  # (100,000 INR / 1,000 INR)

print(f"Fitted Equation: Sales(Rs L) = {b0:.3f} + {b1:.4f} * AdSpend(Rs k)")
print(f"Organic Sales Baseline (at Rs 0 ads): Rs {b0:.2f} Lakhs")
print(f"Marginal ROAS: Rs {roas:.2f} revenue per Rs 1 ad spend | R^2={r2:.5f} | RMSE=Rs {rmse:.3f}L")
print()
gross_margin = 0.25
net_profit_per_rupee = roas * gross_margin - 1.0
print(f"At {gross_margin*100:.0f}% gross margin: incremental net profit per Rs 1 ad = Rs {net_profit_per_rupee:+.2f}")
for bud in [25.0, 55.0]:
    print(f"  Budget Rs {bud:.0f}k -> Expected Sales = Rs {b0 + b1 * bud:.2f} Lakhs")
