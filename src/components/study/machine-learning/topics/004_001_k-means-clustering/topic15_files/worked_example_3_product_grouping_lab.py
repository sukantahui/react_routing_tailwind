import numpy as np

def fit_sku_kmeans(X, k=3, n_init=20, seed=42):
    rng = np.random.default_rng(seed)
    best_i, best_l, best_c = np.inf, None, None
    for _ in range(n_init):
        c = [X[int(rng.integers(len(X)))].copy()]
        for _ in range(1, k):
            d2 = np.min([np.sum((X - ci)**2, axis=1) for ci in c], axis=0)
            c.append(X[int(rng.choice(len(X), p=d2 / d2.sum()))].copy())
        c, l = np.array(c), None
        for _ in range(100):
            nl = np.argmin(np.sum((X[:, None, :] - c[None, :, :])**2, axis=2), axis=1)
            if l is not None and np.array_equal(nl, l):
                break
            l = nl
            for j in range(k):
                if np.any(l == j): c[j] = X[l == j].mean(axis=0)
        inert = float(np.sum((X - c[l])**2))
        if inert < best_i: best_i, best_l, best_c = inert, l, c
    return best_l, best_c

def silhouette_np(X, labels):
    D = np.sqrt(np.sum((X[:, None, :] - X[None, :, :])**2, axis=2))
    s = []
    for i in range(len(X)):
        same = labels == labels[i]
        a = D[i, same].sum() / (same.sum() - 1) if same.sum() > 1 else 0.0
        b = min(D[i, labels == c].mean() for c in np.unique(labels) if c != labels[i])
        s.append((b - a) / max(a, b) if max(a, b) > 0 else 0.0)
    return float(np.mean(s))

# [UnitPrice_INR, MonthlyUnitsSold, MarginPct]
skus = [
    ("USB-C Cable",      250, 420, 46), ("Mouse Pad",        180, 380, 48), ("Screen Guard",    150, 460, 52),
    ("Mech Keyboard",   3200,  70, 26), ("Laptop Bag",      1800,  95, 29), ("Webcam HD",      2900,  60, 24),
    ("Gaming Laptop",  62000,   3, 10), ("4K Monitor",     36000,   5, 13), ("Laser Printer",  24000,   6, 15),
]
names = [s[0] for s in skus]
X = np.array([[s[1], s[2], s[3]] for s in skus], dtype=float)

mu, sd = X.mean(axis=0), X.std(axis=0)
X_s = (X - mu) / sd
labels, centers_s = fit_sku_kmeans(X_s, k=3)
centers = centers_s * sd + mu

print(f"3D SKU Silhouette (K=3): {silhouette_np(X_s, labels):.3f}\n")
order = np.argsort(centers[:, 0])
tier_names = ["Fast Budget Accessories", "Steady Mid-Range Core", "High-Ticket Flagships"]
tier_map = {cid: tier_names[idx] for idx, cid in enumerate(order)}

for i, nm in enumerate(names):
    print(f"{nm:16s} -> {tier_map[labels[i]]:24s} (Rs {X[i,0]:,.0f}, {X[i,1]:.0f}/mo, {X[i,2]:.0f}% margin)")

