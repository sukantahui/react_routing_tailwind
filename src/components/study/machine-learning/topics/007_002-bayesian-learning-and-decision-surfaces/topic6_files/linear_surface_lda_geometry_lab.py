import numpy as np

# Topic 6 Lab: Proving Shared-Covariance Gaussian Bayes Reduces Exactly to Linear Hyperplane w^T x + b = 0!
rng = np.random.default_rng(606)
mu0 = np.array([-1.2, 0.3])
mu1 = np.array([+1.2, -0.3])
# Obliquely correlated tilted shared covariance Sigma1 == Sigma2!
Sigma = np.array([[6.0, 4.8], [4.8, 4.0]])
S_inv = np.linalg.inv(Sigma)

# Analytical Exact Bayes LDA Linear Parameters (Priori equal 0.5/0.5)
w_lda = S_inv @ (mu1 - mu0)
b_lda = -0.5 * (mu1 @ S_inv @ mu1) + 0.5 * (mu0 @ S_inv @ mu0)

# Compare against Full Multivariate Gaussian Log-Density Ratio across 2000 test samples
X0 = rng.multivariate_normal(mu0, Sigma, 1000)
X1 = rng.multivariate_normal(mu1, Sigma, 1000)
X = np.vstack([X0, X1])
y = np.hstack([np.zeros(1000), np.ones(1000)])

def gauss_logpdf(X_in, mu):
    diff = X_in - mu
    return -0.5 * np.sum((diff @ S_inv) * diff, axis=1)  # identical -0.5*log|Sigma| cancels!

pred_full_bayes = (gauss_logpdf(X, mu1) > gauss_logpdf(X, mu0)).astype(int)
pred_linear_hyper = ((X @ w_lda + b_lda) > 0).astype(int)
assert np.array_equal(pred_full_bayes, pred_linear_hyper)  # 100% Exact Algebraic Identity!

# Compare accuracy against Naive Euclidean Midpoint (ignoring Sigma!)
pred_euclid = (np.linalg.norm(X - mu1, axis=1) < np.linalg.norm(X - mu0, axis=1)).astype(int)
acc_lda = float(np.mean(pred_linear_hyper == y))
acc_euc = float(np.mean(pred_euclid == y))
assert acc_lda > acc_euc + 0.10

# Check Hyperplane Signed Euclidean Distance formula for 3x1 - 4x2 - 10 = 0 at x=(6,1)
w_ex = np.array([3.0, -4.0]); b_ex = -10.0; x_q = np.array([6.0, 1.0])
signed_dist = float((w_ex @ x_q + b_ex) / np.linalg.norm(w_ex))
assert abs(signed_dist - 0.80) < 1e-12

print(f"Full Bayes vs Linear w^T x + b = 0 Match = 100.00% EXACT | w_lda={np.round(w_lda, 3)}")
print(f"Tilted Covariance Acc: Bayes LDA={acc_lda:.2%} vs Naive Euclidean={acc_euc:.2%}")
print(f"Signed Distance (3x1-4x2-10=0) at (6,1) = {signed_dist:+.2f} units | PASS")
