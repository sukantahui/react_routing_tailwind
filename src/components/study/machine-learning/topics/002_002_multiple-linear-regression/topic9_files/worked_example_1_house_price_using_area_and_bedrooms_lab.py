"""
Topic 9: Worked Example 1 — House Price Prediction Using Area & Bedrooms (₹ Lakhs)
Solves full 3x3 normal system, computes Adjusted R2 & VIF, prints residual table, and scores queries.
"""
import math

flats = [
    ("Dum Dum 2BHK",    850, 2, 42.0),
    ("Barrackpore 2BHK",980, 2, 47.5),
    ("Sodepur 3BHK",   1180, 3, 59.0),
    ("New Town 2BHK",  1120, 2, 53.5),
    ("Salt Lake 3BHK", 1380, 3, 69.0),
    ("Rajarhat 4BHK",  1620, 4, 84.5),
    ("Ballygunge 3BHK",1480, 3, 73.5),
    ("Gariahat 4BHK",  1750, 4, 90.0),
]
n, p = len(flats), 2
X = [[1.0, r[1], r[2]] for r in flats]
y = [r[3] for r in flats]

XtX = [[sum(X[i][r]*X[i][c] for i in range(n)) for c in range(3)] for r in range(3)]
Xty = [sum(X[i][r]*y[i] for i in range(n)) for r in range(3)]
aug = [XtX[r][:] + [Xty[r]] for r in range(3)]
for col in range(3):
    piv = max(range(col, 3), key=lambda r: abs(aug[r][col]))
    aug[col], aug[piv] = aug[piv], aug[col]
    div = aug[col][col]
    for j in range(col, 4):
        aug[col][j] /= div
    for r in range(3):
        if r != col:
            fac = aug[r][col]
            for j in range(col, 4):
                aug[r][j] -= fac * aug[col][j]
b0, b1, b2 = [aug[r][3] for r in range(3)]

# VIF check between Area and Bedrooms
a_vals = [r[1] for r in flats]
b_vals = [r[2] for r in flats]
ma, mb = sum(a_vals)/n, sum(b_vals)/n
r2_ab = (sum((a-ma)*(b-mb) for a,b in zip(a_vals,b_vals))**2) / (sum((a-ma)**2 for a in a_vals) * sum((b-mb)**2 for b in b_vals))
vif_ab = 1.0 / (1.0 - r2_ab)

my = sum(y)/n
tss = sum((v-my)**2 for v in y)
sse = sum((y[i] - (b0 + b1*X[i][1] + b2*X[i][2]))**2 for i in range(n))
r2 = 1.0 - sse/tss
adj_r2 = 1.0 - ((1.0 - r2)*(n - 1))/(n - p - 1)

print(f"Fitted: Price(Rs L) = {b0:.3f} + {b1:.5f}*Area + {b2:.3f}*BHK")
print(f"R^2 = {r2:.5f} | Adj_R^2 = {adj_r2:.5f} | RMSE = Rs {math.sqrt(sse/n):.3f}L | VIF(Area,BHK) = {vif_ab:.2f}")
print()
for name, ar, bh, pr in flats:
    yh = b0 + b1*ar + b2*bh
    print(f"  {name:<16} | {ar:4d} sqft, {bh}BHK | Act={pr:5.1f}L | Pred={yh:5.2f}L | e={pr-yh:+5.2f}L")

print()
p_2bhk = b0 + b1*1200 + b2*2
p_3bhk = b0 + b1*1500 + b2*3
print(f"Upgrade (1200sqft 2BHK -> 1500sqft 3BHK): Rs {p_2bhk:.2f}L -> Rs {p_3bhk:.2f}L (Gain = Rs {p_3bhk-p_2bhk:+.2f}L)")
