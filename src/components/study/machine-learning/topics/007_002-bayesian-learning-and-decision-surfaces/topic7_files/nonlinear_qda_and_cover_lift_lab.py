import numpy as np

# Topic 7 Lab: Concentric Same-Mean QDA Conic Curve + Cover's Theorem Explicit Lift Solving Circles!
rng = np.random.default_rng(707)
N_each = 800
# Same Mean [0, 0] -> LDA is totally blind (mu1 - mu0 = 0)!
mu = np.array([0.0, 0.0])
S_tight = np.array([[0.15, 0.0], [0.0, 0.15]])  # Class 1: tight inner core
S_wide  = np.array([[4.00, 0.0], [0.0, 4.00]])  # Class 0: broad surrounding ring

X0 = rng.multivariate_normal(mu, S_wide, N_each)
X1 = rng.multivariate_normal(mu, S_tight, N_each)
X = np.vstack([X0, X1])
y = np.hstack([np.zeros(N_each), np.ones(N_each)])

# Exact QDA Discriminants INCLUDING -0.5 ln|Sigma_k|!
def qda_score(X_in, S):
    S_inv = np.linalg.inv(S)
    sign, logdet = np.linalg.slogdet(S)
    return -0.5 * np.sum((X_in @ S_inv) * X_in, axis=1) - 0.5 * logdet

qda_preds = (qda_score(X, S_tight) > qda_score(X, S_wide)).astype(int)
qda_acc = float(np.mean(qda_preds == y))

# Naive centroid difference (LDA assumption fails completely when means coincide!)
mu_est_0, mu_est_1 = X[y == 0].mean(0), X[y == 1].mean(0)
lda_acc = float(np.mean((np.linalg.norm(X - mu_est_1, axis=1) < np.linalg.norm(X - mu_est_0, axis=1)) == y))
assert lda_acc < 0.60 and qda_acc > 0.85

# Part 2: Cover's Theorem - Lift Concentric Rings phi(x) = [x1, x2, x1^2 + x2^2] -> Linear Logistic Solves Cleanly!
Phi = np.column_stack([np.ones(len(X)), X[:, 0], X[:, 1], X[:, 0]**2 + X[:, 1]**2])
w = np.zeros(4)
sigmoid = lambda z: 1.0 / (1.0 + np.exp(-np.clip(z, -25.0, 25.0)))
for _ in range(800):
    p = sigmoid(Phi @ w)
    grad = (Phi.T @ (p - y)) / len(X) + 1e-4 * w
    w -= 0.6 * grad
cover_acc = float(np.mean((sigmoid(Phi @ w) > 0.5) == y))
assert cover_acc > 0.85

print(f"Same-Mean Concentric Gaussians -> LDA Acc={lda_acc:.2%} vs Bayes QDA Acc={qda_acc:.2%}")
print(f"Cover's Linear 3D Lift [x1,x2,r^2] Learned Boundary Acc={cover_acc:.2%} (r^2 weight={w[3]:.3f}) | PASS")
