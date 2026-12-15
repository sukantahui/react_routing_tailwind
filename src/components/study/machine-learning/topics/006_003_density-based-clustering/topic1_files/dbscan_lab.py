import numpy as np

# Topic 1 Lab: Clean From-Scratch Pure-NumPy DBSCAN + Core-Index Inference Check!
def run_dbscan(X, eps, min_pts):
    n = len(X)
    D = np.sqrt(np.sum((X[:, None, :] - X[None, :, :]) ** 2, axis=2))
    neigh = [np.where(D[i] <= eps)[0] for i in range(n)]
    is_core = np.array([len(a) >= min_pts for a in neigh])
    labels = np.full(n, -2, dtype=int)  # -2: UNVISITED, -1: NOISE
    cid = 0
    for i in range(n):
        if labels[i] != -2:
            continue
        if not is_core[i]:
            labels[i] = -1
            continue
        # Seed new cluster cid cleanly via BFS strictly expanding Cores!
        labels[i] = cid
        queue = list(neigh[i])
        head = 0
        while head < len(queue):
            u = queue[head]; head += 1
            if labels[u] == -1:
                labels[u] = cid  # Rescue temp noise cleanly into Border!
            elif labels[u] == -2:
                labels[u] = cid
                if is_core[u]:
                    for v in neigh[u]:
                        if labels[v] in (-2, -1):
                            queue.append(v)
        cid += 1
    return labels, is_core

# Two well-separated clusters + 1 border bridge + 2 outliers
pts = np.array([
    [1.0, 1.0], [1.4, 1.1], [1.2, 1.5], [2.2, 1.2],   # Cluster 0 (last point border)
    [6.0, 6.0], [6.3, 6.2], [6.1, 6.5],               # Cluster 1
    [9.5, 1.0], [0.0, 9.0]                            # Two isolated Noise outliers!
])
lbl, core_mask = run_dbscan(pts, eps=0.9, min_pts=3)
assert len(set(lbl) - {-1}) == 2 and lbl[3] == 0 and not core_mask[3]
assert lbl[-1] == -1 and lbl[-2] == -1

print(f"DBSCAN(eps=0.9, MinPts=3) Found Clusters={sorted(list(set(lbl)-{-1}))} | Noise Count={int(np.sum(lbl == -1))}")
print(f"Roles -> Cores={int(core_mask.sum())}, Borders={int(np.sum((lbl >= 0) & (~core_mask)))}, Noise={int(np.sum(lbl == -1))} | PASS")

