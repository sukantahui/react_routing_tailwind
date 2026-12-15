import numpy as np

# Topic 3 Lab: Demonstrating MinPts Severing a Thin 1-Point Noise Bridge Separating Two Clusters!
# Left Cluster (tight 3x3 grid around x=0..1), Bridge (3 lonely dots at x=2.0, 3.0, 4.0), Right Cluster (tight around x=5..6)
left = np.array([[0.0, 0.0], [0.0, 0.8], [0.8, 0.0], [0.8, 0.8], [0.4, 0.4]])
bridge = np.array([[1.9, 0.4], [3.0, 0.4], [4.1, 0.4]])  # Step gap = 1.1! Sparse 1-point trail!
right = np.array([[5.2, 0.0], [5.2, 0.8], [6.0, 0.0], [6.0, 0.8], [5.6, 0.4]])
X = np.vstack([left, bridge, right])

D = np.sqrt(np.sum((X[:, None, :] - X[None, :, :]) ** 2, axis=2))

def cluster_with_minpts(min_pts, eps=1.25):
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
    return lbl, sum(core)

lbl_2, cores_2 = cluster_with_minpts(min_pts=2)
lbl_4, cores_4 = cluster_with_minpts(min_pts=4)

assert len(set(lbl_2) - {-1}) == 1 and lbl_2[0] == lbl_2[-1]   # Fragile MinPts=2 chains right across bridge!!
assert len(set(lbl_4) - {-1}) == 2 and lbl_4[0] != lbl_4[-1]   # Strong MinPts=4 severs bridge -> 2 clean clusters!!
assert cores_4 < cores_2                                       # Monotonic Core shrinking property verified!

print(f"Thin Bridge Test (eps=1.25): Left[0..4] + 3-pt Bridge + Right[8..12]")
print(f"  MinPts=2 (Fragile): Cores={cores_2}/{len(X)}, Found K={len(set(lbl_2)-{-1})} (Bridge Merged Clusters! Left==Right? {lbl_2[0]==lbl_2[-1]})")
print(f"  MinPts=4 (Shield ): Cores={cores_4}/{len(X)}, Found K={len(set(lbl_4)-{-1})} (Bridge Severed! Left={lbl_4[0]}, BridgeMid={lbl_4[6]}, Right={lbl_4[-1]}) | PASS")

