import numpy as np

# Topic 14 Lab: RBF Kernel Matrix Spectrum (Tiny gamma -> Constant, Moderate -> Smooth, Huge -> Identity Collapse!)
rng = np.random.default_rng(1414)
X_pos = rng.normal([1.5, 1.5], 0.5, size=(10, 2))
X_neg = rng.normal([-1.5, -1.5], 0.5, size=(10, 2))
X = np.vstack([X_pos, X_neg])

def rbf_gram(X, gamma):
    sq = np.sum((X[:, None, :] - X[None, :, :]) ** 2, axis=-1)
    return np.exp(-gamma * sq)

# 1. Check Strict Unit Diagonal & (0, 1] Bound across all gamma:
K_low = rbf_gram(X, gamma=0.001)
K_opt = rbf_gram(X, gamma=0.25)
K_huge = rbf_gram(X, gamma=50.0)

for K in (K_low, K_opt, K_huge):
    assert np.allclose(np.diag(K), 1.0)
    assert np.all(K >= 0.0) and np.all(K <= 1.0)  # float64 underflows < e^-745 smoothly to 0.0!
    assert np.min(np.linalg.eigvalsh(K)) >= -1e-12  # Always Mercer PSD!

off_diag = lambda M: float(np.mean(M - np.diag(np.diag(M))) * (len(M) / (len(M) - 1)))
# 2. Prove Same-Cluster similarity >> Cross-Cluster similarity cleanly at optimal gamma=0.25!
same_cls_sim = float(np.mean(K_opt[:10, :10]))
cross_cls_sim = float(np.mean(K_opt[:10, 10:]))

assert off_diag(K_low) > 0.96    # Tiny gamma treats all points almost identically (~all 1s matrix!)
assert off_diag(K_huge) < 0.06   # Huge gamma approaches Identity Matrix I!
assert same_cls_sim > cross_cls_sim * 5.0

print(f"Tiny gamma=0.001 off-diag mean = {off_diag(K_low):.3f} (~All-1 Underfit)")
print(f"Optimal gamma=0.25 Same-Cluster={same_cls_sim:.3f} vs Cross-Cluster={cross_cls_sim:.3f} (Clean Separation!)")
print(f"Huge gamma=50.0 off-diag mean = {off_diag(K_huge):.4f} (~Identity Island Overfit!) | PASS")
