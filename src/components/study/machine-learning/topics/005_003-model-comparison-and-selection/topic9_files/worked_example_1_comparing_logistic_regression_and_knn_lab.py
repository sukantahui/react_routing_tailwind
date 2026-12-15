import numpy as np
import time

# Topic 9 Lab: Complete Comparison — Logistic Regression (L2) vs Scaled KNN vs Broken Unscaled KNN!
rng = np.random.default_rng(919)
N = 400
# Realistic Features with 1000x Scale Difference + Curved Nonlinear Boundary!
fee_inr = rng.uniform(300, 4500, size=N)       # Wide INR spread
calls   = rng.uniform(0, 8, size=N)            # Tiny 0..8 count!
tenure  = rng.uniform(1, 60, size=N)           # 1..60 months

# Normalized underlying risk (nonlinear quadratic calls effect + linear tenure!)
zf = (fee_inr - 2400) / 1200.0
zc = (calls - 4.0) / 2.3
zt = (tenure - 30.0) / 17.0
y = ((1.2 * zf + 1.5 * (zc ** 2) - 1.4 * zt + rng.normal(0, 0.45, N)) > 0.6).astype(int)
X = np.column_stack([fee_inr, calls, tenure])

pool_i, test_i = np.arange(300), np.arange(300, 400)
folds = np.array_split(pool_i, 5)

def fit_eval_logreg(Xtr, ytr, Xva, yva, C=1.0):
    mu, sd = Xtr.mean(0), Xtr.std(0) + 1e-8
    Ztr = np.column_stack([np.ones(len(Xtr)), (Xtr - mu) / sd])
    Zva = np.column_stack([np.ones(len(Xva)), (Xva - mu) / sd])
    w = np.zeros(Ztr.shape[1]); lam = 1.0 / (C * len(Xtr))
    for _ in range(400):
        p = 1.0 / (1.0 + np.exp(-np.clip(Ztr @ w, -20, 20)))
        g = (Ztr.T @ (p - ytr)) / len(ytr); g[1:] += lam * w[1:]
        w -= 0.3 * g
    t0 = time.perf_counter()
    p_va = 1.0 / (1.0 + np.exp(-np.clip(Zva @ w, -20, 20)))
    ms = (time.perf_counter() - t0) * 1000.0
    p_clip = np.clip(p_va, 1e-9, 1 - 1e-9)
    ll = float(-np.mean(yva * np.log(p_clip) + (1 - yva) * np.log(1 - p_clip)))
    acc = float(np.mean((p_va >= 0.5) == yva)) * 100
    return acc, ll, ms

def eval_knn(Xtr, ytr, Xva, yva, k=9, scale=True):
    if scale:
        mu, sd = Xtr.mean(0), Xtr.std(0) + 1e-8
        A, B = (Xtr - mu) / sd, (Xva - mu) / sd
    else:
        A, B = Xtr, Xva
    t0 = time.perf_counter()
    d = np.sqrt(((B[:, None, :] - A[None, :, :]) ** 2).sum(axis=2))
    p_va = np.mean(ytr[np.argsort(d, axis=1)[:, :k]], axis=1)
    ms = (time.perf_counter() - t0) * 1000.0
    p_clip = np.clip(p_va, 1e-9, 1 - 1e-9)
    ll = float(-np.mean(yva * np.log(p_clip) + (1 - yva) * np.log(1 - p_clip)))
    acc = float(np.mean((p_va >= 0.5) == yva)) * 100
    return acc, ll, ms

if __name__ == "__main__":
    print("=" * 88)
    print("TOPIC 9 WORKED EX 1: LOGISTIC vs SCALED KNN vs UNSCALED KNN TRAP (5-FOLD CV + TEST)")
    print("=" * 88)
    specs = [
        ("0) Unscaled KNN (k=9) [TRAP!]", lambda Xtr, ytr, Xva, yva: eval_knn(Xtr, ytr, Xva, yva, k=9, scale=False)),
        ("1) Scaled Logistic (C=1.0)",    lambda Xtr, ytr, Xva, yva: fit_eval_logreg(Xtr, ytr, Xva, yva, C=1.0)),
        ("2) Scaled KNN (k=9)",           lambda Xtr, ytr, Xva, yva: eval_knn(Xtr, ytr, Xva, yva, k=9, scale=True)),
        ("3) Scaled KNN (k=15)",          lambda Xtr, ytr, Xva, yva: eval_knn(Xtr, ytr, Xva, yva, k=15, scale=True))
    ]
    for name, fn in specs:
        accs, lls, mss = [], [], []
        for k in range(5):
            va_k = folds[k]; tr_k = np.concatenate([folds[j] for j in range(5) if j != k])
            a, l, m = fn(X[tr_k], y[tr_k], X[va_k], y[va_k])
            accs.append(a); lls.append(l); mss.append(m)
        print(f"{name:30s} | CV Acc: {np.mean(accs):5.1f}% +/- {np.std(accs):4.2f}% | LogLoss: {np.mean(lls):.3f} | Infer: {np.mean(mss):.3f} ms")
    a_t, l_t, _ = eval_knn(X[pool_i], y[pool_i], X[test_i], y[test_i], k=9, scale=True)
    print("-" * 88)
    print(f"SEALED X_TEST CHECK (Curved Winner Scaled KNN k=9, n={len(test_i)}): Test Acc={a_t:.1f}% | LogLoss={l_t:.3f}")
    print("=" * 88)
