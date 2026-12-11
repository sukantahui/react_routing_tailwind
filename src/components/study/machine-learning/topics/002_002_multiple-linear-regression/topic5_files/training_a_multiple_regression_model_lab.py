"""
Topic 5: Training Multiple Regression — Scaled Vectorized Gradient Descent vs Exact Direct Solve
Demonstrates proper train/test split, train-only z-scaling, GD convergence, and unscaling.
"""
import math

def solve_sys(A, b):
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

# Data: (Area_sqft, Bedrooms, Age_yrs) -> Price_Lakhs
train = [
    (850,  2, 8, 40.0), (980,  2, 4, 48.0), (1180, 3, 5, 58.0),
    (1380, 3, 2, 70.0), (1550, 4, 6, 78.5), (1750, 4, 1, 91.5),
]
test = [(1100, 2, 3, 54.5), (1450, 3, 4, 72.0)]

# 1. Exact Direct Solve on Train
X_tr = [[1.0, r[0], r[1], r[2]] for r in train]
y_tr = [r[3] for r in train]
n, k = len(X_tr), 4
XtX = [[sum(X_tr[i][r] * X_tr[i][c] for i in range(n)) for c in range(k)] for r in range(k)]
Xty = [sum(X_tr[i][r] * y_tr[i] for i in range(n)) for r in range(k)]
b_exact = solve_sys(XtX, Xty)

# 2. Train-Only Z-Score Standardization + Vectorized Batch Gradient Descent
means = [sum(r[j] for r in train) / n for j in range(3)]
stds  = [math.sqrt(sum((r[j] - means[j]) ** 2 for r in train) / n) for j in range(3)]

Z_tr = [[1.0] + [(r[j] - means[j]) / stds[j] for j in range(3)] for r in train]
w = [0.0] * k
lr = 0.15
for epoch in range(4000):
    preds = [sum(Z_tr[i][j] * w[j] for j in range(k)) for i in range(n)]
    errs = [y_tr[i] - preds[i] for i in range(n)]
    for j in range(k):
        grad_neg = (2.0 / n) * sum(errs[i] * Z_tr[i][j] for i in range(n))
        w[j] += lr * grad_neg

# Unscale w back to raw units b_gd
b_gd_slopes = [w[j + 1] / stds[j] for j in range(3)]
b_gd_0 = w[0] - sum(b_gd_slopes[j] * means[j] for j in range(3))
b_gd = [b_gd_0] + b_gd_slopes

print("Exact Direct Weights:", [round(v, 4) for v in b_exact])
print("Scaled GD Weights   :", [round(v, 4) for v in b_gd])

# Evaluate on held-out test set safely
test_errs = [r[3] - (b_exact[0] + b_exact[1]*r[0] + b_exact[2]*r[1] + b_exact[3]*r[2]) for r in test]
print(f"Held-Out Test RMSE  : Rs {math.sqrt(sum(e*e for e in test_errs)/len(test)):.3f} Lakhs")
