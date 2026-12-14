import numpy as np

# Topic 9 Lab: Complete End-to-End 5-Fold Stratified CV + Per-Fold Scaler + Locked Test
rng = np.random.default_rng(99)
N = 350
# 3 genuine predictive features + 12 pure distractor noise features!
X = rng.normal(0, 1, size=(N, 15))
y = ((1.9 * X[:, 0] - 1.5 * X[:, 1] + 1.2 * X[:, 2] + rng.normal(0, 1.0, N)) > 0).astype(int)

# 1) Outer Locked Split: 80% Train_Pool (280), 20% Sealed Test (70)
pos, neg = np.where(y == 1)[0], np.where(y == 0)[0]
rng.shuffle(pos); rng.shuffle(neg)
p_cut, n_cut = int(0.80 * len(pos)), int(0.80 * len(neg))
pool_i = np.concatenate([pos[:p_cut], neg[:n_cut]])
test_i = np.concatenate([pos[p_cut:], neg[n_cut:]])

def make_stratified_5folds(idx_pool, y_all, seed=42):
    r = np.random.default_rng(seed)
    c0 = idx_pool[y_all[idx_pool] == 0]; r.shuffle(c0)
    c1 = idx_pool[y_all[idx_pool] == 1]; r.shuffle(c1)
    s0, s1 = np.array_split(c0, 5), np.array_split(c1, 5)
    return [np.concatenate([s0[k], s1[k]]) for k in range(5)]

def train_and_eval_fold(X_tr, y_tr, X_ev, y_ev, lam, steps=350, lr=0.25):
    # Fold-isolated Z-scaling cleanly!
    mu, sd = X_tr.mean(axis=0), X_tr.std(axis=0) + 1e-8
    Z_tr = np.column_stack([np.ones(len(X_tr)), (X_tr - mu) / sd])
    Z_ev = np.column_stack([np.ones(len(X_ev)), (X_ev - mu) / sd])
    w = np.zeros(Z_tr.shape[1])
    for _ in range(steps):
        p = 1.0 / (1.0 + np.exp(-np.clip(Z_tr @ w, -20, 20)))
        g = (Z_tr.T @ (p - y_tr)) / len(y_tr)
        g[1:] += lam * w[1:]
        w -= lr * g
    pred = ((Z_ev @ w) >= 0.0).astype(int)
    return float(np.mean(pred == y_ev)) * 100

if __name__ == "__main__":
    folds = make_stratified_5folds(pool_i, y, seed=42)
    print("=" * 84)
    print(f"TOPIC 9 WORKED EX 2: 5-FOLD STRATIFIED CV TUNING (Pool={len(pool_i)}, Locked Test={len(test_i)})")
    print("=" * 84)
    best_lam, best_cv = None, -1.0
    for lam in [0.0, 0.01, 0.1, 0.5, 2.0, 10.0]:
        fold_accs = []
        for k in range(5):
            va_k = folds[k]
            tr_k = np.concatenate([folds[j] for j in range(5) if j != k])
            fold_accs.append(train_and_eval_fold(X[tr_k], y[tr_k], X[va_k], y[va_k], lam=lam))
        m_cv, s_cv = float(np.mean(fold_accs)), float(np.std(fold_accs))
        print(f"L2 lam = {lam:5.2f} | Fold Accs: {[round(v,1) for v in fold_accs]} | CV = {m_cv:5.2f}% +/- {s_cv:4.2f}%")
        if m_cv > best_cv:
            best_cv, best_lam = m_cv, lam

    # Final single-shot Refit on all 280 Pool rows -> Score Sealed Test ONCE!
    sealed_test_acc = train_and_eval_fold(X[pool_i], y[pool_i], X[test_i], y[test_i], lam=best_lam)
    print("-" * 84)
    print(f"Selected Penalty Strictly via 5-Fold CV: lam = {best_lam} (CV = {best_cv:.2f}%)")
    print(f"FINAL REFIT ON ALL {len(pool_i)} -> SEALED X_TEST ACCURACY: {sealed_test_acc:.2f}%")
    print("=" * 84)
