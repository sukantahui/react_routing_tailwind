import numpy as np

# Topic 1 Lab: Proving Aleatoric vs. Epistemic Uncertainty Decomposition & Bayesian Brier Calibration (Pure NumPy!)
rng = np.random.default_rng(101)

# Linear/Quadratic Bayesian Regression on a split interval [-2.5, -0.5] U [1.5, 3.0] -> MISSING middle gap [-0.5, 1.5]!
x_obs = np.concatenate([rng.uniform(-2.5, -0.5, 25), rng.uniform(1.5, 3.0, 25)])
true_fn = lambda t: 0.8 * t - 0.15 * (t ** 2)
sigma_noise = 0.25
beta = 1.0 / (sigma_noise ** 2)
y_obs = true_fn(x_obs) + rng.normal(0, sigma_noise, size=len(x_obs))

# Basis matrix using 6 RBF prototypes placed cleanly over observed spots:
centers = np.array([-2.2, -1.4, -0.7, 1.7, 2.3, 2.8])
phi_fn = lambda xv: np.column_stack([np.ones(len(xv)), np.exp(-1.5 * (xv[:, None] - centers[None, :]) ** 2)])

Phi_tr = phi_fn(x_obs)
alpha_prior = np.ones(Phi_tr.shape[1]) * 0.5
Sigma_post = np.linalg.inv(np.diag(alpha_prior) + beta * (Phi_tr.T @ Phi_tr))
mu_post = beta * (Sigma_post @ Phi_tr.T @ y_obs)

def predict_bayes(x_q):
    Pq = phi_fn(x_q)
    mean_q = Pq @ mu_post
    epistemic_var = np.sum((Pq @ Sigma_post) * Pq, axis=1)
    aleatoric_var = np.full(len(x_q), sigma_noise ** 2)
    return mean_q, np.sqrt(aleatoric_var + epistemic_var), np.sqrt(epistemic_var)

# Query (A) dense covered x = -1.5, (B) unexplored middle gap x = +0.5, (C) far OOD x = +8.0!
pts = np.array([-1.5, 0.5, 8.0])
means, tot_std, epi_std = predict_bayes(pts)

assert epi_std[0] < 0.12                     # Tight certainty right near observed samples!
assert epi_std[1] > epi_std[0] * 3.0         # Uncertainty swells across data gap [-0.5, 1.5]!
assert epi_std[2] > epi_std[1]               # Even higher uncertainty far OOD!
assert np.all(tot_std >= sigma_noise)        # Total std never dips below irreducible Aleatoric floor!

print("UNCERTAINTY CHECK (Aleatoric Floor = {:.3f}):".format(sigma_noise))
for tag, xv, m, ts, es in zip(["Covered(-1.5)", "EmptyGap(+0.5)", "FarOOD(+8.0)"], pts, means, tot_std, epi_std):
    print(f"  {tag:14s} | Pred Mean={m:+6.3f} | Epistemic Std={es:.4f} | Total Std={ts:.4f}")
print("Confirmed: Epistemic Uncertainty grows cleanly inside sparse gaps & OOD | PASS")
