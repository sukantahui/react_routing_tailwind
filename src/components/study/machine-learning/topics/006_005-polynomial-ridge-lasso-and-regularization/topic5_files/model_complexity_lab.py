import numpy as np

# Topic 5 Lab: Monte Carlo Bias^2 + Variance Simulation & Effective DoF df(lambda) Verification!
rng = np.random.default_rng(505)
f_true = lambda x: 0.5 * (x ** 2) - x + 1.0
x_eval = np.array([-1.5, -0.5, 0.5, 1.5])
y_oracle = f_true(x_eval)

def mc_bias_variance(deg, trials=60, n_pts=14):
    preds = []
    for _ in range(trials):
        x_s = np.linspace(-2.0, 2.0, n_pts)
        y_s = f_true(x_s) + rng.normal(0, 0.35, size=n_pts)
        Phi_s = np.column_stack([x_s ** k for k in range(deg + 1)])
        w, _, _, _ = np.linalg.lstsq(Phi_s, y_s, rcond=None)
        Phi_e = np.column_stack([x_eval ** k for k in range(deg + 1)])
        preds.append(Phi_e @ w)
    P = np.array(preds)  # (trials, 4)
    mean_pred = P.mean(axis=0)
    bias2 = float(np.mean((mean_pred - y_oracle) ** 2))
    var = float(np.mean(np.var(P, axis=0)))
    return bias2, var

b1, v1 = mc_bias_variance(1)
b2, v2 = mc_bias_variance(2)
b9, v9 = mc_bias_variance(9)
assert b1 > b2 * 5 and v9 > v2 * 2.5

# Verify Effective DoF trace formula matches singular value sum identically!
X_d = rng.normal(size=(40, 8))
X_d -= X_d.mean(0)
s = np.linalg.svd(X_d, compute_uv=False)
lam = 5.0
df_trace = float(np.trace(X_d @ np.linalg.inv(X_d.T @ X_d + lam * np.eye(8)) @ X_d.T))
df_svd = float(np.sum((s ** 2) / (s ** 2 + lam)))
assert np.isclose(df_trace, df_svd) and 0.0 < df_trace < 8.0

print(f"Monte Carlo Bias^2 & Variance -> d=1: B2={b1:.3f}, V={v1:.3f} | d=2: B2={b2:.4f}, V={v2:.3f} | d=9: B2={b9:.4f}, V={v9:.3f}")
print(f"Effective DoF @ lambda=5 (P=8): trace={df_trace:.3f} == SVD sum={df_svd:.3f} | PASS")
