import numpy as np

# Topic 6 Lab: Noise Isolation Check, Cluster Count Off-By-One Fix & Sil-Without-Noise Demo
rng = np.random.default_rng(600)
# 2 clean tight clusters + 16 scattered surrounding anomalies across far quadrants
c0 = rng.normal([0.0, 0.0], 0.3, (25, 2))
c1 = rng.normal([5.0, 5.0], 0.3, (25, 2))
anoms = np.array([
    [-6.0, -5.0], [11.0, 10.0], [-4.0, 9.0], [9.0, -4.0],
    [-9.0, 2.0], [12.0, 0.0], [0.0, 11.0], [2.0, -8.0],
    [-7.5, -8.0], [14.0, 6.0], [-6.5, 6.0], [8.0, -7.5],
    [-3.0, 13.0], [13.0, -2.5], [2.5, 2.5], [2.6, 2.6]  # Even a 2-pt pair < MinPts stays Noise!
])
X = np.vstack([c0, c1, anoms])

D = np.sqrt(np.sum((X[:, None, :] - X[None, :, :]) ** 2, axis=2))
eps, min_pts = 0.9, 4
adj = [np.where(D[i] <= eps)[0] for i in range(len(X))]
core = [len(a) >= min_pts for a in adj]
lbl = np.full(len(X), -2, dtype=int); cid = 0
for i in range(len(X)):
    if lbl[i] != -2: continue
    if not core[i]: lbl[i] = -1; continue
    lbl[i] = cid; q = list(adj[i]); h = 0
    while h < len(q):
        u = q[h]; h += 1
        if lbl[u] in (-2, -1):
            was_u = (lbl[u] == -2); lbl[u] = cid
            if was_u and core[u]: q.extend(adj[u])
    cid += 1

naive_wrong_k = len(set(lbl))
true_k = len(set(lbl) - {-1})
noise_n = int(np.sum(lbl == -1))

def mean_sil(Xm, ym):
    dm = np.sqrt(np.sum((Xm[:, None, :] - Xm[None, :, :]) ** 2, axis=2))
    labs = list(set(ym))
    s = []
    for i in range(len(Xm)):
        same = ym == ym[i]
        a = float(np.mean(dm[i, same & (np.arange(len(Xm)) != i)])) if np.sum(same) > 1 else 0.0
        b = min(float(np.mean(dm[i, ym == c])) for c in labs if c != ym[i])
        s.append((b - a) / max(a, b, 1e-9))
    return float(np.mean(s))

sil_buggy_with_minus1 = mean_sil(X, lbl)
valid = lbl >= 0
sil_clean_clusters_only = mean_sil(X[valid], lbl[valid])

assert true_k == 2 and naive_wrong_k == 3 and noise_n == 16
assert sil_clean_clusters_only > sil_buggy_with_minus1 + 0.15
print(f"Naive len(set(lbl)) = {naive_wrong_k} (WRONG! Counted -1!) vs True Clusters = {true_k}, Isolated Noise = {noise_n} (incl isolated 2-pt pair!)")
print(f"Buggy Silhouette (with -1 grouped) = {sil_buggy_with_minus1:.3f} vs Clean Clusters-Only Silhouette = {sil_clean_clusters_only:.3f} | PASS")

