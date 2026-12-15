import numpy as np
from collections import deque

# Topic 13 Lab (Worked Example 2): Full 10-Point Multi-Cluster DBSCAN Trace (Border First + 2 Clusters + Noise!)
pts = np.array([
    [0.5, 4.4],                             # 0: A (Edge Border scanned FIRST -> flips -1 -> Cluster 0!)
    [1.8, 4.5], [2.4, 4.9], [2.1, 3.8], [2.9, 4.3],  # 1..4: B, C, D, E (Cluster 0 dense Cores!)
    [5.2, 1.5],                             # 5: F (Isolated Outlier -> permanent Noise -1!)
    [7.2, 6.2], [7.9, 6.7], [7.5, 5.5], [8.3, 6.0]   # 6..9: G, H, I, J (Cluster 1 dense Cores!)
])
names = ["A(Bord0)", "B(Core)", "C(Core)", "D(Core)", "E(Core)", "F(Noise)", "G(Core)", "H(Core)", "I(Core)", "J(Core)"]
eps, min_pts = 1.6, 3

def full_dbscan_trace(order):
    n = len(pts)
    D = np.sqrt(np.sum((pts[:, None, :] - pts[None, :, :])**2, axis=2))
    state = np.full(n, -2, dtype=int); cid = 0
    for i in order:
        if state[i] != -2: continue
        Ni = np.where(D[i] <= eps)[0].tolist()
        if len(Ni) < min_pts:
            state[i] = -1
            continue
        state[i] = cid
        q = deque([x for x in Ni if x != i])
        while q:
            u = q.popleft()
            if state[u] == -1:
                state[u] = cid
            elif state[u] == -2:
                state[u] = cid
                Nu = np.where(D[u] <= eps)[0].tolist()
                if len(Nu) >= min_pts:
                    for v in Nu:
                        if state[v] in (-2, -1) and v not in q:
                            q.append(v)
        cid += 1
    return state

fwd = full_dbscan_trace(range(10))
rev = full_dbscan_trace(reversed(range(10)))

assert not np.any(fwd == -2)
assert len(set(fwd) - {-1}) == 2
assert fwd[0] == 0 and fwd[1] == 0 and fwd[5] == -1 and fwd[6] == 1
# Pairwise equivalence exact under reverse scan (100% invariant)!
assert np.array_equal(fwd[:, None] == fwd[None, :], rev[:, None] == rev[None, :])

print("Worked Example 2 Final Partition (eps=1.6, MinPts=3):")
for idx, nm in enumerate(names):
    print(f"  {nm:10s} -> Label = {fwd[idx]:2d}")
print(f"Clusters Found = {len(set(fwd)-{-1})} | Noise Count = {int(np.sum(fwd==-1))} | Reverse-Order Agreement = 100% | PASS")

