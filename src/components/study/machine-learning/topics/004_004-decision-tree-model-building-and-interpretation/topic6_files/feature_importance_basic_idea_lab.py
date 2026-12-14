import numpy as np

# Topic 6 Lab: MDI Training Gini Importance vs Held-Out Test Permutation Importance!
rng = np.random.default_rng(7)
# True signal: y = 1 iff f0 >= 50 (strong!) and f1 >= 50 (helper). f2 = Pure Uniform Noise Float!
def make_cohort(n):
    f0 = rng.uniform(0, 100, n)
    f1 = rng.uniform(0, 100, n)
    f2_noise = rng.uniform(0, 1000, n)  # High-cardinality continuous junk!
    y = ((f0 >= 50) & (f1 >= 45)).astype(int)
    return np.column_stack([f0, f1, f2_noise]), y

X_tr, y_tr = make_cohort(90)
X_te, y_te = make_cohort(250)
names = ["Signal_A (f0)", "Helper_B (f1)", "Noise_Float (f2)"]

def gini(y):
    if len(y) == 0: return 0.0
    p = np.mean(y == 1)
    return 1.0 - p**2 - (1 - p)**2

def build_with_mdi(X, y, n_tot, gains, d=0, max_d=7):
    if len(np.unique(y)) == 1 or len(y) < 4 or d >= max_d:
        return {"leaf": int(np.mean(y) >= 0.5)}
    pg, best = gini(y), (0.0, None)
    for j in range(X.shape[1]):
        u = np.sort(np.unique(X[:, j]))
        for i in range(len(u) - 1):
            t = 0.5 * (u[i] + u[i+1])
            m = X[:, j] <= t
            wg = (m.sum()*gini(y[m]) + (~m).sum()*gini(y[~m])) / len(y)
            if (pg - wg) > best[0]: best = (pg - wg, (j, t, m))
    if best[1] is None or best[0] <= 0:
        return {"leaf": int(np.mean(y) >= 0.5)}
    j, t, m = best[1]
    gains[j] += (len(y) / n_tot) * best[0]  # Exact Weighted MDI contribution!
    return {"j": j, "t": t, "l": build_with_mdi(X[m], y[m], n_tot, gains, d+1, max_d), "r": build_with_mdi(X[~m], y[~m], n_tot, gains, d+1, max_d)}

def pred(node, X):
    out = []
    for row in X:
        c = node
        while "leaf" not in c: c = c["l"] if row[c["j"]] <= c["t"] else c["r"]
        out.append(c["leaf"])
    return np.array(out)

if __name__ == "__main__":
    raw_mdi = np.zeros(3)
    tree = build_with_mdi(X_tr, y_tr, len(y_tr), raw_mdi, max_d=6)
    mdi_norm = raw_mdi / raw_mdi.sum()
    base_test_acc = float(np.mean(pred(tree, X_te) == y_te))

    print("=" * 84)
    print(f"TOPIC 6 LAB: TRAIN MDI vs TEST PERMUTATION IMPORTANCE (Base Test Acc={base_test_acc:.1%})")
    print("=" * 84)
    for j, nm in enumerate(names):
        drops = []
        for _ in range(15):
            Xp = X_te.copy()
            rng.shuffle(Xp[:, j])
            drops.append(base_test_acc - float(np.mean(pred(tree, Xp) == y_te)))
        print(f"{nm:18s} | Train MDI={mdi_norm[j]:.3f} | Test Perm Drop={np.mean(drops):+.3f}")
    print("=" * 84)
