import numpy as np

# Topic 12 Lab (Worked Example 1): Exact 8-Point Core / Border / Noise Adjacency Matrix Verification!
pts = np.array([
    [1.0, 1.0], [2.0, 1.0], [1.0, 2.0], [2.1, 2.0],  # P1..P4 (All 4 mutual dist <= 1.49 <= 1.5 -> Core count >= 4!)
    [3.5, 2.5],                                      # P5 (Border: {P4, P5, P6} = 3 < MinPts=4, touches Core P4 at 1.49 <= 1.5!)
    [4.6, 2.9],                                      # P6 (Noise: {P5, P6} = 2 < 4, touches ONLY Border P5 at 1.17 -> NOISE -1!)
    [7.0, 1.0], [7.8, 1.4]                           # P7..P8 (Isolated pair < MinPts=4 -> BOTH NOISE -1!)
])
names = [f"P{i+1}" for i in range(8)]
eps, min_pts = 1.5, 4

D2 = np.sum((pts[:, None, :] - pts[None, :, :]) ** 2, axis=2)  # Squared distance shortcut!
M = (D2 <= eps ** 2).astype(int)
counts = M.sum(axis=1)
is_core = counts >= min_pts

roles = []
for i in range(len(pts)):
    if is_core[i]:
        roles.append("CORE")
    elif np.any(M[i, is_core] == 1):
        roles.append("BORDER")
    else:
        roles.append("NOISE")

assert roles == ["CORE", "CORE", "CORE", "CORE", "BORDER", "NOISE", "NOISE", "NOISE"]

print(f"8x8 Boolean Adjacency Matrix (dx^2 + dy^2 <= {eps**2:.2f}):")
print("     " + " ".join(f"{nm:>3s}" for nm in names) + " | Sum | Role")
for i in range(8):
    row_str = " ".join(f"{M[i, j]:3d}" for j in range(8))
    print(f"  {names[i]} {row_str} | {counts[i]:3d} | {roles[i]}")
print("Verified: P5=BORDER (via Core P4) yet P6=NOISE (touches ONLY Border P5!) & P7/P8=NOISE | PASS")

