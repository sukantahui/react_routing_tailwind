import numpy as np

# Topic 4 Lab: Proving Core Skeleton Order-Invariance Under Row Shuffling + Saved-Core New-Point Inference!
rng = np.random.default_rng(404)
X = np.array([
    [0.0, 0.0], [0.5, 0.2], [0.2, 0.6], [0.8, 0.5],  # Dense Cluster A Cores
    [1.6, 0.4],                                      # Border touching A AND could touch B if closer
    [4.0, 4.0], [4.4, 4.2], [4.1, 4.6], [4.6, 4.1],  # Dense Cluster B Cores
    [9.0, 0.0]                                       # Noise!
])

def dbscan_fit(pts, eps=0.95, min_pts=3):
    D = np.sqrt(np.sum((pts[:, None, :] - pts[None, :, :]) ** 2, axis=2))
    adj = [np.where(D[i] <= eps)[0] for i in range(len(pts))]
    core = np.array([len(a) >= min_pts for a in adj])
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
    return lbl, core

lbl_orig, core_orig = dbscan_fit(X)
# Permute row order randomly and re-run DBSCAN cleanly!
perm = rng.permutation(len(X))
inv_perm = np.argsort(perm)
lbl_perm_raw, core_perm_raw = dbscan_fit(X[perm])
lbl_unperm = lbl_perm_raw[inv_perm]
core_unperm = core_perm_raw[inv_perm]

assert np.array_equal(core_orig, core_unperm)
# Check pairwise Core same-cluster invariance across permutation!
c_idx = np.where(core_orig)[0]
orig_pairs = lbl_orig[c_idx][:, None] == lbl_orig[c_idx][None, :]
perm_pairs = lbl_unperm[c_idx][:, None] == lbl_unperm[c_idx][None, :]
assert np.array_equal(orig_pairs, perm_pairs)

# Predict new unseen point against SAVED CORE POINTS strictly (dist <= 0.95)!
q_pts = np.array([[0.3, 0.3], [7.5, 7.5]])
core_coords = X[c_idx]; core_lbls = lbl_orig[c_idx]
q_preds = []
for q in q_pts:
    d_c = np.sqrt(np.sum((core_coords - q) ** 2, axis=1))
    j = int(np.argmin(d_c))
    q_preds.append(int(core_lbls[j]) if d_c[j] <= 0.95 else -1)

assert q_preds[0] == lbl_orig[0] and q_preds[1] == -1
print(f"Identified Core Indices = {c_idx.tolist()} (100% Order-Invariant Core Pairs Verified!)")
print(f"New-Point Inference via Saved Cores -> Near A: Cluster {q_preds[0]}, Far Query: Label {q_preds[1]} (Noise!) | PASS")

