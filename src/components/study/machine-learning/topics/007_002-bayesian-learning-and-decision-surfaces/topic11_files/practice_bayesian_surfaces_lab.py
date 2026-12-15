import numpy as np

# Topic 11 Lab: Auto-Verifier for All 6 Practice Problems (P1..P6)!
# P1: Sequential Beta-Binomial Updating (Prior Beta(4, 16) + Batch1 9/30 + Batch2 15/50)
a_post = 4 + 9 + 15
b_post = 16 + (30 - 9) + (50 - 15)
p1_mean = a_post / (a_post + b_post)
assert a_post == 28 and b_post == 72 and abs(p1_mean - 0.28) < 1e-12

# P2: Conjugate Lidar Gaussian Fusion (mu0=40, sd0=6, noise_sd=3, N=9, x_bar=47)
tau_0 = 1.0 / (6.0 ** 2)
tau_data = 9.0 / (3.0 ** 2)
tau_post = tau_0 + tau_data
p2_mean = (tau_0 * 40.0 + tau_data * 47.0) / tau_post
p2_sd = 1.0 / np.sqrt(tau_post)
assert abs(p2_mean - 46.81081) < 1e-4 and abs(p2_sd - 0.98639) < 1e-4

# P3: Asymmetric 3-Action Risk (Miss=80, FP=4, Reject=3)
def best_action(p):
    risks = {"Ignore": 80.0 * p, "Quarantine": 4.0 * (1.0 - p), "Review": 3.0}
    return min(risks, key=risks.get), risks
assert best_action(0.03)[0] == "Ignore"
assert best_action(0.06)[0] == "Review"
assert best_action(0.85)[0] == "Quarantine"

# P4: Equal-Covariance LDA Hyperplane (Sigma=diag(4,1), mu0=[1,2], mu1=[5,0])
Sigma = np.diag([4.0, 1.0]); S_inv = np.linalg.inv(Sigma)
mu0, mu1 = np.array([1.0, 2.0]), np.array([5.0, 0.0])
w_lda = S_inv @ (mu1 - mu0)
b_lda = -0.5 * ((mu1 + mu0) @ w_lda)
midpoint = 0.5 * (mu1 + mu0)
assert np.allclose(w_lda, [1.0, -2.0]) and abs(b_lda - (-1.0)) < 1e-12
assert abs(w_lda @ midpoint + b_lda) < 1e-12  # Equal-prior midpoint check passes!

# P5: Quadratic Surface 4*x1^2 + 9*x2^2 - 36 = 0 -> Semi-axes (3, 2) & Query (3, 2)
g_p5 = lambda x1, x2: 4.0 * x1**2 + 9.0 * x2**2 - 36.0
a_semi, b_semi = np.sqrt(36.0 / 4.0), np.sqrt(36.0 / 9.0)
assert a_semi == 3.0 and b_semi == 2.0 and g_p5(3.0, 2.0) == 36.0

# P6: Multi-Class Softmax Temperature Check g = [4.2, 4.0, 1.0]
g_p6 = np.array([4.2, 4.0, 1.0])
sm = lambda z, T: np.exp((z - np.max(z)) / T) / np.sum(np.exp((z - np.max(z)) / T))
p_t1, p_t2 = sm(g_p6, 1.0), sm(g_p6, 2.0)
assert np.argmax(p_t1) == np.argmax(p_t2) == 0 and abs((p_t1[0] - p_t1[1]) - 0.0968) < 1e-3

print(f"P1 Beta Mean={p1_mean:.2%} | P2 Lidar={p2_mean:.2f}m (SD={p2_sd:.3f}m)")
print(f"P3 Actions=[{best_action(0.03)[0]}, {best_action(0.06)[0]}, {best_action(0.85)[0]}] | P4 Hyper={w_lda} b={b_lda}")
print(f"P5 Ellipse Axes=({a_semi:.0f},{b_semi:.0f}) g(3,2)={g_p5(3,2):+.0f} | P6 T1 Margin={p_t1[0]-p_t1[1]:.4f} | PASS")
