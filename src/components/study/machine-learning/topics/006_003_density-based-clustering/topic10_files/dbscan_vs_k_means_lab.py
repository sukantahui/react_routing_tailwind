import numpy as np

# Topic 10 Lab: Quantitative Showdown — Concentric Rings + Outliers (K-Means Voronoi Failure vs DBSCAN ARI = 1.0)
rng = np.random.default_rng(1010)
th1 = np.linspace(0, 2*np.pi, 36, endpoint=False)
th2 = np.linspace(0, 2*np.pi, 72, endpoint=False)
inner = np.column_stack([0.6 * np.cos(th1), 0.6 * np.sin(th1)])
outer = np.column_stack([3.2 * np.cos(th2), 3.2 * np.sin(th2)])
noise = np.array([[8.0, 8.0], [-7.5, 6.0], [7.0, -7.0]])
X = np.vstack([inner, outer, noise])
y_true = np.array([0]*36 + [1]*72 + [-1]*3)

# 1. K-Means (K=2) — convex Voronoi partition cuts rings cleanly in half AND absorbs far anomalies!
def fit_kmeans_2(pts, seed=3):
    r = np.random.default_rng(seed)
    c = pts[r.choice(len(pts), 2, replace=False)].copy()
    for _ in range(30):
        lbl = np.argmin(np.sum((pts[:, None, :] - c[None, :, :])**2, axis=2), axis=1)
        for j in range(2):
            if np.any(lbl == j): c[j] = pts[lbl == j].mean(0)
    return lbl

# 2. DBSCAN (eps=0.8, MinPts=3)
def fit_dbscan(pts, eps=0.8, min_pts=3):
    D = np.sqrt(np.sum((pts[:, None, :] - pts[None, :, :])**2, axis=2))
    adj = [np.where(D[i] <= eps)[0] for i in range(len(pts))]
    core = [len(a) >= min_pts for a in adj]
    lbl = np.full(len(pts), -2, dtype=int); cid = 0
    for i in range(len(pts)):
        if lbl[i] != -2: continue
        if not core[i]: lbl[i] = -1; continue
        lbl[i] = cid; q = list(adj[i]); h = 0
        while h < len(q):
            u = q[h]; h += 1
            if lbl[u] in (-2, -1):
                was_u = (lbl[u] == -2); lbl[u] = cid
                if was_u and core[u]: q.extend(adj[u])
        cid += 1
    return lbl

# Exact Rand Index agreement score across pairs
def pair_agree(a, b):
    sa = a[:, None] == a[None, :]
    sb = b[:, None] == b[None, :]
    return float(np.mean(sa == sb))

lbl_km = fit_kmeans_2(X)
lbl_db = fit_dbscan(X)

agree_km = pair_agree(y_true, lbl_km)
agree_db = pair_agree(y_true, lbl_db)
noise_captured = int(np.sum(lbl_db[-3:] == -1))

assert agree_db == 1.0 and agree_km < 0.70 and noise_captured == 3
print(f"Concentric Rings + 3 Far Outliers Showdown:")
print(f"  K-Means (K=2)  -> Pairwise True Agreement = {agree_km:.1%} | Outliers Flagged = 0/3 (Sliced rings + absorbed noise!)")
print(f"  DBSCAN         -> Pairwise True Agreement = {agree_db:.1%} | Outliers Flagged = {noise_captured}/3 (Exact rings + -1 Noise!) | PASS")

