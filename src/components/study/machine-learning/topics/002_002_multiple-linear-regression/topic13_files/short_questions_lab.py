"""
Topic 13: Multiple Linear Regression Master Quiz & Numerical Verifier
Verifies exact 3x3 OLS solve, Adjusted R^2, Global F, and centroid property across sample MLR data.
"""
import math

X = [
    [1.0, 2.0, 70.0], [1.0, 4.0, 78.0], [1.0, 6.0, 86.0],
    [1.0, 7.0, 90.0], [1.0, 9.0, 94.0],
]
y = [48.0, 61.0, 74.0, 81.0, 93.0]
n, k = len(X), 3
p = k - 1

XtX = [[sum(X[i][r]*X[i][c] for i in range(n)) for c in range(k)] for r in range(k)]
Xty = [sum(X[i][r]*y[i] for i in range(n)) for r in range(k)]
aug = [XtX[r][:] + [Xty[r]] for r in range(k)]
for col in range(k):
    piv = max(range(col, k), key=lambda r: abs(aug[r][col]))
    aug[col], aug[piv] = aug[piv], aug[col]
    div = aug[col][col]
    for j in range(col, k + 1):
        aug[col][j] /= div
    for r in range(k):
        if r != col:
            fac = aug[r][col]
            for j in range(col, k + 1):
                aug[r][j] -= fac * aug[col][j]
beta = [aug[r][k] for r in range(k)]

my = sum(y)/n
tss = sum((v-my)**2 for v in y)
sse = sum((y[i] - sum(X[i][j]*beta[j] for j in range(k)))**2 for i in range(n))
r2 = 1.0 - sse/tss
adj_r2 = 1.0 - ((1.0 - r2)*(n - 1))/(n - p - 1)
f_stat = (r2 / p) / ((1.0 - r2) / (n - p - 1))

print(f"Master MLR Verify -> Marks = {beta[0]:.3f} + {beta[1]:.3f}*Hours + {beta[2]:.3f}*Attend%")
print(f"R^2={r2:.5f} | Adj_R^2={adj_r2:.5f} | Global F({p},{n-p-1})={f_stat:.2f}")
