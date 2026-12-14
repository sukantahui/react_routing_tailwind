import numpy as np

# Drill 1: Point Assignment P(2,3) vs mu1(1,1) and mu2(5,4)
P = np.array([2.0, 3.0])
mu1, mu2 = np.array([1.0, 1.0]), np.array([5.0, 4.0])
d2_1, d2_2 = np.sum((P - mu1)**2), np.sum((P - mu2)**2)
l1_1, l1_2 = np.sum(np.abs(P - mu1)), np.sum(np.abs(P - mu2))
print(f"Drill 1 -> Eucl d^2: mu1={d2_1:.1f}, mu2={d2_2:.1f} (Winner: mu1)")
print(f"        -> Manh L1 : mu1={l1_1:.1f}, mu2={l1_2:.1f} (Winner: mu1)")

# Drill 2: Centroid Update for 4 diamond points
pts_d = np.array([[2,4], [4,2], [6,4], [4,6]], dtype=float)
print(f"Drill 2 -> Centroid mean = {pts_d.mean(axis=0).tolist()}")

# Drill 3: Exact TSS = WCSS + BCSS audit
C1 = np.array([[1,1], [1,3]], dtype=float)
C2 = np.array([[5,1], [5,3]], dtype=float)
X_all = np.vstack([C1, C2])
mu_all = X_all.mean(axis=0)
c1_m, c2_m = C1.mean(axis=0), C2.mean(axis=0)

wcss = np.sum((C1 - c1_m)**2) + np.sum((C2 - c2_m)**2)
bcss = len(C1)*np.sum((c1_m - mu_all)**2) + len(C2)*np.sum((c2_m - mu_all)**2)
tss  = np.sum((X_all - mu_all)**2)
print(f"Drill 3 -> WCSS={wcss:.1f} + BCSS={bcss:.1f} = {wcss+bcss:.1f} == TSS={tss:.1f}")

# Drill 4: Exact Silhouette formula verification
a_i, b_i = 1.5, 6.0
s_i = (b_i - a_i) / max(a_i, b_i)
print(f"Drill 4 -> Silhouette s(i) = ({b_i} - {a_i}) / max({a_i}, {b_i}) = {s_i:.3f}")

