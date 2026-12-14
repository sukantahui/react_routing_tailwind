import numpy as np

# Worked Example 1: Student Pass/Fail Tree Built From Scratch Using Exact Gini Gain
# Features: [Attendance%, MockScore%, LabsDone] -> Label: 1=PASS, 0=FAIL
X_tr = np.array([
    [52, 60, 5], [60, 72, 6], [68, 42, 4], [71, 55, 7],   # Att < 75 -> FAIL (4)
    [83, 47, 3],                                           # Att>=75, Mock<50, Labs<6 -> FAIL (1)
    [79, 44, 7], [82, 46, 8],                              # Att>=75, Mock<50, Labs>=6 -> PASS (2)
    [76, 65, 6], [84, 72, 7], [88, 86, 9], [92, 91, 10], [80, 58, 5] # Att>=75, Mock>=50 -> PASS (5)
], dtype=float)
y_tr = np.array([0,0,0,0, 0, 1,1, 1,1,1,1,1])
feats = ["Attendance", "MockScore", "LabsDone"]

def gini(y):
    if len(y) == 0: return 0.0
    p = np.mean(y == 1)
    return 1.0 - p**2 - (1 - p)**2

def build(X, y, depth=0, max_d=3):
    if len(np.unique(y)) == 1 or depth >= max_d:
        p1 = float(np.mean(y == 1))
        return {"leaf": "PASS" if p1 >= 0.5 else "FAIL", "counts": [int((y==0).sum()), int((y==1).sum())]}
    pg = gini(y)
    best = (0.0, None)
    for j in range(X.shape[1]):
        u = np.sort(np.unique(X[:, j]))
        for i in range(len(u) - 1):
            t = 0.5 * (u[i] + u[i+1])
            m = X[:, j] <= t
            wg = (m.sum()*gini(y[m]) + (~m).sum()*gini(y[~m])) / len(y)
            if (pg - wg) > best[0]:
                best = (pg - wg, (j, t, m))
    j, t, m = best[1]
    return {"feat": feats[j], "j": j, "t": t, "gain": best[0],
            "left": build(X[m], y[m], depth+1, max_d),
            "right": build(X[~m], y[~m], depth+1, max_d)}

def print_tree(node, pad=""):
    if "leaf" in node:
        print(f"{pad}-> LEAF: {node['leaf']} (FAIL/PASS counts={node['counts']})")
        return
    print(f"{pad}[{node['feat']} <= {node['t']:.1f}] (Gain=+{node['gain']:.4f})")
    print(f"{pad}  |-- TRUE :")
    print_tree(node["left"], pad + "  |   ")
    print(f"{pad}  |-- FALSE:")
    print_tree(node["right"], pad + "      ")

def trace_pred(node, row):
    if "leaf" in node: return node["leaf"]
    return trace_pred(node["left"] if row[node["j"]] <= node["t"] else node["right"], row)

if __name__ == "__main__":
    print("=" * 80)
    print("TOPIC 13 LAB: WORKED EXAMPLE 1 - STUDENT PASS/FAIL DECISION TREE")
    print("=" * 80)
    dt = build(X_tr, y_tr, max_d=3)
    print_tree(dt)
    unseen = [("Sachin", [86, 74, 8]), ("Abhronila", [81, 45, 7]), ("Rohan", [65, 82, 9])]
    print("\nUnseen Student Predictions:")
    for nm, vec in unseen:
        print(f"  {nm:10s} {vec} => {trace_pred(dt, vec)}")
    print("=" * 80)

