import numpy as np

# Topic 5 Lab: Verifying Monotonic Discriminant Invariance & Orthogonal Gradient Normal on g(x) = 0!
gx_raw_1 = lambda x1, x2: 0.45 * np.exp(-0.5 * ((x1 - 1.5)**2 + (x2 - 1.0)**2))
gx_raw_0 = lambda x1, x2: 0.55 * np.exp(-0.5 * ((x1 + 1.0)**2 + (x2 + 1.0)**2))

# Evaluate across a dense 201x201 grid over [-3, 3]^2
u = np.linspace(-3.0, 3.0, 201)
X1, X2 = np.meshgrid(u, u)

p1_raw, p0_raw = gx_raw_1(X1, X2), gx_raw_0(X1, X2)
g1_log = np.log(p1_raw + 1e-18)
g0_log = np.log(p0_raw + 1e-18)

# Decision labels from (A) Full Normalized Bayes Posterior > 0.5 vs (B) Raw Numerator vs (C) Log-Discriminants!
labels_full_post = (p1_raw / (p1_raw + p0_raw)) > 0.5
labels_unnorm = p1_raw > p0_raw
labels_log = g1_log > g0_log

assert np.array_equal(labels_full_post, labels_unnorm)
assert np.array_equal(labels_full_post, labels_log)  # 100% Identical Decision Regions!

# Check Gradient Normal orthogonality along Log-Odds surface g(x1, x2) = g1_log - g0_log
# Algebraically: -(0.5)[(x1-1.5)^2 + (x2-1)^2] + ln(0.45) + 0.5[(x1+1)^2 + (x2+1)^2] - ln(0.55)
# Expands cleanly to: 2.5*x1 + 2.0*x2 + c = 0, so grad_x g MUST equal (2.5, 2.0) everywhere!
eps = 1e-5
x_test = np.array([0.2, 0.1])
g_fn = lambda v: np.log(gx_raw_1(v[0], v[1])) - np.log(gx_raw_0(v[0], v[1]))
grad_fd = np.array([
    (g_fn([x_test[0] + eps, x_test[1]]) - g_fn([x_test[0] - eps, x_test[1]])) / (2 * eps),
    (g_fn([x_test[0], x_test[1] + eps]) - g_fn([x_test[0], x_test[1] - eps])) / (2 * eps)
])
assert np.allclose(grad_fd, [2.5, 2.0], atol=1e-6)

print(f"Grid Match (Full Bayes vs Unnormalized vs Log-Discriminant) = 100.00% EXACT")
print(f"Gradient Normal Verification at x_test = {np.round(grad_fd, 6)} (Expected [2.5, 2.0]) | PASS")
