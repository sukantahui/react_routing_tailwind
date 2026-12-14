import numpy as np

# Worked Example 3: Multi-Class (3-Class) Product Classification Tree
# Features: [UnitPrice_INR, WarrantyMonths] -> y: 0=BudgetImpulse, 1=MidCore, 2=PremiumFlagship
X_sku = np.array([
    [180,  3], [290,  6], [450,  6], [720,  6],    # 0: Budget Impulse
    [1800, 12], [3200, 12], [5400, 12], [7900, 18], # 1: Mid Core
    [24000, 24], [38000, 24], [52000, 36], [68000, 36], # 2: Premium Flagship
    [950, 24]                                      # Edge case: Compact Pro Gear (Mid Core via 24m warranty!)
], dtype=float)
y_sku = np.array([0,0,0,0, 1,1,1,1, 2,2,2,2, 1])
names_cls = ["Budget Impulse", "Mid Core", "Premium Flagship"]
feats = ["UnitPrice_INR", "WarrantyMonths"]

def multiclass_gini(y):
    if len(y) == 0: return 0.0
    _, counts = np.unique(y, return_counts=True)
    p = counts / len(y)
    return float(1.0 - np.sum(p ** 2))

def build_mc(X, y, depth=0, max_d=3):
    if len(np.unique(y)) == 1 or depth >= max_d:
        vals, cnts = np.unique(y, return_counts=True)
        maj = int(vals[np.argmax(cnts)])
        return {"leaf": maj, "n": len(y)}
    pg, best = multiclass_gini(y), (0.0, None)
    for j in range(X.shape[1]):
        u = np.sort(np.unique(X[:, j]))
        for i in range(len(u) - 1):
            t = 0.5 * (u[i] + u[i+1])
            m = X[:, j] <= t
            wg = (m.sum()*multiclass_gini(y[m]) + (~m).sum()*multiclass_gini(y[~m])) / len(y)
            if (pg - wg) > best[0]:
                best = (pg - wg, (j, t, m))
    if best[1] is None:
        vals, cnts = np.unique(y, return_counts=True)
        return {"leaf": int(vals[np.argmax(cnts)]), "n": len(y)}
    j, t, m = best[1]
    return {"feat": feats[j], "j": j, "t": t, "gain": best[0],
            "left": build_mc(X[m], y[m], depth+1, max_d),
            "right": build_mc(X[~m], y[~m], depth+1, max_d)}

def predict_mc(node, row):
    if "leaf" in node: return names_cls[node["leaf"]]
    return predict_mc(node["left"] if row[node["j"]] <= node["t"] else node["right"], row)

if __name__ == "__main__":
    print("=" * 82)
    print("TOPIC 15 LAB: WORKED EX 3 - 3-CLASS PRODUCT TREE (MULTI-CLASS GINI)")
    print("=" * 82)
    print(f"Root Multi-Class Gini (4 Budget, 5 Mid, 4 Flagship) = {multiclass_gini(y_sku):.4f} (vs 0.50 binary max!)")
    dt = build_mc(X_sku, y_sku)
    print(f"Root Split: [{dt['feat']} <= {dt['t']:,.1f}] (Gain=+{dt['gain']:.4f})\n")
    unseen_skus = [
        ("USB Cable",       [250, 3]),
        ("Mech Keyboard",   [3400, 12]),
        ("Studio Adapter",  [1100, 24]),
        ("4K OLED Display", [48000, 36]),
    ]
    for nm, vec in unseen_skus:
        print(f"  {nm:16s} {vec} => {predict_mc(dt, vec)}")
    print("=" * 82)

