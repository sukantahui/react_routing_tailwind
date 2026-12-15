import numpy as np

# Topic 9 Lab: Complete Pure-NumPy Benchmark Comparing Linear/RBF Soft-SVM vs RVM on Same Noisy Non-Linear Set!
rng = np.random.default_rng(909)
# Overlapping 2D Crescents / Concentric Clusters (N_tr = 90, N_te = 200):
def gen_data(n_half):
    ang1 = rng.uniform(0, np.pi, n_half); r1 = 1.8 + rng.normal(0, 0.38, n_half)
    ang2 = rng.uniform(0, np.pi, n_half); r2 = 0.6 + rng.normal(0, 0.35, n_half)
    X1 = np.column_stack([r1 * np.cos(ang1), r1 * np.sin(ang1)])         # Class 1 (outer arch)
    X2 = np.column_stack([r2 * np.cos(ang2) + 0.2, r2 * np.sin(ang2)])   # Class 0 (inner arch, noisy overlap!)
    X = np.vstack([X1, X2])
    y01 = np.hstack([np.ones(n_half), np.zeros(n_half)])
    return X, y01

X_tr, y_tr01 = gen_data(45)
X_te, y_te01 = gen_data(100)
y_tr_pm = np.where(y_tr01 == 1, 1.0, -1.0)

rbf = lambda A, B, g=0.8: np.exp(-g * np.sum((A[:, None, :] - B[None, :, :]) ** 2, axis=-1))
K_tr = rbf(X_tr, X_tr, 0.8)
K_te = rbf(X_te, X_tr, 0.8)

# 1. Dual RBF Soft-SVM Solver (Box 0 <= a_i <= C via Projected Coordinate Ascent):
C_svm = 2.0
N = len(X_tr)
Q = (y_tr_pm[:, None] * y_tr_pm[None, :]) * K_tr
a_svm = np.zeros(N); lam = 0.0; rho = 20.0
for _ in range(300):
    for i in range(N):
        Q_ii = Q[i, i] + rho
        others = np.sum(a_svm * y_tr_pm) - a_svm[i] * y_tr_pm[i]
        grad_r = float(np.dot(Q[i], a_svm) - Q[i, i] * a_svm[i])
        val = (1.0 - grad_r - y_tr_pm[i] * (lam + rho * others)) / Q_ii
        a_svm[i] = float(np.clip(val, 0.0, C_svm))
    lam += rho * float(np.sum(a_svm * y_tr_pm))

sv_idx = np.where(a_svm > 1e-3)[0]
free_sv = np.where((a_svm > 1e-3) & (a_svm < C_svm - 1e-3))[0]
b_svm = float(np.mean(y_tr_pm[free_sv if len(free_sv) else sv_idx] - (K_tr[free_sv if len(free_sv) else sv_idx] @ (a_svm * y_tr_pm))))
acc_svm = float(np.mean(((K_te @ (a_svm * y_tr_pm) + b_svm) >= 0) == (y_te01 == 1)))

# 2. Laplace RVM Classification on IDENTICAL RBF K_tr Matrix!
Phi = np.column_stack([np.ones(N), K_tr])
M = Phi.shape[1]
sigmoid = lambda z: 1.0 / (1.0 + np.exp(-np.clip(z, -30, 30)))
alpha = np.ones(M); active = np.arange(M); w_mp = np.zeros(M)
for _ in range(45):
    Pa = Phi[:, active]; al_a = alpha[active]; wa = w_mp[active].copy()
    for _ in range(8):
        yh = sigmoid(Pa @ wa); B = np.maximum(1e-6, yh * (1.0 - yh))
        wa -= np.linalg.solve((Pa.T * B[None, :]) @ Pa + np.diag(al_a) + 1e-6 * np.eye(len(active)), Pa.T @ (yh - y_tr01) + al_a * wa)
    yh = sigmoid(Pa @ wa); B = np.maximum(1e-6, yh * (1.0 - yh))
    Sig = np.linalg.inv((Pa.T * B[None, :]) @ Pa + np.diag(al_a) + 1e-6 * np.eye(len(active)))
    w_mp[active] = wa
    gam = 1.0 - al_a * np.diag(Sig)
    alpha[active] = np.clip(np.where(np.abs(wa) > 1e-5, gam / (wa ** 2 + 1e-12), 1e9), 1e-6, 1e9)
    keep = alpha[active] < 1e4
    if np.sum(keep) >= 2: active = active[keep]

Phi_te_f = np.column_stack([np.ones(len(X_te)), K_te])[:, active]
prob_rvm = sigmoid(Phi_te_f @ w_mp[active])
acc_rvm = float(np.mean((prob_rvm >= 0.5) == (y_te01 == 1)))
n_rvs = int(np.sum(active > 0))
brier_rvm = float(np.mean((prob_rvm - y_te01) ** 2))

assert n_rvs < len(sv_idx) * 0.5   # RVM keeps less than HALF as many vectors as SVM!
assert acc_svm > 0.85 and acc_rvm > 0.85

print(f"HEAD-TO-HEAD ON IDENTICAL RBF KERNEL (N_train={N}, N_test=200):")
print(f"  SVM (C=2.0) : Kept {len(sv_idx):2d}/{N} Support Vectors   | Test Acc={acc_svm:.2%}")
print(f"  RVM (Bayes) : Kept {n_rvs:2d}/{N} Relevance Vectors | Test Acc={acc_rvm:.2%} | Calibrated Brier={brier_rvm:.4f} | PASS")
