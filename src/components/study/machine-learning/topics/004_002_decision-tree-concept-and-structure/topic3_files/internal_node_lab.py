import numpy as np

# Demonstrating Conditional Internal Node Selection & Binary Leaf Identity (Leaves = Splits + 1)
# Suppose Root already passed Attendance >= 75% (29 students remain -> 22 PASS, 7 FAIL)
# Features inside subgroup: [MockScore%, LabsDone]
sub_X = np.array([
    [35, 3], [40, 4], [42, 2], [44, 5], [46, 3], [48, 4],  # Mock < 50 & Labs < 6 -> 6 FAIL
    [45, 7], [47, 8], [41, 6], [49, 9],                    # Mock < 50 & Labs >= 6 -> 4 PASS (rescued!)
    [55, 3], [62, 4], [70, 5], [78, 4], [88, 9], [92, 10], # Mock >= 50 -> PASS
    [60, 4], [65, 3], [74, 5], [81, 4], [52, 3]            # Mock >= 50 (Labs mixed so Mock wins D1 cleanly!)
], dtype=float)
sub_y = np.array([0,0,0,0,0,0,  1,1,1,1,  1,1,1,1,1,1,  1,1,1,1, 1])

def gini(arr):
    if len(arr) == 0: return 0.0
    p1 = np.mean(arr == 1)
    return 1.0 - p1**2 - (1.0 - p1)**2

def best_local_split(X_sub, y_sub):
    p_g = gini(y_sub)
    best = (-1.0, None, None)
    for j, nm in enumerate(["MockScore", "LabsDone"]):
        u = np.sort(np.unique(X_sub[:, j]))
        for i in range(len(u) - 1):
            t = 0.5 * (u[i] + u[i+1])
            m = X_sub[:, j] <= t
            wg = (m.sum()*gini(y_sub[m]) + (~m).sum()*gini(y_sub[~m])) / len(y_sub)
            if (p_g - wg) > best[0]:
                best = (p_g - wg, nm, t)
    return best

if __name__ == "__main__":
    print("=" * 78)
    print("TOPIC 3 LAB: INTERNAL NODE CONDITIONAL SUBGROUP SPLITTING")
    print("=" * 78)
    g1, f1, t1 = best_local_split(sub_X, sub_y)
    print(f"Internal Node 1 (Depth 1, n={len(sub_y)}): Best = [{f1} <= {t1:.1f}] (Gain=+{g1:.4f})")
    # Route MockScore < 50 down right/false subgroup -> Check Depth 2 Internal Node!
    low_mock = sub_X[:, 0] < t1
    g2, f2, t2 = best_local_split(sub_X[low_mock], sub_y[low_mock])
    print(f"Internal Node 2 (Depth 2, n={low_mock.sum()}): Best = [{f2} <= {t2:.1f}] (Gain=+{g2:.4f})")
    print(f"\nBinary Node Check: 1 Root + 2 Internal (= 3 split nodes) => 3 + 1 = 4 Leaves exact!")
    print("=" * 78)

