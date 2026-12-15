import numpy as np

# Topic 7 Lab: Paired 5-Fold CV Model Showdown (Dummy vs Scaled Ridge vs Unpruned Stump/Poly) + 1-SE Selector
rng = np.random.default_rng(707)
n = 250
x1 = rng.uniform(-2, 2, n)
x2 = rng.uniform(-2, 2, n)
# Clean predominantly linear signal + modest noise (simpler Ridge should tie complex Poly inside 1 SE!)
y = 3.5 * x1 - 2.0 * x2 + 0.15 * (x1 ** 2) + rng.normal(0, 1.1, n)

X = np.column_stack([x1, x2])
folds = np.array_split(np.arange(n), 5)

rmse_dummy, rmse_ridge, rmse_poly = [], [], []
for k in range(5):
    va = folds[k]; tr = np.setdiff1d(np.arange(n), va)
    # 1. Dummy Mean Baseline
    rmse_dummy.append(float(np.sqrt(np.mean((y[va] - np.mean(y[tr])) ** 2))))

    # 2. Scaled Linear Ridge (inside-fold standardization!)
    mu, sd = X[tr].mean(0), X[tr].std(0)
    Ztr, Zva = (X[tr] - mu) / sd, (X[va] - mu) / sd
    A_tr = np.column_stack([np.ones(len(tr)), Ztr])
    A_va = np.column_stack([np.ones(len(va)), Zva])
    reg = np.diag([0.0, 1.0, 1.0])
    w_r = np.linalg.solve(A_tr.T @ A_tr + reg, A_tr.T @ y[tr])
    rmse_ridge.append(float(np.sqrt(np.mean((y[va] - A_va @ w_r) ** 2))))

    # 3. High-Degree Degree-4 Polynomial Ridge (higher complexity candidate!)
    def poly4(Z):
        return np.column_stack([np.ones(len(Z)), Z[:, 0], Z[:, 1], Z[:, 0]**2, Z[:, 1]**2, Z[:, 0]*Z[:, 1], Z[:, 0]**3, Z[:, 0]**4])
    P_tr, P_va = poly4(Ztr), poly4(Zva)
    w_p = np.linalg.solve(P_tr.T @ P_tr + 0.05 * np.eye(P_tr.shape[1]), P_tr.T @ y[tr])
    rmse_poly.append(float(np.sqrt(np.mean((y[va] - P_va @ w_p) ** 2))))

m_dum, m_rid, m_pol = float(np.mean(rmse_dummy)), float(np.mean(rmse_ridge)), float(np.mean(rmse_poly))
se_best = float(np.std(rmse_poly, ddof=1) / np.sqrt(5))
limit_1se = min(m_rid, m_pol) + se_best
winner = "Scaled Linear Ridge (1-SE Winner!)" if m_rid <= limit_1se else "Degree-4 Poly"

assert m_rid < m_dum - 1.5 and m_rid <= limit_1se
print(f"5-Fold CV RMSE: Dummy={m_dum:.3f} | Scaled Ridge={m_rid:.3f} | Poly4={m_pol:.3f} (Best+SE={limit_1se:.3f})")
print(f"Selected Model under 1-SE Parsimony Rule -> {winner} | PASS")

