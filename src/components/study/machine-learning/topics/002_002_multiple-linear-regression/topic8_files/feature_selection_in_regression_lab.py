"""
Topic 8: Feature Selection — R^2 Trap vs Adjusted R^2, AIC, BIC & Test RMSE
Demonstrates adding useless random predictors inflating plain R^2 while harming Adj R^2, BIC, and Test RMSE.
"""
import math
import random

random.seed(7)

def fit_mlr_eval(X_tr, y_tr, X_te, y_te):
    n, k = len(X_tr), len(X_tr[0])
    p = k - 1
    XtX = [[sum(X_tr[i][r]*X_tr[i][c] for i in range(n)) for c in range(k)] for r in range(k)]
    Xty = [sum(X_tr[i][r]*y_tr[i] for i in range(n)) for r in range(k)]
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
    my = sum(y_tr) / n
    tss = sum((v - my) ** 2 for v in y_tr)
    sse = sum((y_tr[i] - sum(X_tr[i][j]*beta[j] for j in range(k)))**2 for i in range(n))
    r2 = 1.0 - sse / tss
    adj_r2 = 1.0 - ((1.0 - r2) * (n - 1)) / (n - p - 1)
    bic = n * math.log(sse / n) + math.log(n) * k
    test_sse = sum((y_te[i] - sum(X_te[i][j]*beta[j] for j in range(k)))**2 for i in range(len(X_te)))
    test_rmse = math.sqrt(test_sse / len(X_te))
    return p, r2, adj_r2, bic, test_rmse

# True relationship uses ONLY x1 and x2; x3..x5 are pure independent noise!
def gen_rows(m):
    rows = []
    for _ in range(m):
        x1, x2 = random.uniform(1, 10), random.uniform(1, 5)
        n3, n4, n5 = random.gauss(0, 1), random.gauss(0, 1), random.gauss(0, 1)
        y = 10.0 + 3.0*x1 + 4.0*x2 + random.gauss(0, 1.5)
        rows.append(([1.0, x1, x2, n3, n4, n5], y))
    return rows

tr_rows, te_rows = gen_rows(20), gen_rows(30)
print("Model Subset Comparison (Truth = X1 + X2 only; X3..X5 are pure random noise):")
print()
for p_cnt, label in [(1, "Underfit (X1 only)"), (2, "Exact True (X1+X2)"), (4, "+2 Noise Cols"), (5, "+3 Noise Cols")]:
    Xtr = [r[0][:p_cnt+1] for r in tr_rows]
    Xte = [r[0][:p_cnt+1] for r in te_rows]
    p, r2, adj, bic, trmse = fit_mlr_eval(Xtr, [r[1] for r in tr_rows], Xte, [r[1] for r in te_rows])
    print(f"{label:<21} | p={p} | R2={r2:.4f} | Adj_R2={adj:.4f} | BIC={bic:6.2f} | Test_RMSE={trmse:.3f}")
