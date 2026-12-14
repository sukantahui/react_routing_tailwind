import numpy as np

def run_kmeans_2d(X, k=3, n_init=20, seed=42):
    rng = np.random.default_rng(seed)
    best_i, best_l = np.inf, None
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
        if inert < best_i: best_i, best_l = inert, l
    return best_l

def silhouette_samples_np(X, labels):
    D = np.sqrt(np.sum((X[:, None, :] - X[None, :, :])**2, axis=2))
    out = []
    for i in range(len(X)):
        same = labels == labels[i]
        a = D[i, same].sum() / (same.sum() - 1) if same.sum() > 1 else 0.0
        b = min(D[i, labels == c].mean() for c in np.unique(labels) if c != labels[i])
        out.append((b - a) / max(a, b) if max(a, b) > 0 else 0.0)
    return np.array(out)

students = [
    ("Sachin",    88, 7.8), ("Mahima",    85, 7.2), ("Debangshu", 86, 7.5),
    ("Susmita",   69, 4.3), ("Abhronila", 67, 4.0), ("Swadeep",   68, 4.4),
    ("Tuhina",    45, 1.6), ("Rohan",     42, 1.4), ("Ananya",    45, 1.5),
]
names = [s[0] for s in students]
X = np.array([[s[1], s[2]] for s in students], dtype=float)

X_scaled = (X - X.mean(axis=0)) / X.std(axis=0)
labels = run_kmeans_2d(X_scaled, k=3)
s_scores = silhouette_samples_np(X_scaled, labels)

mean_scores = [X[labels == c, 0].mean() for c in range(3)]
rank_map = {cid: track for track, cid in enumerate(np.argsort(mean_scores))}
track_names = ["Foundation Support", "Steady Learners", "Top Performers"]

print(f"Overall Silhouette Score (K=3): {s_scores.mean():.3f}\n")
for i, name in enumerate(names):
    t = track_names[rank_map[labels[i]]]
    print(f"{name:10s} | Score={X[i,0]:4.0f}% | Hrs={X[i,1]:.1f} | {t:18s} | s(i)={s_scores[i]:.3f}")

