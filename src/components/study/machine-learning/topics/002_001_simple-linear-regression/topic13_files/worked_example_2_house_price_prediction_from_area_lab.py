"""
Topic 13: Worked Example 2 — House Price Prediction from Area (sq ft -> INR Lakhs)
Computes OLS parameters, rate per sq ft, residual valuation gaps, and 100-sq-ft rescaling.
"""
import math

areas = [650.0, 800.0, 950.0, 1100.0, 1250.0, 1450.0, 1600.0, 1850.0, 2100.0]
prices_l = [34.5, 43.2, 52.0, 60.1, 69.0, 79.8, 87.5, 102.4, 116.5]
n = len(areas)

mx, my = sum(areas) / n, sum(prices_l) / n
sxx = sum((x - mx) ** 2 for x in areas)
syy = sum((y - my) ** 2 for y in prices_l)
sxy = sum((x - mx) * (y - my) for x, y in zip(areas, prices_l))

b1 = sxy / sxx
b0 = my - b1 * mx
sse = sum((y - (b0 + b1 * x)) ** 2 for x, y in zip(areas, prices_l))
rmse = math.sqrt(sse / n)
r2 = 1.0 - sse / syy

print(f"Fitted: Price(Rs L) = {b0:.3f} + {b1:.5f} * Area(sq ft)")
print(f"Marginal Market Rate: Rs {b1 * 100000:,.0f} per sq ft | R^2={r2:.5f} | RMSE=Rs {rmse:.3f}L")
print()
for a, p in zip(areas, prices_l):
    pred = b0 + b1 * a
    gap = p - pred
    tag = "Undervalued" if gap < -0.5 else ("Premium" if gap > 0.5 else "Fair")
    print(f"Area={a:6.0f} sqft | Ask={p:6.1f}L | Fair={pred:6.2f}L | Gap={gap:+6.2f}L ({tag})")

print()
print(f"Prediction for 1,350 sq ft flat (INTERPOLATION): Rs {b0 + b1 * 1350:.2f} Lakhs")
