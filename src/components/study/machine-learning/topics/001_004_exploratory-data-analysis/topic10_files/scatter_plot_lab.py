"""
TOPIC 10: SCATTER PLOT GEOMETRY & BIVARIATE ANOMALY LAB — PURE PYTHON
Author: Sukanta Hui | Coder & AccoTax | Barrackpore, WB
"""
import math

# (Area sq.ft., Price ₹ Lakhs) in Kolkata region
FLATS = [
    (800, 36), (950, 42), (1100, 49), (1250, 56), (1400, 63),
    (1600, 72), (1800, 81), (900, 125)  # <-- Bivariate outlier: 900 sqft @ ₹125L!
]

def diagnose_bivariate(pairs):
    n = len(pairs)
    xs = [p[0] for p in pairs]
    ys = [p[1] for p in pairs]
    mx, my = sum(xs) / n, sum(ys) / n
    b1 = sum((x - mx) * (y - my) for x, y in pairs) / sum((x - mx) ** 2 for x in xs)
    b0 = my - b1 * mx
    print(f"Quick OLS Line: Price = {b0:.2f} + {b1:.4f} * Area")
    for area, price in pairs:
        pred = b0 + b1 * area
        resid = price - pred
        flag = " <-- BIVARIATE ANOMALY!" if abs(resid) > 35 else ""
        print(f"Area={area:4d} sqft | Actual=₹{price:3d}L | Pred=₹{pred:5.1f}L | Residual={resid:+6.1f}L{flag}")

if __name__ == "__main__":
    diagnose_bivariate(FLATS)
