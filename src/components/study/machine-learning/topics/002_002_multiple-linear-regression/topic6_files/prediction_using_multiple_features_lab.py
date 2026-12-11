"""
Topic 6: Prediction Using Multiple Features & Hidden Extrapolation Leverage Check
Demonstrates point forecasts, 95% Prediction Interval SE, and joint ellipsoid check h_new > h_max.
"""
import math

def mat_T(A):
    return [[A[r][c] for r in range(len(A))] for c in range(len(A[0]))]

def mat_mul(A, B):
    return [[sum(A[i][k]*B[k][j] for k in range(len(B))) for j in range(len(B[0]))] for i in range(len(A))]

def mat_inv(M):
    m = len(M)
    aug = [M[i][:] + [1.0 if i == j else 0.0 for j in range(m)] for i in range(m)]
    for col in range(m):
        piv = max(range(col, m), key=lambda r: abs(aug[r][col]))
        aug[col], aug[piv] = aug[piv], aug[col]
        div = aug[col][col]
        for j in range(2*m):
            aug[col][j] /= div
        for r in range(m):
            if r != col:
                fac = aug[r][col]
                for j in range(2*m):
                    aug[r][j] -= fac * aug[col][j]
    return [row[m:] for row in aug]

# Diagonal training cloud: small flats=2BHK, medium=3BHK, big=4BHK
rows = [
    (850, 2, 42.0), (980, 2, 47.5), (1180, 3, 59.0), (1120, 2, 53.5),
    (1380, 3, 69.0), (1620, 4, 84.5), (1480, 3, 73.5), (1750, 4, 90.0),
]
n, p = len(rows), 2
X = [[1.0, r[0], r[1]] for r in rows]
y = [[r[2]] for r in rows]

Xt = mat_T(X)
inv_XtX = mat_inv(mat_mul(Xt, X))
beta = [r[0] for r in mat_mul(inv_XtX, mat_mul(Xt, y))]

sse = sum((y[i][0] - sum(X[i][j]*beta[j] for j in range(p+1)))**2 for i in range(n))
s_e = math.sqrt(sse / (n - p - 1))

def leverage(xv):
    tmp = [sum(inv_XtX[r][c]*xv[c] for c in range(p+1)) for r in range(p+1)]
    return sum(xv[r]*tmp[r] for r in range(p+1))

h_max = max(leverage(xv) for xv in X)
print(f"Training Max Leverage h_max = {h_max:.4f} | Residual s_e = Rs {s_e:.3f}L")
print()

queries = [
    ("Normal 1250 sqft 3BHK", [1.0, 1250, 3]),
    ("Odd 880 sqft 4BHK (inside marginal min/max!)", [1.0, 880, 4]),
    ("Far 2500 sqft 5BHK (obvious edge)", [1.0, 2500, 5]),
]
for label, xq in queries:
    yhat = sum(xq[j]*beta[j] for j in range(p+1))
    hq = leverage(xq)
    se_pi = s_e * math.sqrt(1.0 + hq)
    flag = "SAFE JOINT INTERP" if hq <= h_max else "HIDDEN/JOINT EXTRAPOLATION ALERT"
    print(f"{label:<45} | Pred=Rs {yhat:5.2f}L | h_new={hq:.3f} | PI_SE=Rs {se_pi:.2f}L | [{flag}]")
