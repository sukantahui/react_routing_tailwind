"""
Topic 4: Interpreting Coefficients — Ceteris Paribus, Global F vs Individual t, Interaction Slopes
Computes full OLS SE vector, t-stats, Global F-stat, and demonstrates interaction slope comparison.
"""
import math

def mat_T(A):
    return [[A[r][c] for r in range(len(A))] for c in range(len(A[0]))]

def mat_mul(A, B):
    return [[sum(A[i][k] * B[k][j] for k in range(len(B))) for j in range(len(B[0]))] for i in range(len(A))]

def mat_inv(M):
    m = len(M)
    aug = [M[i][:] + [1.0 if i == j else 0.0 for j in range(m)] for i in range(m)]
    for col in range(m):
        piv = max(range(col, m), key=lambda r: abs(aug[r][col]))
        aug[col], aug[piv] = aug[piv], aug[col]
        div = aug[col][col]
        for j in range(2 * m):
            aug[col][j] /= div
        for r in range(m):
            if r != col:
                fac = aug[r][col]
                for j in range(2 * m):
                    aug[r][j] -= fac * aug[col][j]
    return [row[m:] for row in aug]

# Data: (Exp_yrs, Is_Masters, Exp*Is_Masters) -> Salary_Lakhs
raw = [
    (1, 0, 3.8), (2, 0, 4.4), (4, 0, 5.5), (6, 0, 6.6), (8, 0, 7.5),
    (1, 1, 4.9), (2, 1, 5.7), (4, 1, 7.3), (6, 1, 9.0), (8, 1, 10.6),
]
n, p = len(raw), 3
X = [[1.0, r[0], r[1], r[0]*r[1]] for r in raw]
y = [[r[2]] for r in raw]

Xt = mat_T(X)
inv_XtX = mat_inv(mat_mul(Xt, X))
beta = [row[0] for row in mat_mul(inv_XtX, mat_mul(Xt, y))]

preds = [sum(X[i][j] * beta[j] for j in range(p + 1)) for i in range(n)]
sse = sum((y[i][0] - preds[i]) ** 2 for i in range(n))
my = sum(r[0] for r in y) / n
tss = sum((r[0] - my) ** 2 for r in y)
r2 = 1.0 - sse / tss
df_res = n - p - 1
s_e2 = sse / df_res
f_stat = (r2 / p) / ((1.0 - r2) / df_res)

names = ["Intercept (BTech@0yr)", "Exp (BTech slope)", "Is_Masters (@0yr)", "Exp*Masters (Slope Diff)"]
print(f"R^2 = {r2:.5f} | Global F({p},{df_res}) = {f_stat:.2f}")
print()
for j, name in enumerate(names):
    se_j = math.sqrt(s_e2 * inv_XtX[j][j])
    t_j = beta[j] / se_j
    print(f"{name:<25} | b={beta[j]:+7.4f} | SE={se_j:6.4f} | t={t_j:+7.2f}")
print()
print(f"Implied Annual Raise: Non-Masters = Rs {beta[1]:.2f}L/yr | Masters = Rs {beta[1]+beta[3]:.2f}L/yr")
