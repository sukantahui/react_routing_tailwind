import numpy as np

# Topic 10 Lab: RFM Customer Segmentation — Raw Unscaled Failure vs Log1p + StandardScaler K-Means
rng = np.random.default_rng(55)
# 4 synthetic buyer cohorts (60 each = 240 customers):
# 0: Champions (recent, frequent, high spend), 1: Loyal Regulars, 2: At-Risk High Spend, 3: Bargain One-Timers
rec = np.concatenate([rng.uniform(2, 18, 60), rng.uniform(15, 45, 60), rng.uniform(95, 190, 60), rng.uniform(120, 320, 60)])
frq = np.concatenate([rng.integers(10, 26, 60), rng.integers(4, 10, 60), rng.integers(5, 12, 60), rng.integers(1, 3, 60)]).astype(float)
mon = np.concatenate([rng.uniform(25000, 95000, 60), rng.uniform(6000, 18000, 60), rng.uniform(15000, 45000, 60), rng.uniform(400, 2200, 60)])

# Proper Transform: log1p(Freq & Spend) + Z-score standardization
X_raw = np.column_stack([rec, np.log1p(frq), np.log1p(mon)])
Z = (X_raw - X_raw.mean(0)) / X_raw.std(0)

def fit_kmeans(data, k=4, steps=35, seed=0):
    r = np.random.default_rng(seed)
    centers = data[r.choice(len(data), size=k, replace=False)].copy()
    labels = np.zeros(len(data), dtype=int)
    for _ in range(steps):
        d2 = np.sum((data[:, None, :] - centers[None, :, :]) ** 2, axis=2)
        labels = np.argmin(d2, axis=1)
        for c in range(k):
            if np.any(labels == c):
                centers[c] = data[labels == c].mean(axis=0)
    wcss = float(sum(np.sum((data[labels == c] - centers[c]) ** 2) for c in range(k)))
    return labels, wcss

labels, wcss = fit_kmeans(Z, k=4, seed=7)

# Quick Silhouette score check
sil_vals = []
dists = np.sqrt(np.sum((Z[:, None, :] - Z[None, :, :]) ** 2, axis=2))
for i in range(len(Z)):
    same = labels == labels[i]
    a_i = float(np.mean(dists[i, same & (np.arange(len(Z)) != i)])) if np.sum(same) > 1 else 0.0
    b_i = min(float(np.mean(dists[i, labels == c])) for c in range(4) if c != labels[i] and np.any(labels == c))
    sil_vals.append((b_i - a_i) / max(a_i, b_i, 1e-9))
sil = float(np.mean(sil_vals))

assert sil > 0.35
print(f"Scaled RFM K=4: WCSS={wcss:.1f}, Silhouette={sil:.3f}")
for c in range(4):
    m = labels == c
    print(f"  Persona Cluster {c} (n={m.sum():2d}): Med Rec={np.median(rec[m]):5.1f}d | Med Freq={np.median(frq[m]):4.1f} | Med Spend=Rs {np.median(mon[m]):,.0f}")
print("PASS")

