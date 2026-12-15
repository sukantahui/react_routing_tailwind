import numpy as np

# Topic 2 Lab: Proving w Orthogonality, 2/||w|| Street Width & Minimum L2 Flip Perturbation!
w = np.array([6.0, -8.0]); b = 10.0
norm_w = float(np.linalg.norm(w))  # Exact 10.0!
assert abs(norm_w - 10.0) < 1e-12

# 1. Orthogonality Proof along H: pick two distinct points x1, x2 satisfying w^T x + b = 0
x1 = np.array([1.0, 2.0])          # 6(1) - 8(2) + 10 = 0
x2 = np.array([5.0, 5.0])          # 6(5) - 8(5) + 10 = 0
assert abs(w @ x1 + b) < 1e-12 and abs(w @ x2 + b) < 1e-12
assert abs(w @ (x2 - x1)) < 1e-12  # Strictly 90-degree Orthogonal!

# 2. Street Width Check between parallel gutters w^T x + b = +1 and -1
x_plus1  = x1 + (1.0 / (norm_w ** 2)) * w
x_minus1 = x1 - (1.0 / (norm_w ** 2)) * w
assert abs((w @ x_plus1 + b) - 1.0) < 1e-12 and abs((w @ x_minus1 + b) - (-1.0)) < 1e-12
street_width = float(np.linalg.norm(x_plus1 - x_minus1))
assert abs(street_width - (2.0 / norm_w)) < 1e-12  # Exact 0.20!

# 3. Minimum L2 Adversarial Flip Audit at Query q=(4, 3) -> f(4,3) = 24 - 24 + 10 = +10 (Dist = 1.0)
q = np.array([4.0, 3.0])
min_dist = float((w @ q + b) / norm_w)  # Exact 1.000!
rng = np.random.default_rng(742)
# 10,000 random unit directions scaled cleanly to 0.99 * min_dist NEVER cross H!
dirs = rng.normal(size=(10000, 2))
dirs /= np.linalg.norm(dirs, axis=1, keepdims=True)
perturbed = q + (0.99 * min_dist) * dirs
assert np.all((perturbed @ w + b) > 0.0)  # Zero flips beneath min_dist!

# Exact orthogonal counterfactual delta crosses immediately at min_dist + 1e-4!
delta_opt = -(min_dist + 1e-4) * (w / norm_w)
assert float((q + delta_opt) @ w + b) < 0.0

print(f"w.(x2-x1) = {w @ (x2-x1):.1e} (ORTHOGONAL!) | Full Street Width = {street_width:.2f} == 2/||w||")
print(f"Adversarial Audit @ q=(4,3): 10,000 Perturbations < {min_dist:.2f} = 0 Flips | Exact Optimal Step Flips! | PASS")
