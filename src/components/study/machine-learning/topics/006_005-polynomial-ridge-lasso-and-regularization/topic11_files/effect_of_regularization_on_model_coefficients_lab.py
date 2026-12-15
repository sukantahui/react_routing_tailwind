import numpy as np

# Topic 11 Lab: Regularization Trace Comparison + Monotonic Global Norm Check + Individual Sign Flip!
rng = np.random.default_rng(1111)
n = 60
x1 = rng.normal(0, 1, n)
x2 = 0.995 * x1 + 0.08 * rng.normal(size=n)  # High correlation twin!
x3 = rng.normal(0, 1, n)                     # Pure uncorrelated noise feature!
X = np.column_stack([x1, x2, x3])
X = (X - X.mean(0)) / X.std(0)
y = 3.0 * X[:, 0] + rng.normal(0, 0.3, n)
y_c = y - y.mean()

def st(z, a): return np.sign(z) * max(0.0, abs(z) - a)
def lasso_cd(X_in, yc, a):
    m, d = X_in.shape; w = np.zeros(d)
    for _ in range(300):
        for j in range(d):
            r = yc - (X_in @ w - X_in[:, j] * w[j])
            w[j] = st(float(np.dot(X_in[:, j], r)) / m, a)
    return w

lams = [0.0, 0.2, 2.0, 15.0, 80.0]
ridge_norms, ridge_zeros = [], []
for lam in lams:
    wr = np.linalg.solve(X.T @ X + lam * np.eye(3), X.T @ y_c)
    ridge_norms.append(float(np.linalg.norm(wr)))
    ridge_zeros.append(int(np.sum(np.abs(wr) < 1e-12)))

# Check global Ridge L2 norm shrinks monotonically AND never hits exact zero for finite lam > 0!
assert all(ridge_norms[i] >= ridge_norms[i + 1] for i in range(len(ridge_norms) - 1))
assert all(z == 0 for z in ridge_zeros)

# Compare Lasso exact zero counts across increasing alpha:
alphas = [0.05, 0.4, 1.5, 4.0]
lasso_l1_norms, lasso_zeros = [], []
for a in alphas:
    wl = lasso_cd(X, y_c, a)
    lasso_l1_norms.append(float(np.sum(np.abs(wl))))
    lasso_zeros.append(int(np.sum(wl == 0.0)))

assert all(lasso_l1_norms[i] >= lasso_l1_norms[i + 1] - 1e-9 for i in range(len(lasso_l1_norms) - 1))
assert lasso_zeros[0] <= lasso_zeros[-1] and lasso_zeros[-1] == 3

print("Ridge Norms (L2, Zeros):", [(round(v, 3), z) for v, z in zip(ridge_norms, ridge_zeros)])
print("Lasso Norms (L1, Zeros):", [(round(v, 3), z) for v, z in zip(lasso_l1_norms, lasso_zeros)], "| PASS")
