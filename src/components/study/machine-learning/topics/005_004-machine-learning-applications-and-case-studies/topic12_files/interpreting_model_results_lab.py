import numpy as np

# Topic 12 Lab: Held-Out Permutation Importance, Spurious Noise Detection & Local Attribution Audit
rng = np.random.default_rng(77)
n = 300
x_sig1 = rng.normal(0, 1, n)           # True dominant feature
x_sig2 = rng.normal(0, 1, n)           # Moderate feature
x_noise_id = rng.uniform(0, 1000, n)   # Pure random ID noise trap!
y = 3.2 * x_sig1 + 1.4 * x_sig2 + rng.normal(0, 0.5, n)

X = np.column_stack([np.ones(n), x_sig1, x_sig2, x_noise_id])
X_tr, X_te = X[:200], X[200:]
y_tr, y_te = y[:200], y[200:]

beta, *_ = np.linalg.lstsq(X_tr, y_tr, rcond=None)
base_mse = float(np.mean((y_te - X_te @ beta) ** 2))

# Validation Permutation Importance (measure MSE jump when shuffling each feature column!)
perm_drops = {}
names = ["sig1", "sig2", "noise_id"]
for j, name in enumerate(names, start=1):
    Xp = X_te.copy()
    Xp[:, j] = rng.permutation(Xp[:, j])
    mse_p = float(np.mean((y_te - Xp @ beta) ** 2))
    perm_drops[name] = mse_p - base_mse

# Local additive contribution check for Test sample #0
contribs = X_te[0, 1:] * beta[1:]
recon = float(beta[0] + np.sum(contribs))
assert abs(recon - float(X_te[0] @ beta)) < 1e-9
assert perm_drops["sig1"] > perm_drops["sig2"] > abs(perm_drops["noise_id"]) + 0.5

print(f"Validation Baseline MSE = {base_mse:.4f}")
for k, v in perm_drops.items():
    print(f"  Perm Importance MSE Jump ({k:8s}): {v:+.4f}")
print(f"Row 0 Local Contributions [sig1, sig2, id] = {np.round(contribs, 3)} | Sum+Bias == Pred ({recon:.3f}) | PASS")

