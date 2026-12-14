import numpy as np

def standardize(X):
    mu, sd = X.mean(axis=0), X.std(axis=0)
    return (X - mu) / sd, mu, sd

def fit_kmeans(X, k, n_init=20, seed=42):
    rng = np.random.default_rng(seed)
    best_inertia, best_labels, best_centers = np.inf, None, None
    for _ in range(n_init):
        # k-means++ seeding
        idx0 = int(rng.integers(0, len(X)))
        centers = [X[idx0].copy()]
        for _ in range(1, k):
            d2 = np.min([np.sum((X - c)**2, axis=1) for c in centers], axis=0)
            probs = d2 / d2.sum()
            centers.append(X[int(rng.choice(len(X), p=probs))].copy())
        centers = np.array(centers)
        labels = None
        for _ in range(100):
            dists = np.sum((X[:, None, :] - centers[None, :, :])**2, axis=2)
            new_labels = np.argmin(dists, axis=1)
            if labels is not None and np.array_equal(new_labels, labels):
                break
            labels = new_labels
            for c in range(k):
                if np.any(labels == c):
                    centers[c] = X[labels == c].mean(axis=0)
        inertia = float(np.sum((X - centers[labels])**2))
        if inertia < best_inertia:
            best_inertia, best_labels, best_centers = inertia, labels, centers
    return best_labels, best_centers, best_inertia

def silhouette_score_np(X, labels):
    D = np.sqrt(np.sum((X[:, None, :] - X[None, :, :])**2, axis=2))
    scores = []
    uniq = np.unique(labels)
    for i in range(len(X)):
        same = labels == labels[i]
        a = D[i, same].sum() / (same.sum() - 1) if same.sum() > 1 else 0.0
        b = min(D[i, labels == c].mean() for c in uniq if c != labels[i])
        scores.append((b - a) / max(a, b) if max(a, b) > 0 else 0.0)
    return float(np.mean(scores))

# Simulated Barrackpore Retail Customers: [MonthlySpend_INR, MonthlyVisits]
X = np.array([
    [1500, 1], [1800, 2], [2100, 3], [1600, 2], [2000, 2],
    [13800, 10], [14500, 11], [15200, 12], [14100, 11], [14900, 11],
    [21500, 1], [22500, 2], [21000, 1], [23000, 2], [22000, 1.5],
], dtype=float)

X_scaled, mu, sd = standardize(X)

print("=== Sweep K=2..5 ===")
for k in range(2, 6):
    lbs, _, wcss = fit_kmeans(X_scaled, k)
    sil = silhouette_score_np(X_scaled, lbs)
    print(f"K={k} -> WCSS={wcss:.3f}, Silhouette={sil:.3f}")

labels, centers_s, _ = fit_kmeans(X_scaled, 3)
centers_raw = centers_s * sd + mu

print("\n=== Recovered Customer Centroids (Original Scale) ===")
order = np.argsort(centers_raw[:, 0])
names = ["Budget Occasional", "VIP Frequent", "Big-Ticket Rare"]
for rank, cid in enumerate(order):
    spend, visits = centers_raw[cid]
    count = int(np.sum(labels == cid))
    print(f"Cluster {cid} ({names[rank]}): Spend=Rs {spend:,.0f}, Visits={visits:.1f}/mo (n={count})")

