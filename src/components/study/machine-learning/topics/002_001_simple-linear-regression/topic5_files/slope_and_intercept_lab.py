"""
Topic 5: Slope & Intercept — Unit Rescaling & Shifting Sensitivity
Verifies how shifting Y or rescaling X transforms b0 and b1 while preserving predictions.
"""

def fit(xs, ys):
    mx, my = sum(xs) / len(xs), sum(ys) / len(ys)
    b1 = sum((x - mx) * (y - my) for x, y in zip(xs, ys)) / sum((x - mx) ** 2 for x in xs)
    return my - b1 * mx, b1

# Scooter Age (Years) vs Resale Price (INR Thousands)
age_yrs = [1, 2, 3, 4, 5, 6]
price_k = [71.0, 63.5, 57.0, 49.0, 41.5, 34.5]

b0_yr, b1_yr = fit(age_yrs, price_k)
age_months = [a * 12 for a in age_yrs]
b0_mo, b1_mo = fit(age_months, price_k)
price_shifted = [p + 5.0 for p in price_k]
b0_sh, b1_sh = fit(age_yrs, price_shifted)

print(f"Original (Years)   : b0 = {b0_yr:.3f}k | b1 = {b1_yr:.3f}k/year")
print(f"Rescaled (Months)  : b0 = {b0_mo:.3f}k | b1 = {b1_mo:.4f}k/month (notice b1_yr/12 = {b1_yr/12:.4f})")
print(f"Shifted Y (+5k fee): b0 = {b0_sh:.3f}k | b1 = {b1_sh:.3f}k/year (slope invariant!)")
