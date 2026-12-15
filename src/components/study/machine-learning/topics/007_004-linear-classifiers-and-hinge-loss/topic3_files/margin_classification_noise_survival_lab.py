import numpy as np

# Topic 3 Lab: Geometric Margin Noise Immunity (Thin Split vs Wide Max-Margin) & 5x Scale Audit!
rng = np.random.default_rng(743)
X_neg = rng.uniform([-3.0, -3.0], [-0.9, -0.9], size=(20, 2))
X_pos = rng.uniform([+0.9, +0.9], [+3.0, +3.0], size=(20, 2))
# Borderline samples tight against x_1=0 (so thin cut x_1=0 sits at risk 0.06!)
X_neg = np.vstack([X_neg, np.tile([-0.06, -1.4], (10, 1))])
X_pos = np.vstack([X_pos, np.tile([+0.06, +1.4], (10, 1))])
X_tr = np.vstack([X_neg, X_pos])
y_tr = np.hstack([-np.ones(len(X_neg)), np.ones(len(X_pos))])

# Thin Vertical Zero-Error Cut (0.06 margin!) vs Centered Diagonal Max-Margin Cut (0.89 margin!)
w_thin = np.array([1.0, 0.0]); b_thin = 0.0
w_wide = np.array([1.0, 1.0]); b_wide = 0.0

m_tr_thin = y_tr * (X_tr @ w_thin + b_thin) / np.linalg.norm(w_thin)
m_tr_wide = y_tr * (X_tr @ w_wide + b_wide) / np.linalg.norm(w_wide)
assert np.min(m_tr_thin) > 0.0 and np.min(m_tr_wide) > np.min(m_tr_thin) * 2.0

# Corrupt with realistic sensor noise (SD=0.35) on unseen evaluation
X_noisy = np.vstack([X_tr + rng.normal(0, 0.35, X_tr.shape) for _ in range(15)])
y_noisy = np.tile(y_tr, 15)
acc_thin = float(np.mean(np.where((X_noisy @ w_thin + b_thin) >= 0, 1.0, -1.0) == y_noisy))
acc_wide = float(np.mean(np.where((X_noisy @ w_wide + b_wide) >= 0, 1.0, -1.0) == y_noisy))
assert acc_wide > acc_thin + 0.08

# Functional vs Geometric 5x scaling check
func_1 = float(y_tr[0] * (X_tr[0] @ w_wide + b_wide))
func_5 = float(y_tr[0] * (X_tr[0] @ (5*w_wide) + 5*b_wide))
geom_1 = func_1 / np.linalg.norm(w_wide)
geom_5 = func_5 / np.linalg.norm(5*w_wide)
assert abs(func_5 - 5.0*func_1) < 1e-12 and abs(geom_5 - geom_1) < 1e-12

print(f"Train Min Geom Margin: Thin={np.min(m_tr_thin):.3f} vs Wide={np.min(m_tr_wide):.3f}")
print(f"Noisy Test Survival: Thin={acc_thin:.2%} vs Wide Max-Margin={acc_wide:.2%} | PASS")
