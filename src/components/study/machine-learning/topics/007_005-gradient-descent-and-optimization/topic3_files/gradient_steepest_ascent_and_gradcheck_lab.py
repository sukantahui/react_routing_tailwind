import numpy as np

# Topic 3 Lab: Proving -grad Is Steepest Descent Over 10k Directions + O(eps^2) Central Gradcheck!
J_ell = lambda w: 2.0 * (w[0] - 1.0)**2 + 5.0 * (w[1] + 2.0)**2
grad_ell = lambda w: np.array([4.0 * (w[0] - 1.0), 10.0 * (w[1] + 2.0)])

w0 = np.array([3.0, 0.0])
g0 = grad_ell(w0)  # [8.0, 20.0]
u_steepest_down = -g0 / np.linalg.norm(g0)
u_tangent = np.array([-g0[1], g0[0]]) / np.linalg.norm(g0)  # Dot with g0 == 0!

step = 1e-4
drop_steep = J_ell(w0) - J_ell(w0 + step * u_steepest_down)
drop_tang  = abs(J_ell(w0) - J_ell(w0 + step * u_tangent))

# Compare against 10,000 random unit probe directions!
rng = np.random.default_rng(753)
dirs = rng.normal(size=(10000, 2))
dirs /= np.linalg.norm(dirs, axis=1, keepdims=True)
random_drops = [J_ell(w0) - J_ell(w0 + step * d) for d in dirs]

assert drop_steep > max(random_drops)       # Strict champion of all directions!
assert drop_tang < 1e-6                     # Contour tangent changes ~0!

# 2. Logistic Regression Central vs Forward Finite-Diff Gradient Audit (eps = 1e-5)
X = rng.normal(size=(25, 4)); y = rng.integers(0, 2, size=25).astype(float)
w_test = rng.normal(0, 0.5, size=4)
sig = lambda z: 1.0 / (1.0 + np.exp(-z))
bce_loss = lambda w: float(-np.mean(y * np.log(sig(X @ w) + 1e-15) + (1 - y) * np.log(1 - sig(X @ w) + 1e-15)) + 0.05 * np.dot(w, w))
grad_ana = (X.T @ (sig(X @ w_test) - y)) / len(X) + 0.10 * w_test

eps = 1e-5
g_fwd = np.zeros(4); g_cen = np.zeros(4)
for j in range(4):
    ej = np.zeros(4); ej[j] = eps
    g_fwd[j] = (bce_loss(w_test + ej) - bce_loss(w_test)) / eps
    g_cen[j] = (bce_loss(w_test + ej) - bce_loss(w_test - ej)) / (2.0 * eps)

err_fwd = float(np.linalg.norm(grad_ana - g_fwd) / np.linalg.norm(grad_ana))
err_cen = float(np.linalg.norm(grad_ana - g_cen) / np.linalg.norm(grad_ana))
assert err_cen < 1e-9 and err_cen < err_fwd * 1e-4

print(f"Steepest Drop={drop_steep:.6e} > Best of 10k={max(random_drops):.6e} | Tangent Drop={drop_tang:.2e}")
print(f"Gradcheck RelErr: Forward={err_fwd:.2e} vs Central={err_cen:.2e} (<1e-9 EXACT!) | PASS")
