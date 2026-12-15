import numpy as np

# Topic 4 Lab: Complete Tipping Binary RVM Classification via Laplace IRLS + MacKay Calibration (Pure NumPy!)
rng = np.random.default_rng(404)
# Non-linear XOR / Diagonal Cluster Classification (targets t in {0, 1}!):
c1 = rng.normal([1.6, 1.6], 0.55, (15, 2));   c2 = rng.normal([-1.6, -1.6], 0.55, (15, 2))
c3 = rng.normal([1.6, -1.6], 0.55, (15, 2));  c4 = rng.normal([-1.6, 1.6], 0.55, (15, 2))
X = np.vstack([c1, c2, c3, c4])
t = np.hstack([np.ones(30), np.zeros(30)])  # Diagonal quadrants -> Class 1 vs Off-diagonal -> Class 0!

def rbf_mat(A, B, gamma=0.35):
    sq = np.sum((A[:, None, :] - B[None, :, :]) ** 2, axis=-1)
    return np.column_stack([np.ones(len(A)), np.exp(-gamma * sq)])

Phi = rbf_mat(X, X, gamma=0.35)
N, M = Phi.shape
sigmoid = lambda z: 1.0 / (1.0 + np.exp(-np.clip(z, -30.0, 30.0)))

alpha = np.ones(M) * 1.0
active = np.arange(M)
w_mp = np.zeros(M)

for outer in range(75):
    Pa = Phi[:, active]
    al_a = alpha[active]
    w_a = w_mp[active].copy()
    # Inner Newton-Raphson / IRLS steps to find exact concave MAP mode w_MP:
    for _ in range(10):
        y_hat = sigmoid(Pa @ w_a)
        B = np.maximum(1e-6, y_hat * (1.0 - y_hat))
        grad = Pa.T @ (y_hat - t) + al_a * w_a
        H = (Pa.T * B[None, :]) @ Pa + np.diag(al_a) + 1e-6 * np.eye(len(active))
        w_a -= np.linalg.solve(H, grad)
    y_hat = sigmoid(Pa @ w_a)
    B = np.maximum(1e-6, y_hat * (1.0 - y_hat))
    Sigma = np.linalg.inv((Pa.T * B[None, :]) @ Pa + np.diag(al_a) + 1e-6 * np.eye(len(active)))
    w_mp[active] = w_a
    gamma = 1.0 - al_a * np.diag(Sigma)
    alpha[active] = np.clip(np.where(np.abs(w_a) > 1e-5, gamma / (w_a ** 2 + 1e-12), 1e9), 1e-6, 1e9)
    keep = alpha[active] < 1e3
    if np.sum(keep) >= 2:
        active = active[keep]

# Final clean posterior covariance on retained Relevance Vectors:
Pa_f = Phi[:, active]
y_tr = sigmoid(Pa_f @ w_mp[active])
B_f = np.maximum(1e-6, y_tr * (1.0 - y_tr))
Sigma_f = np.linalg.inv((Pa_f.T * B_f[None, :]) @ Pa_f + np.diag(alpha[active]) + 1e-6 * np.eye(len(active)))

# Predict calibrated probabilities with MacKay kappa(s^2) on test queries:
X_q = np.array([[1.6, 1.6], [1.6, -1.6], [0.0, 0.0]])
Phi_q = rbf_mat(X_q, X, gamma=0.35)[:, active]
mu_a = Phi_q @ w_mp[active]
var_a = np.sum((Phi_q @ Sigma_f) * Phi_q, axis=1)
kappa = 1.0 / np.sqrt(1.0 + (np.pi / 8.0) * var_a)
prob_q = sigmoid(kappa * mu_a)

rv_idx = active[active > 0] - 1
tr_acc = float(np.mean((y_tr >= 0.5) == t))

assert len(rv_idx) <= 12                    # Extremely sparse vs 60 points on 4-cluster XOR!
assert tr_acc >= 0.96
assert prob_q[0] > 0.90 and prob_q[1] < 0.10  # Sharp calibrated confidence inside class cores!

print(f"4-Cluster Non-Linear XOR RVM Classification: Retained {len(rv_idx)}/{N} RVs | Train Acc={tr_acc:.2%}")
print(f"Calibrated Queries: (1.6,1.6)->P={prob_q[0]:.3f} | (1.6,-1.6)->P={prob_q[1]:.3f} | Center(0,0)->P={prob_q[2]:.3f} | PASS")
