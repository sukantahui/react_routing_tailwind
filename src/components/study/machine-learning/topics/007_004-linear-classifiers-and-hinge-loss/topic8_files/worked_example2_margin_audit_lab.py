import numpy as np

# Topic 8 Lab: Geometric Audit of Models A, B (=4A), and C Across S1..S4 + Adversarial Radius Test!
X = np.array([[3.0, 1.0], [2.0, 3.0], [0.0, 0.0], [-1.0, 2.0]])
y = np.array([+1.0, +1.0, -1.0, -1.0])

models = {
    "A": (np.array([0.6, 0.8]), -1.6),
    "B": (np.array([2.4, 3.2]), -6.4),   # Exact 4x scale of Model A!
    "C": (np.array([1.0, 0.0]), -0.5),   # Vertical competitor x1 = 0.5
}

margins_geom = {}
for name, (w, b) in models.items():
    f = X @ w + b
    m_func = y * f
    m_geom = m_func / np.linalg.norm(w)
    hinges = np.maximum(0.0, 1.0 - m_func)
    margins_geom[name] = m_geom
    assert np.all(m_func > 0)  # All 3 achieve 100% zero-error classification!
    print(f"Model {name}: ||w||={np.linalg.norm(w):.1f} | Func={np.round(m_func,2)} | Geom={np.round(m_geom,2)} | MinGeom={np.min(m_geom):.2f}")

# 1. Verify Exact Functional Scaling vs Exact Geometric Equality Between A and B
assert np.allclose(margins_geom["A"], margins_geom["B"], atol=1e-12)
assert np.min(margins_geom["A"]) > np.min(margins_geom["C"])  # 0.60 > 0.50!

# 2. Sensor Perturbation Noise Test (radius = 0.55 units along +x1 on S3=[0,0]):
# Model A stays 100% accurate everywhere inside < 0.60; Model C immediately flips S3 wrong!
S3_jit = np.array([0.55, 0.0])
pred_A_jit = np.sign(float(models["A"][0] @ S3_jit + models["A"][1]))
pred_C_jit = np.sign(float(models["C"][0] @ S3_jit + models["C"][1]))
assert pred_A_jit == -1.0 and pred_C_jit == +1.0  # C broke cleanly while A held!

print(f"Perturb S3=(0,0) -> (0.55, 0): Model A={pred_A_jit:+.0f} (SAFE!) vs Model C={pred_C_jit:+.0f} (FLIPPED!) | PASS")
