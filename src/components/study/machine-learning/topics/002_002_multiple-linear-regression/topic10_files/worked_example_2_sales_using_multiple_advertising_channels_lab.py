"""
Topic 10: Worked Example 2 — Multi-Channel Advertising Sales Regression (INR)
Exposes fake SLR Print credit vs 3-channel MLR, tests Adjusted R2 dropping Print, and checks budget shift ROI.
"""
import math

def solve_mlr(X, y):
    n, k = len(X), len(X[0])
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
    adj = 1.0 - ((1.0 - r2)*(n - 1))/(n - (k - 1) - 1)
    return beta, r2, adj, math.sqrt(sse/n)

# 10 Months: (YT_k, Insta_k, Print_k) -> Sales_Lakhs
# Note: Print happens to scale loosely alongside YT/Insta yet adds minimal real sales lift!
months = [
    (20, 10, 12,  8.6),
    (25, 16, 14, 11.2),
    (30, 14, 18, 11.5),
    (35, 22, 16, 14.7),
    (40, 20, 22, 15.0),
    (48, 28, 24, 18.8),
    (52, 24, 29, 18.3),
    (60, 32, 30, 22.1),
    (65, 36, 35, 24.1),
    (72, 30, 38, 23.6),
]

y = [m[3] for m in months]
# 1) Misleading Standalone SLR on Print alone
b_print_slr, r2_ps, _, _ = solve_mlr([[1.0, m[2]] for m in months], y)
# 2) Full 3-Channel MLR
b3, r2_3, adj_3, rmse_3 = solve_mlr([[1.0, m[0], m[1], m[2]] for m in months], y)
# 3) Lean 2-Channel MLR (dropping Print)
b2, r2_2, adj_2, rmse_2 = solve_mlr([[1.0, m[0], m[1]] for m in months], y)

print(f"Misleading SLR (Print only): Sales = {b_print_slr[0]:.2f} + {b_print_slr[1]:.3f}*Print (R2={r2_ps:.3f})")
print(f"3-Ch MLR (YT+Insta+Print)  : b0={b3[0]:.2f}, YT={b3[1]:.3f}, Insta={b3[2]:.3f}, Print={b3[3]:.3f} | Adj_R2={adj_3:.5f} | RMSE={rmse_3:.3f}L")
print(f"2-Ch MLR (YT+Insta only)   : b0={b2[0]:.2f}, YT={b2[1]:.3f}, Insta={b2[2]:.3f} | Adj_R2={adj_2:.5f} | RMSE={rmse_2:.3f}L")
