import numpy as np

# Topic 12 Lab (Worked Example 1): Exact 4-Sample Forward Classification Table & Distance Audit!
w = np.array([0.6, -0.8, 0.5])
b = -0.3
X = np.array([
    [2.0, 0.5, 1.0],   # S1
    [1.0, 2.0, 1.0],   # S2
    [1.0, 1.0, 1.0],   # S3 (Exact boundary hit z=0!)
    [0.0, 0.0, 0.0],   # S4 (Origin -> z == b!)
])

Z = np.round(X @ w + b, 10)
preds_01 = (Z >= 0.0).astype(int)
preds_bip = np.where(Z >= 0.0, 1, -1)
w_norm = float(np.linalg.norm(w))
dists = Z / w_norm

assert np.allclose(Z, [1.0, -0.8, 0.0, -0.3])
assert np.array_equal(preds_01, [1, 0, 1, 0])
assert np.array_equal(preds_bip, [1, -1, 1, -1])
assert np.isclose(w_norm, np.sqrt(1.25))

# Cross-verify homogeneous augmentation [b, w] . [1, x]
X_aug = np.column_stack([np.ones(len(X)), X])
w_aug = np.concatenate([[b], w])
assert np.allclose(X_aug @ w_aug, Z)

print("WORKED EXAMPLE 1 FORWARD TRACE TABLE (w=[0.6, -0.8, 0.5], b=-0.3, ||w||=1.118):")
for idx, (row, z_v, p01, pb, ds) in enumerate(zip(X, Z, preds_01, preds_bip, dists), 1):
    print(f"  S{idx} x={row.tolist()} -> z={z_v:+.2f} | step={p01} | bip={pb:+d} | dist={ds:+.3f}")
print("Homogeneous Augmented Match Verified (100% Identical) | PASS")
