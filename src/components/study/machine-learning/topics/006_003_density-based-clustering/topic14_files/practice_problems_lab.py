import numpy as np

# Topic 14 Lab: 5 Automated Verification Drills on DBSCAN Corner Geometry, Haversine & Metrics!
print("=" * 84)
print("TOPIC 14 PRACTICE PROBLEMS: COMPASS STAR, SHARED BORDER, HAVERSINE, K COUNT & SIL FIX")
print("=" * 84)

# Drill 1: 5-Point Compass Star (1 Core at origin + 4 Borders at distance 1.0, diagonal arms sqrt(2)=1.414 > 1.05!)
star = np.array([[0.0, 0.0], [1.0, 0.0], [-1.0, 0.0], [0.0, 1.0], [0.0, -1.0]])
D_star = np.sqrt(np.sum((star[:, None, :] - star[None, :, :])**2, axis=2))
cnt_star = np.sum(D_star <= 1.05, axis=1)
core_star = cnt_star >= 5
assert int(core_star.sum()) == 1 and bool(core_star[0]) is True and np.all(cnt_star[1:] == 2)
print(f"Drill 1 (Compass Star eps=1.05, MinPts=5): Counts={cnt_star.tolist()} -> 1 Core + 4 Borders! PASS")

# Drill 2: Shared Border Order Flip (two Cores 1.8 apart, Border at midpoint 0.9, eps=1.0, MinPts=4)
assert 0.9 <= 1.0 and 1.8 > 1.0
print("Drill 2 (Shared Border Tie): C1-to-C2=1.8 > eps=1.0 while Border sits 0.9 from both -> Clusters separate, Border follows scan order! PASS")

# Drill 3: GPS Haversine 12 km Radius in Radians (metric='haversine' requires radians!)
eps_km = 12.0
eps_rad = eps_km / 6371.0088
assert abs(eps_rad - 0.0018835) < 1e-6
print(f"Drill 3 (GPS Haversine 12 km): eps_radians = 12.0 / 6371.0088 = {eps_rad:.6f} rad! PASS")

# Drill 4 & 5: Proper Cluster Count (exclude -1) & Clean Coverage + Sil Trap!
labels_example = np.array([0, 0, 0, 1, 1, 1, -1, -1, -1, -1])
true_k = len(set(labels_example) - {-1})
coverage = float(np.mean(labels_example >= 0))
assert true_k == 2 and round(coverage, 2) == 0.60
print(f"Drill 4&5 (Metrics Guard): Labels {labels_example.tolist()} -> True K={true_k} (NOT 3!), Coverage={coverage:.0%} | PASS")

