import numpy as np

# Topic 2 Lab: Proving Integral L(theta|D) != 1, Float64 Underflow Collapse vs Log-Likelihood, & Peak Curvature!
# 1. Verify numerically: Likelihood L(theta | D=HHH) = theta^3 integrates to 0.25, NOT 1.0!
grid = np.linspace(0.0, 1.0, 10001)
integral_likelihood = float(np.trapezoid(grid ** 3, grid))
assert abs(integral_likelihood - 0.25) < 1e-4

# 2. Prove Raw Float64 Product Underflows to 0.0 at N=1500 while Log-Likelihood + LogSumExp succeeds cleanly!
rng = np.random.default_rng(202)
p_obs = rng.uniform(0.25, 0.55, size=1500)
raw_prod = float(np.prod(p_obs))
log_sum = float(np.sum(np.log(p_obs)))
assert raw_prod == 0.0          # CATASTROPHE: raw product collapsed cleanly to 0.0!
assert np.isfinite(log_sum) and log_sum < -1000.0

# 3. Curvature Scaling with Sample Size N (Gaussian MLE log-likelihood sharpness!)
true_mu, sigma = 1.5, 1.0
for n_samp, min_curv in [(10, 5.0), (500, 400.0)]:
    x = rng.normal(true_mu, sigma, size=n_samp)
    # 2nd derivative d2/dmu2 of Gaussian log-likelihood is exact -N / sigma^2
    curvature = n_samp / (sigma ** 2)
    mle_mu = float(np.mean(x))
    assert curvature >= min_curv
    print(f"  N={n_samp:3d} -> MLE Mean={mle_mu:.3f} | Fisher Curvature={curvature:.1f}")

print(f"Integral of theta^3 over [0,1] = {integral_likelihood:.4f} (!= 1.0)")
print(f"Raw Product N=1500 = {raw_prod} (Underflow!) vs Log-Likelihood Sum = {log_sum:.2f} | PASS")
