import numpy as np

# Topic 17 Lab (Worked Example 3): Exact 4x3 Orthogonal Hadamard Lasso + KKT Subgradient Audit!
X = np.array([
    [ 1.0,  1.0,  1.0],
    [ 1.0, -1.0, -1.0],
    [-1.0,  1.0, -1.0],
    [-1.0, -1.0,  1.0],
])  # Exact orthogonal columns: X.T @ X = 4 * I_3, zero column means!
n = len(X)
assert np.allclose(X.T @ X, n * np.eye(3)) and np.allclose(X.mean(0), 0.0)

rho_true = np.array([1.80, 0.40, -1.20])
y_c = X @ rho_true  # Zero-noise target giving exact correlations rho = [1.8, 0.4, -1.2]!
y = y_c + 10.0      # Add offset b = 10.0 to check intercept stays untouched!

def solve_lasso_cd(X_in, y_in, alpha, max_iter=200):
    yc = y_in - y_in.mean()
    m, d = X_in.shape
    w = np.zeros(d)
    for _ in range(max_iter):
        w_old = w.copy()
        for j in range(d):
            r_no_j = yc - (X_in @ w - X_in[:, j] * w[j])
            rho_j = float(np.dot(X_in[:, j], r_no_j)) / m
            w[j] = np.sign(rho_j) * max(0.0, abs(rho_j) - alpha)
        if np.max(np.abs(w - w_old)) < 1e-12:
            break
    b = float(y_in.mean() - X_in.mean(0) @ w)
    return w, b

alpha_max = float(np.max(np.abs(X.T @ y_c)) / n)
w_06, b_06 = solve_lasso_cd(X, y, alpha=0.60)
w_13, _    = solve_lasso_cd(X, y, alpha=1.30)
w_max, _   = solve_lasso_cd(X, y, alpha=alpha_max)

assert np.isclose(alpha_max, 1.80)
assert np.allclose(w_06, [1.20, 0.0, -0.60]) and np.isclose(b_06, 10.0)
assert np.allclose(w_13, [0.50, 0.0, 0.0])
assert np.all(w_max == 0.0)

# Exact KKT Gradient Check on alpha = 0.60:
g = (X.T @ (X @ w_06 - y_c)) / n  # [-0.6, -0.4, +0.6]
assert np.isclose(g[0], -0.60) and abs(g[1]) <= 0.60 and np.isclose(g[2], +0.60)

print(f"Hadamard X^T X = 4*I | alpha_max={alpha_max:.2f}")
print(f"alpha=0.60 -> w={w_06.tolist()}, b={b_06:.1f} | KKT grad={np.round(g, 2).tolist()} (EXACT!)")
print(f"alpha=1.30 -> w={w_13.tolist()} | alpha=1.80 -> w={w_max.tolist()} | PASS")
