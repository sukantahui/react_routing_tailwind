import numpy as np

# Topic 11 Lab: End-to-End Multi-Family Model Selection Engine Using Shared 5-Fold CV & 1-SE Rule!
rng = np.random.default_rng(1122)
N = 400
# Mixed non-linear business rule + noise (Logistic vs KNN vs Pruned CART!)
cibil = rng.uniform(550, 850, size=N)
inc   = rng.uniform(20, 120, size=N)   # Thousands INR
debt  = rng.uniform(0, 60, size=N)
y_raw = (((cibil >= 685) & ((inc - 0.6 * debt) >= 35)) | (cibil >= 775)).astype(int)
y = np.where(rng.random(N) < 0.08, 1 - y_raw, y_raw)  # 8% label noise
X = np.column_stack([cibil, inc, debt])

# Step 1: Reserve 20% Sealed X_test (80 rows) cleanly upfront!
pos, neg = np.where(y == 1)[0], np.where(y == 0)[0]
rng.shuffle(pos); rng.shuffle(neg)
p_cut, n_cut = int(0.8 * len(pos)), int(0.8 * len(neg))
pool_i = np.concatenate([pos[:p_cut], neg[:n_cut]])
test_i = np.concatenate([pos[p_cut:], neg[n_cut:]])
folds = np.array_split(rng.permutation(pool_i), 5)

def run_logreg(Xtr, ytr, Xev, yev, C=1.0):
    mu, sd = Xtr.mean(0), Xtr.std(0) + 1e-8
    Ztr = np.column_stack([np.ones(len(Xtr)), (Xtr - mu) / sd])
    Zev = np.column_stack([np.ones(len(Xev)), (Xev - mu) / sd])
    w = np.zeros(4); lam = 1.0 / (C * len(Xtr))
    for _ in range(350):
        p = 1.0 / (1.0 + np.exp(-np.clip(Ztr @ w, -20, 20)))
        g = (Ztr.T @ (p - ytr)) / len(ytr); g[1:] += lam * w[1:]
        w -= 0.3 * g
    return float(np.mean(((Zev @ w) >= 0) == yev)) * 100

def run_knn(Xtr, ytr, Xev, yev, k=9):
    mu, sd = Xtr.mean(0), Xtr.std(0) + 1e-8
    A, B = (Xtr - mu) / sd, (Xev - mu) / sd
    d = np.sqrt(((B[:, None, :] - A[None, :, :]) ** 2).sum(axis=2))
    return float(np.mean((np.mean(ytr[np.argsort(d, axis=1)[:, :k]], axis=1) >= 0.5) == yev)) * 100

def gini(ym):
    if len(ym) == 0: return 0.0
    p = np.mean(ym == 1); return 1.0 - p**2 - (1 - p)**2

def fit_cart(Xm, ym, d=0, max_d=3, min_leaf=8):
    if len(np.unique(ym)) == 1 or d >= max_d or len(ym) < 2 * min_leaf:
        return {"leaf": int(np.mean(ym) >= 0.5)}
    pg, best = gini(ym), (0.0, None)
    for j in range(Xm.shape[1]):
        u = np.sort(np.unique(Xm[:, j]))
        for i in range(len(u) - 1):
            t = 0.5 * (u[i] + u[i+1]); m = Xm[:, j] <= t
            if m.sum() < min_leaf or (~m).sum() < min_leaf: continue
            wg = (m.sum()*gini(ym[m]) + (~m).sum()*gini(ym[~m])) / len(ym)
            if (pg - wg) > best[0]: best = (pg - wg, (j, t, m))
    if best[1] is None: return {"leaf": int(np.mean(ym) >= 0.5)}
    j, t, m = best[1]
    return {"j": j, "t": t, "l": fit_cart(Xm[m], ym[m], d+1, max_d, min_leaf), "r": fit_cart(Xm[~m], ym[~m], d+1, max_d, min_leaf)}

def run_cart(Xtr, ytr, Xev, yev, md=3, ml=8):
    tr = fit_cart(Xtr, ytr, max_d=md, min_leaf=ml)
    preds = []
    for r in Xev:
        c = tr
        while "leaf" not in c: c = c["l"] if r[c["j"]] <= c["t"] else c["r"]
        preds.append(c["leaf"])
    return float(np.mean(np.array(preds) == yev)) * 100

if __name__ == "__main__":
    print("=" * 88)
    print(f"TOPIC 11 WORKED EX 3: PER-FAMILY CV TUNING + 1-SE MODEL SELECTION (Pool={len(pool_i)}, Test={len(test_i)})")
    print("=" * 88)

    # Tune each family fairly inside shared 5-Fold CV!
    families = [
        ("Logistic", [("C=0.1", lambda tr,yt,ev,ye: run_logreg(tr,yt,ev,ye,0.1)), ("C=1.0", lambda tr,yt,ev,ye: run_logreg(tr,yt,ev,ye,1.0)), ("C=10", lambda tr,yt,ev,ye: run_logreg(tr,yt,ev,ye,10.0))], 1),
        ("KNN",      [("k=5", lambda tr,yt,ev,ye: run_knn(tr,yt,ev,ye,5)), ("k=11", lambda tr,yt,ev,ye: run_knn(tr,yt,ev,ye,11)), ("k=21", lambda tr,yt,ev,ye: run_knn(tr,yt,ev,ye,21))], 3),
        ("CART",     [("D=2,L=10", lambda tr,yt,ev,ye: run_cart(tr,yt,ev,ye,2,10)), ("D=3,L=10", lambda tr,yt,ev,ye: run_cart(tr,yt,ev,ye,3,10)), ("D=5,L=6", lambda tr,yt,ev,ye: run_cart(tr,yt,ev,ye,5,6))], 2)
    ]

    champions = []
    for fam, grid, simp_rank in families:
        best_lbl, best_fn, best_m, best_s = None, None, -1.0, 0.0
        for lbl, fn in grid:
            sc = [fn(X[np.concatenate([folds[j] for j in range(5) if j != k])], y[np.concatenate([folds[j] for j in range(5) if j != k])], X[folds[k]], y[folds[k]]) for k in range(5)]
            if np.mean(sc) > best_m:
                best_m, best_s, best_lbl, best_fn = float(np.mean(sc)), float(np.std(sc)), lbl, fn
        champions.append((fam, best_lbl, best_m, best_s, simp_rank, best_fn))
        print(f"Tuned {fam:8s} Best ({best_lbl:8s}) | 5-Fold CV = {best_m:5.2f}% +/- {best_s:4.2f}%")

    # Apply 1-SE Occam Rule strictly inside CV Champions!
    raw_best = max(champions, key=lambda c: c[2])
    se = raw_best[3] / np.sqrt(5.0)
    eligible = [c for c in champions if c[2] >= raw_best[2] - se]
    selected = min(eligible, key=lambda c: c[4])  # Lowest complexity rank inside [best - SE]!

    sealed_score = selected[5](X[pool_i], y[pool_i], X[test_i], y[test_i])
    print("-" * 88)
    print(f"Best Raw CV: {raw_best[0]} ({raw_best[2]:.2f}%, SE={se:.2f}%) -> Within 1-SE Zone Winner: {selected[0]} ({selected[1]})")
    print(f"FINAL REFIT ON {len(pool_i)} -> SEALED X_TEST ACCURACY (1x Certification): {sealed_score:.2f}%")
    print("=" * 88)
