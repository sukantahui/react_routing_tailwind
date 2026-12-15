import numpy as np

# Topic 10 Lab: Momentum Ravine Acceleration (kappa=50) + Warmup-Cosine LR Schedule Verification!
# Ravine objective J(w0, w1) = 0.5 * (0.5 * w0^2 + 25.0 * w1^2) -> Hess = diag([0.5, 25.0]), kappa = 50!
def eval_J_grad(w):
    J = 0.5 * (0.5 * w[0]**2 + 25.0 * w[1]**2)
    g = np.array([0.5 * w[0], 25.0 * w[1]])
    return float(J), g

# Vanilla GD capped strictly by steep curvature L_max=25 -> max safe eta ~ 0.04
w_gd = np.array([10.0, 2.0])
steps_gd = None
for t in range(1, 500):
    J, g = eval_J_grad(w_gd)
    if J < 1e-3 and steps_gd is None:
        steps_gd = t
        break
    w_gd = w_gd - 0.038 * g

# Heavy-Ball Momentum (beta=0.88, same eta=0.038!) crushes canyon crawl smoothly!
w_mom = np.array([10.0, 2.0])
v = np.zeros(2)
steps_mom = None
for t in range(1, 500):
    J, g = eval_J_grad(w_mom)
    if J < 1e-3 and steps_mom is None:
        steps_mom = t
        break
    v = 0.88 * v + g
    w_mom = w_mom - 0.038 * v

assert steps_mom is not None and (steps_gd is None or steps_mom * 3 < steps_gd)

# 2. Verify Linear Warmup + Cosine Decay Schedule endpoints (T=100, W=10, eta_max=0.1, eta_min=0.001)
def get_lr(t, T=100, W=10, eta_max=0.1, eta_min=0.001):
    if t < W:
        return eta_max * (t / W)
    progress = (t - W) / (T - W)
    return eta_min + 0.5 * (eta_max - eta_min) * (1.0 + float(np.cos(np.pi * progress)))

assert np.isclose(get_lr(5), 0.05, atol=1e-12)      # Halfway warmup
assert np.isclose(get_lr(10), 0.1, atol=1e-12)      # Peak at end of warmup
assert np.isclose(get_lr(55), 0.0505, atol=1e-12)   # Exact Cosine midpoint!
assert np.isclose(get_lr(100), 0.001, atol=1e-12)   # Final decay floor

print(f"Ravine kappa=50 to J<1e-3: Vanilla GD={steps_gd or '500+'} steps vs Momentum(beta=0.88)={steps_mom} steps! | Warmup+Cosine Exact PASS")
