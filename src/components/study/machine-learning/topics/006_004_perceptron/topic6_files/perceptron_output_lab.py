import numpy as np

# Topic 6 Lab: Binary vs Bipolar Outputs, Multiclass OvR Argmax & Scale-Normalized Confidence!
# 3-Class One-vs-Rest linear Perceptrons (Classes 0, 1, 2 in 2D)
W_ovr = np.array([
    [-2.0,  0.5],   # Class 0 detector (prefers negative x1)
    [ 2.0,  0.5],   # Class 1 detector (prefers positive x1)
    [ 0.1,  3.0],   # Class 2 detector (prefers large positive x2)
])
b_ovr = np.array([-0.5, -0.5, -4.0])

# Query points where multiple binary step thresholds fire 1 simultaneously!
X_q = np.array([
    [1.5, 2.0],   # Check raw scores z across all 3 classifiers!
    [-2.0, 0.2],
    [0.0, 3.0]
])

Z = X_q @ W_ovr.T + b_ovr
binary_steps = (Z >= 0.0).astype(int)
bipolar_out = np.where(Z >= 0.0, 1, -1)
ovr_winners = np.argmax(Z, axis=1)

# Point 0 ([1.5, 2.0]): Class 1 z = 2*1.5 + 0.5*2 - 0.5 = +3.5 (fires 1) AND Class 2 z = 0.15 + 6 - 4 = +2.15 (fires 1)!
assert np.array_equal(binary_steps[0], [0, 1, 1])  # Dual collision in binary output!
assert ovr_winners[0] == 1  # Raw logit argmax cleanly breaks tie -> Class 1!

# Signed Euclidean margin confidence for each detector: z / ||w_k||
norms = np.linalg.norm(W_ovr, axis=1)
dist_margin = Z / norms
assert np.isclose(dist_margin[0, 1], 3.5 / np.sqrt(4.25))

print(f"Sample 0 Multi-Hot Step Outputs = {binary_steps[0].tolist()} (Collision!) -> OvR Argmax Class = {ovr_winners[0]}")
print(f"Sample 0 Raw Scores z = {np.round(Z[0], 2).tolist()} | Euclidean Margins (z/||w||) = {np.round(dist_margin[0], 2).tolist()} | PASS")
