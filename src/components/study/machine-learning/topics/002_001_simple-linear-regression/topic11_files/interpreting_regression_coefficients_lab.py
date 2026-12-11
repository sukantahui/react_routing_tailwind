"""
Topic 11: Interpreting Regression Coefficients — SE(b1), t-Stat, Elasticity & Spurious Confounder Demo
Computes full statistical table AND illustrates a lurking summer-heat confounder.
"""
import math

def full_slr_summary(xs, ys, name_x="X", name_y="Y"):
    n = len(xs)
    mx, my = sum(xs) / n, sum(ys) / n
    sxx = sum((x - mx) ** 2 for x in xs)
    syy = sum((y - my) ** 2 for y in ys)
    sxy = sum((x - mx) * (y - my) for x, y in zip(xs, ys))
    b1 = sxy / sxx
    b0 = my - b1 * mx
    sse = sum((y - (b0 + b1 * x)) ** 2 for x, y in zip(xs, ys))
    se_res = math.sqrt(sse / (n - 2))
    se_b1 = se_res / math.sqrt(sxx)
    t_b1 = b1 / se_b1
    r2 = 1.0 - sse / syy
    elast = b1 * (mx / my)
    print(f"[{name_y} ~ {name_x}] b0={b0:.3f}, b1={b1:.4f} (SE={se_b1:.4f}, t={t_b1:.2f}), R2={r2:.4f}, Elasticity@mean={elast:.3f}")

# Meaningful economic relation: Ad Spend (Rs Thousands) -> Sales (Rs Thousands)
ads_k = [10, 15, 20, 25, 30, 35, 40]
sales_k = [85, 108, 129, 154, 172, 198, 221]
full_slr_summary(ads_k, sales_k, "AdSpend_k", "Sales_k")

# Confounded relation: Ice cream sales vs AC failures both driven by Summer Temp Z
temps_c = [24, 28, 32, 36, 39, 41]
ice_cream = [120 + 18 * (t - 20) for t in temps_c]
ac_calls = [15 + 3.5 * (t - 20) for t in temps_c]
full_slr_summary(ice_cream, ac_calls, "IceCreamCups", "AC_Repairs")
print("Notice perfect R2=1.0000 above, yet ice cream obviously does NOT break air conditioners!")
