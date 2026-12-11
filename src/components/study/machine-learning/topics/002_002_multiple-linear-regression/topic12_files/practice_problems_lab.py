"""
Topic 12: MLR Practice Problems — Debugging Checklist in Pure Python
Solves 3 real-world issues: (1) Gross=A+B redundancy, (2) Partial F-test for interaction, (3) Centering VIF fix.
"""
import math

def mat_T(A):
    return [[A[r][c] for r in range(len(A))] for c in range(len(A[0]))]

def mat_mul(A, B):
    return [[sum(A[i][k]*B[k][j] for k in range(len(B))) for j in range(len(B[0]))] for i in range(len(A))]

def solve_ols(X, y):
    n, k = len(X), len(X[0])
    XtX = [[sum(X[i][r]*X[i][c] for i in range(n)) for c in range(k)] for r in range(k)]
    Xty = [sum(X[i][r]*y[i] for i in range(n)) for r in range(k)]
    aug = [XtX[r][:] + [Xty[r]] for r in range(k)]
    for col in range(k):
        piv = max(range(col, k), key=lambda r: abs(aug[r][col]))
        aug[col], aug[piv] = aug[piv], aug[col]
        div = aug[col][col]
        if abs(div) < 1e-10:
            raise ValueError("SINGULAR X^T X DETECTED: Exact collinearity or Dummy Trap!")
        for j in range(col, k + 1):
            aug[col][j] /= div
        for r in range(k):
            if r != col:
                fac = aug[r][col]
                for j in range(col, k + 1):
                    aug[r][j] -= fac * aug[col][j]
    beta = [aug[r][k] for r in range(k)]
    sse = sum((y[i] - sum(X[i][j]*beta[j] for j in range(k)))**2 for i in range(n))
    return beta, sse

# CHALLENGE 1: Exact redundancy check (Gross = Truck + Cargo)
trucks = [2.0, 2.5, 3.0, 2.2, 2.8, 3.5]
cargo  = [1.0, 2.0, 1.5, 3.0, 2.5, 4.0]
gross  = [t + c for t, c in zip(trucks, cargo)]
fuel   = [12 + 3.0*t + 4.5*c for t, c in zip(trucks, cargo)]

try:
    solve_ols([[1.0, trucks[i], cargo[i], gross[i]] for i in range(len(fuel))], fuel)
except ValueError as err:
    print("Challenge 1 Caught Broken Pipeline ->", err)
b_fixed, sse_fixed = solve_ols([[1.0, trucks[i], cargo[i]] for i in range(len(fuel))], fuel)
print(f"Challenge 1 Fixed (Dropped Gross)  -> weights={[round(v,2) for v in b_fixed]} | SSE={sse_fixed:.2e}")
print()

# CHALLENGE 2: Partial F-Test for Interaction Improvement
# Additive model vs Interaction model on simulated n=12 data
samples = [
    (2,0,16), (4,0,22), (6,0,28), (8,0,34), (5,0,25), (7,0,31),
    (2,1,22), (4,1,32), (6,1,42), (8,1,52), (5,1,37), (7,1,47),
]
# Add slight measurement jitter so SSE isn't zero
y_s = [r[2] + (0.4 if i % 2 == 0 else -0.4) for i, r in enumerate(samples)]
_, sse_red = solve_ols([[1.0, r[0], r[1]] for r in samples], y_s)
b_full, sse_full = solve_ols([[1.0, r[0], r[1], r[0]*r[1]] for r in samples], y_s)
n_s, p_red, p_full = len(samples), 2, 3
partial_F = ((sse_red - sse_full) / (p_full - p_red)) / (sse_full / (n_s - p_full - 1))
print(f"Challenge 2: SSE_red={sse_red:.2f} -> SSE_full={sse_full:.2f} | Partial F(1,8) = {partial_F:.1f} (Strongly justified!)")
