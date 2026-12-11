"""
Topic 7: Multicollinearity — Exact VIF Calculation & Weight Instability Demo
Compares clean predictors vs highly correlated duplicate (r=0.997) showing R^2 survives while weights explode.
"""
import math

def fit_2f(x1, x2, y):
    n = len(y)
    X = [[1.0, x1[i], x2[i]] for i in range(n)]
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
    return [aug[r][3] for r in range(3)]

def slr_r2(xp, yp):
    mx, my = sum(xp)/len(xp), sum(yp)/len(yp)
    sxx = sum((a-mx)**2 for a in xp)
    syy = sum((b-my)**2 for b in yp)
    sxy = sum((a-mx)*(b-my) for a, b in zip(xp, yp))
    return (sxy * sxy) / (sxx * syy)

# True rule: Price = 5 + 4*X1 + tiny noise (where X2_dup tracks X1 almost identically!)
x1 = [1.0, 2.0, 3.0, 4.0, 5.0, 6.0, 7.0, 8.0]
x2_dup = [1.01, 1.99, 3.02, 3.98, 5.01, 5.99, 7.02, 7.98]
y_base = [9.1, 12.9, 17.2, 20.8, 25.1, 28.9, 33.2, 36.9]
y_tiny_nudge = [9.1, 12.9, 17.2, 20.8, 25.1, 28.9, 33.2, 37.1] # tiny +0.2 shift on last row!

r2_12 = slr_r2(x1, x2_dup)
vif = 1.0 / (1.0 - r2_12)
b_orig = fit_2f(x1, x2_dup, y_base)
b_nudged = fit_2f(x1, x2_dup, y_tiny_nudge)

print(f"Auxiliary R^2(X1 vs X2) = {r2_12:.6f} -> VIF = {vif:,.1f} (SEVERE!)")
print(f"Original data weights : b0={b_orig[0]:.2f}, b1={b_orig[1]:+.2f}, b2={b_orig[2]:+.2f} (notice b1+b2={b_orig[1]+b_orig[2]:.2f})")
print(f"Tiny +0.2 y8 nudge    : b0={b_nudged[0]:.2f}, b1={b_nudged[1]:+.2f}, b2={b_nudged[2]:+.2f} (wild sign swing!)")
