"""
Topic 2: Multiple Regression Equation — Matrix Form y = X*beta + e & Orthogonality Check
Verifies matrix dimensions, centroid anchor identity, and X^T * e == 0 in pure Python.
"""

def mat_T(A):
    return [[A[r][c] for r in range(len(A))] for c in range(len(A[0]))]

def mat_mul(A, B):
    return [[sum(A[i][k] * B[k][j] for k in range(len(B))) for j in range(len(B[0]))] for i in range(len(A))]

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

# Features: [1, Hours, MockTests]; Target: Marks
X = [
    [1.0, 2.0, 1.0], [1.0, 3.5, 2.0], [1.0, 4.5, 2.0],
    [1.0, 6.0, 3.0], [1.0, 7.5, 4.0], [1.0, 9.0, 5.0],
]
y = [[40.0], [50.0], [55.0], [67.0], [78.0], [90.0]]
n, k = len(X), len(X[0])

Xt = mat_T(X)
XtX = mat_mul(Xt, X)
Xty = [row[0] for row in mat_mul(Xt, y)]
beta = solve_sys(XtX, Xty)

y_hat = [sum(X[i][j] * beta[j] for j in range(k)) for i in range(n)]
e = [[y[i][0] - y_hat[i]] for i in range(n)]
Xt_e = [row[0] for row in mat_mul(Xt, e)]

x1_bar = sum(r[1] for r in X) / n
x2_bar = sum(r[2] for r in X) / n
y_bar = sum(r[0] for r in y) / n
y_at_mean = beta[0] + beta[1]*x1_bar + beta[2]*x2_bar

print(f"Design Matrix X shape: ({n}, {k}) -> X^T X shape: ({len(XtX)}, {len(XtX[0])})")
print(f"Equation: Marks_hat = {beta[0]:.4f} + {beta[1]:.4f}*Hours + {beta[2]:.4f}*Mocks")
print(f"Centroid verify: f(x1_bar={x1_bar:.2f}, x2_bar={x2_bar:.2f}) = {y_at_mean:.4f} == y_bar={y_bar:.4f}")
print(f"Orthogonality check X^T * e = {[round(v, 12) for v in Xt_e]}")
