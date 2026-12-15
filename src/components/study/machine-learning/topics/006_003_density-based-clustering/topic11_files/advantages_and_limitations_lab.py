import numpy as np

# Topic 11 Lab: Demonstrating DBSCAN's Classic Varying-Density Failure + Dimensional Distance Concentration!
rng = np.random.default_rng(1111)
# Cluster A & B: Tight dense clusters separated by small 0.90 gap!
A = rng.normal([0.0, 0.0], 0.12, (25, 2))
B = rng.normal([0.90, 0.0], 0.12, (25, 2))
# Cluster C: Valid loose diffuse cluster (std = 1.4!) far away at (6, 6)
C = rng.normal([6.0, 6.0], 1.4, (25, 2))
X = np.vstack([A, B, C])
D = np.sqrt(np.sum((X[:, None, :] - X[None, :, :])**2, axis=2))

def count_outcomes(eps, min_pts=4):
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
    ab_sep = bool(lbl[0] >= 0 and lbl[25] >= 0 and lbl[0] != lbl[25])
    c_alive = int(np.sum(lbl[50:] >= 0))
    return ab_sep, c_alive, len(set(lbl) - {-1})

sep_small, c_small, k_small = count_outcomes(eps=0.35)
sep_wide, c_wide, k_wide = count_outcomes(eps=1.60)

# Proof: Small eps preserves A != B cleanly YET loses diffuse Cluster C! Wide eps rescues C YET merges A + B!
assert sep_small is True and c_small < 10
assert sep_wide is False and c_wide >= 20

# High-D Distance Concentration Check (2D vs 80D ratio (max-min)/min shrinks sharply!)
def dist_contrast(dims):
    pts = rng.normal(0, 1, (150, dims))
    d0 = np.sqrt(np.sum((pts[1:] - pts[0])**2, axis=1))
    return float((d0.max() - d0.min()) / d0.min())

contrast_2d, contrast_80d = dist_contrast(2), dist_contrast(80)
assert contrast_2d > 5.0 * contrast_80d

print(f"Varying-Density Dilemma: A & B (tight, gap=0.90) + C (diffuse std=1.40):")
print(f"  Tight eps=0.35 -> A!=B Preserved? {sep_small} | Diffuse C Rescued = {c_small}/25 (SHREDDED TO NOISE!)")
print(f"  Wide  eps=1.60 -> A!=B Preserved? {sep_wide} (MERGED!) | Diffuse C Rescued = {c_wide}/25")
print(f"High-D Concentration Ratio (max-min)/min: 2D={contrast_2d:.2f} -> 80D={contrast_80d:.2f} (Knee collapses!) | PASS")

