import numpy as np

# Topic 2 Lab: k-Distance Knee Finder + Sensitivity Sweep (Too Small vs Knee vs Too Huge)
rng = np.random.default_rng(202)
c1 = rng.normal([0.0, 0.0], 0.35, (40, 2))
c2 = rng.normal([3.5, 3.5], 0.35, (40, 2))
outliers = np.array([[8.0, -2.0], [-4.5, 6.0], [1.8, 1.8], [6.5, 7.5], [-3.0, -3.5]])
X = np.vstack([c1, c2, outliers])
X_z = (X - X.mean(0)) / X.std(0)  # Mandatory standardization before spatial eps!

D = np.sqrt(np.sum((X_z[:, None, :] - X_z[None, :, :]) ** 2, axis=2))
min_pts = 4
# k = min_pts - 1 (3rd nearest OTHER neighbor distance, so +self makes >= 4 Core!)
k_dists = np.sort(np.sort(D, axis=1)[:, min_pts - 1])
knee_eps = float(np.quantile(k_dists, 0.90))  # Near knee separating ~85-90% crowded cores from 5 sparse outliers!

def quick_count(eps):
    adj = [np.where(D[i] <= eps)[0] for i in range(len(X_z))]
    core = [len(a) >= min_pts for a in adj]
    lbl = np.full(len(X_z), -2, dtype=int); cid = 0
    for i in range(len(X_z)):
        if lbl[i] != -2: continue
        if not core[i]: lbl[i] = -1; continue
        lbl[i] = cid; q = list(adj[i]); h = 0
        while h < len(q):
            u = q[h]; h += 1
            if lbl[u] in (-2, -1):
                was_unvis = (lbl[u] == -2); lbl[u] = cid
                if was_unvis and core[u]: q.extend(adj[u])
        cid += 1
    k_found = len(set(lbl) - {-1})
    noise = int(np.sum(lbl == -1))
    return k_found, noise

res_small = quick_count(0.05)
res_knee = quick_count(knee_eps * 1.15)
res_huge = quick_count(8.00)

assert res_small[1] > 70          # Too tiny -> nearly all Noise!
assert res_knee[0] == 2 and 3 <= res_knee[1] <= 8  # Knee -> crisp 2 clusters + ~5 outliers!
assert res_huge[0] == 1 and res_huge[1] == 0       # Too huge -> everything collapses to 1 blob!

print(f"k-Dist Knee Guide (MinPts={min_pts}): 90th pct dist = {knee_eps:.3f}")
print(f"  eps=0.05 (Too Tiny): K={res_small[0]}, Noise={res_small[1]}/{len(X)} (Shattered!)")
print(f"  eps={knee_eps*1.15:.2f} (Knee*   ): K={res_knee[0]}, Noise={res_knee[1]}/{len(X)} (Clean 2 Clusters + Outliers!)")
print(f"  eps=8.00 (Too Huge): K={res_huge[0]}, Noise={res_huge[1]}/{len(X)} (Merged Blob!) | PASS")

