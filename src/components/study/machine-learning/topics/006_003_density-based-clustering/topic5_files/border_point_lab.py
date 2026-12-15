import numpy as np

# Topic 5 Lab: Shared Border Non-Merging Proof + Order Flip Demonstration!
# Cluster 0 Cores around (0, 0), Cluster 1 Cores around (2.0, 0), Shared Border B at (1.0, 0)!
# Notice C0=(0.2, 0) & C1=(1.8, 0) sit 1.60 apart (> eps=0.95!), while B=(1.0, 0) sits 0.80 <= 0.95 from BOTH (yet 1.04 > 0.95 from corners)!
pts = np.array([
    [-0.2, 0.0], [0.0, 0.3], [0.0, -0.3], [0.2, 0.0],   # Cluster A Cores (indices 0..3, max pair dist=0.67 <= 0.95 -> all 4 Core!)
    [1.0, 0.0],                                         # Shared Border B (index 4): neighbors={3, 4, 5} = 3 < MinPts=4 -> BORDER!
    [1.8, 0.0], [2.0, 0.3], [2.0, -0.3], [2.2, 0.0]     # Cluster B Cores (indices 5..8 -> all 4 Core!)
])

def run_order(order):
    D = np.sqrt(np.sum((pts[:, None, :] - pts[None, :, :]) ** 2, axis=2))
    eps, min_pts = 0.95, 4
    adj = [np.where(D[i] <= eps)[0] for i in range(len(pts))]
    core = [len(a) >= min_pts for a in adj]
    lbl = np.full(len(pts), -2, dtype=int); cid = 0
    for i in order:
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

lbl_fwd, core_mask = run_order(range(len(pts)))
lbl_rev, _ = run_order(reversed(range(len(pts))))

assert not core_mask[4]  # B is NOT Core!
assert lbl_fwd[0] != lbl_fwd[5] and lbl_rev[0] != lbl_rev[5]  # Two clusters NEVER merged through Border B!
# Notice forward scan visits Left Core first -> B matches Left Core (index 0)! Reverse scan visits Right Core first -> B matches Right Core (index 5)!
assert lbl_fwd[4] == lbl_fwd[0] and lbl_rev[4] == lbl_rev[5]

print(f"Cluster Left[0] & Right[5] stayed SEPARATE cleanly! (B is Core? {core_mask[4]})")
print(f"Forward Scan Order -> Border B joined Cluster {lbl_fwd[4]} (same as Left[0]={lbl_fwd[0]})")
print(f"Reverse Scan Order -> Border B joined Cluster {lbl_rev[4]} (same as Right[5]={lbl_rev[5]}) | PASS")

