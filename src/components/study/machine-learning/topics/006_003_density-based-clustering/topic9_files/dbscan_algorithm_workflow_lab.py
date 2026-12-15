import numpy as np
from collections import deque

# Topic 9 Lab: Exact Step-by-Step Instrumented DBSCAN Algorithm Workflow Trace!
# P0 is an isolated-edge BORDER point scanned BEFORE its Core P1 -> tests provisional NOISE rescue cleanly!
pts = np.array([[0.0, 0.0], [0.8, 0.0], [1.4, 0.0], [1.1, 0.5], [5.0, 5.0]])
labels_map = ["P0(EdgeBorder)", "P1(Core)", "P2(Core)", "P3(Core)", "P4(Outlier)"]
eps, min_pts = 0.9, 3

n = len(pts)
D = np.sqrt(np.sum((pts[:, None, :] - pts[None, :, :]) ** 2, axis=2))
state = np.full(n, -2, dtype=int)  # -2 UNVISITED, -1 NOISE, >= 0 CID
cid = 0

def range_query(idx):
    return np.where(D[idx] <= eps)[0].tolist()

print("DBSCAN STEP-BY-STEP QUEUE TRACE:")
for i in range(n):
    if state[i] != -2:
        continue
    N_i = range_query(i)
    if len(N_i) < min_pts:
        state[i] = -1
        print(f"  Outer visit {labels_map[i]}: |N|={len(N_i)} < {min_pts} -> Marked provisional NOISE (-1)")
        continue
    state[i] = cid
    q = deque([x for x in N_i if x != i])
    print(f"  Outer SEED Cluster {cid} at {labels_map[i]}: |N|={len(N_i)} >= {min_pts}, Queue={[labels_map[x] for x in q]}")
    while q:
        u = q.popleft()
        if state[u] == -1:
            state[u] = cid
            print(f"    Queue pop {labels_map[u]}: RESCUED Temp NOISE -> BORDER in Cluster {cid} (Stop expansion!)")
        elif state[u] == -2:
            state[u] = cid
            N_u = range_query(u)
            if len(N_u) >= min_pts:
                added = [v for v in N_u if state[v] in (-2, -1) and v not in q]
                q.extend(added)
                print(f"    Queue pop {labels_map[u]}: CORE (|N|={len(N_u)}) -> Cluster {cid}, Enqueued {len(added)} neighbors")
            else:
                print(f"    Queue pop {labels_map[u]}: BORDER (|N|={len(N_u)}) -> Cluster {cid} (Leaf!)")
    cid += 1

assert state[0] == 0 and state[1] == 0 and state[4] == -1  # P0 flipped cleanly from -1 -> Cluster 0!!
print(f"Final State Labels = {state.tolist()} (P0 rescued cleanly from -1 -> 0; P4 stays Noise -1!) | PASS")

