import numpy as np

# Topic 6 Lab: Simultaneous Update vs Broken Sequential, Bias-Exempt L2 Decay & Norm Clipping
X = np.array([[1.0, 2.0], [2.0, 1.0], [3.0, 4.0]])
y = np.array([5.0, 4.0, 11.0])
w0 = np.array([0.0, 0.0])
b0 = 0.0
eta = 0.05
lam = 0.4

# 1. Exact Simultaneous Gradient (MSE/2 = 1/(2N) sum (X@w + b - y)^2)
N = len(X)
pred = X @ w0 + b0
err = pred - y
gw = (X.T @ err) / N
gb = float(np.mean(err))

# Apply L2 decay ONLY to w, NOT to b!
w_sync = (1.0 - eta * lam) * w0 - eta * gw
b_sync = b0 - eta * gb

# Hand verify: pred=[0,0,0], err=[-5,-4,-11], gb = -20/3
# gw = [(-5*1 + -4*2 + -11*3)/3, (-5*2 + -4*1 + -11*4)/3] = [-46/3, -58/3]
assert np.allclose(gw, [-46.0 / 3.0, -58.0 / 3.0], atol=1e-12)
assert np.isclose(b_sync, 0.0 - 0.05 * (-20.0 / 3.0), atol=1e-12)

# 2. Broken Sequential Update (Mutates w[0] BEFORE computing grad_w1!)
w_bad = w0.copy()
w_bad[0] = w_bad[0] - eta * gw[0]
err_stale = (X @ w_bad + b0) - y
gw1_stale = float((X[:, 1] @ err_stale) / N)
w_bad[1] = w_bad[1] - eta * gw1_stale
assert not np.isclose(w_bad[1], w_sync[1])  # Corrupted update path!

# 3. Gradient Norm Clipping Safety Test: massive spike g=[30.0, 40.0] (norm=50), clip C=5.0 -> norm=5.0!
g_spike = np.array([30.0, 40.0])
C = 5.0
norm_g = float(np.linalg.norm(g_spike))
g_clipped = g_spike * (C / norm_g) if norm_g > C else g_spike
assert np.isclose(np.linalg.norm(g_clipped), 5.0, atol=1e-12)
assert np.allclose(g_clipped / 5.0, g_spike / 50.0, atol=1e-12)  # Unit direction preserved!

print(f"Simultaneous w_new={np.round(w_sync, 4)}, b_new={b_sync:.4f} (L2 skipped on bias!) | Clip norm={np.linalg.norm(g_clipped):.1f} | PASS")
