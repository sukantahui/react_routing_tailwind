import numpy as np

# Topic 4 Lab: Automated Train-Only EDA — Skewness Trigger, Twins & Target-Leakage Detector
rng = np.random.default_rng(44)
n_tr = 300
sqft = rng.uniform(500, 3500, n_tr)
# Right-skewed house prices + exact unit twin (sqm) + sneaky target leak ('stamp_duty') + noise!
price = np.exp(2.6 + 0.0011 * sqft + rng.normal(0, 0.20, n_tr))
area_sqm = sqft * 0.092903                 # Collinear exact unit twin!
stamp_duty = 0.06 * price + rng.normal(0, 0.05, n_tr)  # Sneaky target leak!
noise = rng.normal(0, 1, n_tr)

def skewness(x):
    z = (x - x.mean()) / max(1e-9, x.std())
    return float(np.mean(z ** 3))

p_skew = skewness(price)
r_sqft = float(np.corrcoef(sqft, price)[0, 1])
r_twin = float(np.corrcoef(sqft, area_sqm)[0, 1])
r_leak = float(np.corrcoef(stamp_duty, price)[0, 1])
r_noise = float(np.corrcoef(noise, price)[0, 1])

assert p_skew > 1.0          # Skew triggers log1p!
assert r_twin > 0.999        # Collinear duplicate twin caught!
assert r_leak > 0.95         # Suspect target leak triggered!

print(f"Train-Only Target Skewness = {p_skew:.2f} (>1.0 -> Recommend log1p(Price)!)")
print(f"Feature Audit vs Target: sqft r={r_sqft:.3f}, noise r={r_noise:+.3f}")
print(f"ALERTS -> Collinear Twin (sqft vs sqm) r={r_twin:.4f} | TARGET LEAK SUSPECT (stamp_duty) r={r_leak:.4f} | PASS")

