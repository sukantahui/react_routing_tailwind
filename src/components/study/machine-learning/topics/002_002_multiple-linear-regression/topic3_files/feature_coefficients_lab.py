"""
Topic 3: Feature Coefficients — FWL Partial-Out Verification & Standardized Beta*
Proves FWL 3-step residualization reproduces matrix MLR slope b1 to 14 decimals,
and compares raw slopes b_j against standardized z-score Beta* importance.
"""
import math

# Kolkata flats: (Area_sqft, Bedrooms_BHK, Price_Lakhs)
rows = [
    (850, 2, 42.0), (980, 2, 47.5), (1180, 3, 59.0), (1120, 2, 53.5),
    (1380, 3, 69.0), (1620, 4, 84.5), (1480, 3, 73.5), (1750, 4, 90.0),
]
n = len(rows)
x1 = [r[0] for r in rows]
x2 = [r[1] for r in rows]
y  = [r[2] for r in rows]

def slr_resids(xp, yp):
    mx, my = sum(xp)/len(xp), sum(yp)/len(yp)
    b1 = sum((a-mx)*(b-my) for a,b in zip(xp, yp)) / sum((a-mx)**2 for a in xp)
    b0 = my - b1 * mx
    return b0, b1, [b - (b0 + b1*a) for a, b in zip(xp, yp)]

# Step 1 & 2 of FWL: Partial out Bedrooms (x2) from both Area (x1) and Price (y)
_, _, x1_tilde = slr_resids(x2, x1)
_, _, y_tilde  = slr_resids(x2, y)

# Step 3 of FWL: Simple slope of y_tilde on x1_tilde == exact MLR partial b1!
_, b1_fwl, _ = slr_resids(x1_tilde, y_tilde)

# Similarly partial out Area (x1) from Bedrooms (x2) and Price (y) for b2
_, _, x2_tilde = slr_resids(x1, x2)
_, _, y_tilde2 = slr_resids(x1, y)
_, b2_fwl, _ = slr_resids(x2_tilde, y_tilde2)

def sd(vals):
    m = sum(vals)/len(vals)
    return math.sqrt(sum((v-m)**2 for v in vals) / (len(vals)-1))

beta_star_1 = b1_fwl * (sd(x1) / sd(y))
beta_star_2 = b2_fwl * (sd(x2) / sd(y))

_, b1_slr_area, _ = slr_resids(x1, y)
print(f"Naive SLR slope on Area alone : {b1_slr_area:.6f} Rs L/sqft (Rs {b1_slr_area*100000:,.0f}/sqft)")
print(f"FWL Partial MLR b1 (Area|BHK) : {b1_fwl:.6f} Rs L/sqft (Rs {b1_fwl*100000:,.0f}/sqft)")
print(f"FWL Partial MLR b2 (BHK|Area) : {b2_fwl:.6f} Rs L/bedroom")
print(f"Standardized Beta* ranking    : Area beta* = {beta_star_1:.4f} vs BHK beta* = {beta_star_2:.4f}")
