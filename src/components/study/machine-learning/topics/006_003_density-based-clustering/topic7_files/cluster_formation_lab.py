import numpy as np

# Topic 7 Lab: Verifying Core Equivalence Components + Asymmetry vs Symmetry of Reachability
# Linear chain along x-axis (eps=1.1, MinPts=3):
# P0(0.0): Border? Wait P0=(0.0), P1=(0.9), P2=(1.8), P3=(2.7), P4=(3.6), P5=(4.5)
# Let's check: P0 neigh={P0,P1} (len 2 < 3 -> BORDER!), P1 neigh={P0,P1,P2} (3 -> CORE!),
# P2 neigh={P1,P2,P3} (3 -> CORE!), P3 neigh={P2,P3,P4} (3 -> CORE!), P4 neigh={P3,P4,P5} (3 -> CORE!), P5 neigh={P4,P5} (2 -> BORDER!)
pts = np.array([[0.0], [0.9], [1.8], [2.7], [3.6], [4.5]])
D = np.abs(pts - pts.T)
eps, min_pts = 1.1, 3
adj = [np.where(D[i] <= eps)[0] for i in range(6)]
is_core = [len(a) >= min_pts for a in adj]

def density_reachable(start, target):
    if not is_core[start]:
        return False
    vis = {start}; q = [start]
    while q:
        u = q.pop(0)
        for v in adj[u]:
            if v == target:
                return True
            if is_core[v] and v not in vis:
                vis.add(v); q.append(v)
    return False

# Check Asymmetric Direct Reach: Core P1 reaches Border P0, yet Border P0 CANNOT reach P1!
c1_to_b0 = density_reachable(1, 0)
b0_to_c1 = density_reachable(0, 1)
# Check Transitive Multi-Hop Reach & Opposite-End Density Connectivity (P0 & P5 far apart = 4.5 >> eps=1.1!)
c1_to_b5 = density_reachable(1, 5)
both_connected_via_c1 = density_reachable(1, 0) and density_reachable(1, 5)

assert not is_core[0] and not is_core[5] and all(is_core[1:5])
assert c1_to_b0 is True and b0_to_c1 is False        # Asymmetry verified!
assert c1_to_b5 is True and both_connected_via_c1   # Opposite Border ends unite via Core P1!

print(f"Chain Cores [P1..P4]={is_core[1:5]} | Edge Borders P0={is_core[0]}, P5={is_core[5]}")
print(f"Asymmetry Check: Core P1 ~> Border P0 ({c1_to_b0}) vs Border P0 ~> P1 ({b0_to_c1})")
print(f"Opposite Tip Borders (P0 @ 0.0 & P5 @ 4.5, gap=4.1*eps) Density-Connected via Core P1? {both_connected_via_c1} | PASS")

