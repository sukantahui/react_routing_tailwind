"""
Topic 7: Training Error vs Testing Error — Polynomial Underfit / Sweet-Spot / Overfit Demo
Fits degree d = 1, 2, 5, 7 polynomials on noisy quadratic data and contrasts Train vs Held-out Test RMSE.
"""
import math
import random

random.seed(21)

def fit_poly_eval(x_tr, y_tr, x_te, y_te, deg):
    n = len(x_tr)
    X_tr = [[x ** p for p in range(deg + 1)] for x in x_tr]
    k = deg + 1
    XtX = [[sum(X_tr[i][r]*X_tr[i][c] for i in range(n)) for c in range(k)] for r in range(k)]
    # Tiny tiny jitter 1e-10 purely for numeric inverse safety at high deg on small grid
    for d in range(k):
        XtX[d][d] += 1e-10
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
    w = [aug[r][k] for r in range(k)]
    pred_fn = lambda xv: sum(w[p] * (xv ** p) for p in range(k))
    tr_rmse = math.sqrt(sum((y - pred_fn(x))**2 for x, y in zip(x_tr, y_tr)) / n)
    te_rmse = math.sqrt(sum((y - pred_fn(x))**2 for x, y in zip(x_te, y_te)) / len(x_te))
    return tr_rmse, te_rmse

# True curved function: y = 5 + 2*x + 0.8*x^2 + Gaussian noise
x_train = [-3.0, -2.2, -1.5, -0.6, 0.2, 1.0, 1.8, 2.5, 3.0]
y_train = [5 + 2*x + 0.8*x*x + random.gauss(0, 1.2) for x in x_train]
x_test  = [-2.6, -1.8, -1.0, -0.2, 0.6, 1.4, 2.1, 2.8]
y_test  = [5 + 2*x + 0.8*x*x + random.gauss(0, 1.2) for x in x_test]

print("Truth = Quadratic (deg=2) | n_train = 9 points:")
for d in [1, 2, 5, 7]:
    tr, te = fit_poly_eval(x_train, y_train, x_test, y_test, d)
    status = "UNDERFIT" if d == 1 else ("SWEET SPOT!" if d == 2 else "OVERFIT!")
    print(f"  Degree d={d} | Train_RMSE = {tr:5.2f} | Test_RMSE = {te:6.2f} | [{status}]")
