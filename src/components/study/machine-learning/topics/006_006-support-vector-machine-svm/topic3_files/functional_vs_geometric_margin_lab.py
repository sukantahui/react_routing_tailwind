import numpy as np

# Topic 3 Lab: Exact Functional vs. Geometric Margin & 3-Line Width Proof
w_raw = np.array([3.0, 4.0])
b_raw = -10.0

# Rescale so closest points sit strictly on +-1 gutters!
X_sv_pos = np.array([2.0, 1.5])  # 3*2 + 4*1.5 - 10 = +2.0
X_sv_neg = np.array([1.0, 1.25]) # 3*1 + 4*1.25 - 10 = -2.0
scale = 2.0

w_can = w_raw / scale
b_can = b_raw / scale

func_pos = float(+1 * (np.dot(w_can, X_sv_pos) + b_can))
func_neg = float(-1 * (np.dot(w_can, X_sv_neg) + b_can))
assert np.isclose(func_pos, 1.0) and np.isclose(func_neg, 1.0)

geom_half = float(func_pos / np.linalg.norm(w_can))
street_width = 2.0 / float(np.linalg.norm(w_can))

# Check projection proof: (w / ||w||)^T (X_sv_pos - X_sv_neg) == 2 / ||w||!
proj_gap = float(np.dot(w_can / np.linalg.norm(w_can), X_sv_pos - X_sv_neg))
assert np.isclose(proj_gap, street_width)

# Verify Functional scales by k=5 while Geometric stays invariant!
func_5x = float(+1 * (np.dot(5 * w_can, X_sv_pos) + 5 * b_can))
geom_5x = float(func_5x / np.linalg.norm(5 * w_can))
assert np.isclose(func_5x, 5.0 * func_pos) and np.isclose(geom_5x, geom_half)

print(f"Canonical w={w_can.tolist()}, ||w||={np.linalg.norm(w_can):.2f} | Half-Margin={geom_half:.2f} | Street Width={street_width:.2f}")
print(f"Projection Proof Match = {proj_gap:.4f} | Scale 5x Check: Func={func_5x:.1f}, Geom={geom_5x:.2f} | PASS")
