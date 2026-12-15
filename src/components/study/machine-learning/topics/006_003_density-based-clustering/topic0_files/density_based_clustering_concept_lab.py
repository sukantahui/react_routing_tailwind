import numpy as np

# Topic 0 Lab: Arbitrary Non-Convex Concentric Ring Separation vs Linear Centroid Splitting
rng = np.random.default_rng(1)
# Inner tight ball (r ~ 0.4) vs Outer ring (r ~ 3.0) sharing IDENTICAL center (0, 0)!
theta1 = np.linspace(0, 2*np.pi, 35, endpoint=False)
c_inner = np.column_stack([0.4 * np.cos(theta1), 0.4 * np.sin(theta1)])
theta2 = np.linspace(0, 2*np.pi, 70, endpoint=False)
c_outer = np.column_stack([3.0 * np.cos(theta2), 3.0 * np.sin(theta2)])
outlier = np.array([[8.5, 8.5]])
X = np.vstack([c_inner, c_outer, outlier])
true_id = np.array([0]*35 + [1]*70 + [-1])

# Density connectivity via BFS with eps=0.9, MinPts=3
eps, min_pts = 0.9, 3
D = np.sqrt(np.sum((X[:, None, :] - X[None, :, :]) ** 2, axis=2))
adj = [np.where(D[i] <= eps)[0] for i in range(len(X))]
is_core = [len(a) >= min_pts for a in adj]
labels = np.full(len(X), -2, dtype=int)  # -2 unvisited, -1 noise
cid = 0
for i in range(len(X)):
    if labels[i] != -2 or not is_core[i]:
        if labels[i] == -2 and not is_core[i]:
            labels[i] = -1
        continue
    queue = [i]
    labels[i] = cid
    while queue:
        u = queue.pop(0)
        if is_core[u]:
            for v in adj[u]:
                if labels[v] in (-2, -1):
                    labels[v] = cid
                    if len(adj[v]) >= min_pts and v != u:
                        queue.append(v)
    cid += 1

assert labels[0] != labels[35] and labels[-1] == -1 and len(set(labels) - {-1}) == 2
print(f"Shared-Center Ring + Ball + Outlier ({len(X)} pts):")
print(f"  Discovered Clusters = {len(set(labels) - {-1})} cleanly without passing K!")
print(f"  Inner Core Label={labels[0]}, Outer Ring Label={labels[35]}, Outlier Label={labels[-1]} (Noise=-1) | PASS")

