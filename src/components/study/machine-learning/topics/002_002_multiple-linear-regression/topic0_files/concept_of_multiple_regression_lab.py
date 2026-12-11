"""
Topic 0: Concept of Multiple Linear Regression — SLR vs 2-Feature MLR Comparison
Shows directly how adding a second genuine driver (Bedrooms) drops SSE and RMSE vs Area alone.
"""
import math

def solve_linear_system(A, b):
    # Pure Python Gaussian elimination for small (p+1)x(p+1) normal system
    m = len(b)
    aug = [row[:] + [b[i]] for i, row in enumerate(A)]
    for col in range(m):
        piv = max(range(col, m), key=lambda r: abs(aug[r][col]))
        aug[col], aug[piv] = aug[piv], aug[col]
        div = aug[col][col]
        for j in range(col, m + 1):
            aug[col][j] /= div
        for r in range(m):
            if r != col:
                fac = aug[r][col]
                for j in range(col, m + 1):
                    aug[r][j] -= fac * aug[col][j]
    return [aug[i][m] for i in range(m)]

# (Area sqft, Bedrooms BHK, Closing Price INR Lakhs)
data = [
    (850, 2, 42.0), (980, 2, 47.5), (1180, 3, 59.0), (1120, 2, 53.5),
    (1380, 3, 69.0), (1620, 4, 84.5), (1480, 3, 73.5), (1750, 4, 90.0),
]
n = len(data)
ys = [d[2] for d in data]
my = sum(ys) / n
tss = sum((y - my) ** 2 for y in ys)

# 1) Simple Linear Regression: Price ~ Area
xs1 = [d[0] for d in data]
mx1 = sum(xs1) / n
b1_slr = sum((x - mx1)*(y - my) for x, y in zip(xs1, ys)) / sum((x - mx1)**2 for x in xs1)
b0_slr = my - b1_slr * mx1
sse_slr = sum((y - (b0_slr + b1_slr * x))**2 for x, y in zip(xs1, ys))

# 2) Multiple Linear Regression: Price ~ Area + Bedrooms
X = [[1.0, d[0], d[1]] for d in data]
XtX = [[sum(X[i][r] * X[i][c] for i in range(n)) for c in range(3)] for r in range(3)]
Xty = [sum(X[i][r] * ys[i] for i in range(n)) for r in range(3)]
b0_m, b1_m, b2_m = solve_linear_system(XtX, Xty)
sse_mlr = sum((ys[i] - (b0_m + b1_m*X[i][1] + b2_m*X[i][2]))**2 for i in range(n))

print(f"SLR (Area only)      : RMSE = Rs {math.sqrt(sse_slr/n):.3f}L | R2 = {1-sse_slr/tss:.5f}")
print(f"MLR (Area + Bedrooms): RMSE = Rs {math.sqrt(sse_mlr/n):.3f}L | R2 = {1-sse_mlr/tss:.5f}")
print(f"MLR Rule: Price(Rs L) = {b0_m:.3f} + {b1_m:.5f}*Area + {b2_m:.3f}*BHK")
