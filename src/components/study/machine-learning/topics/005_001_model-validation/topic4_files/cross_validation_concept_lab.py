import numpy as np

# Topic 4 Lab: Demonstrating Why Single Holdouts Fluctuate Wildly vs Stable CV
rng = np.random.default_rng(12)
N = 120
X = rng.normal(0, 1, size=(N, 4))
y = (1.5 * X[:, 0] - 1.1 * X[:, 1] + rng.normal(0, 1.0, N) > 0).astype(int)

def fit_pred(X_tr, y_tr, X_va):
    # Standardized strictly inside training fold!
    mu, sd = X_tr.mean(axis=0), X_tr.std(axis=0) + 1e-8
    Xt = np.column_stack([np.ones(len(X_tr)), (X_tr - mu) / sd])
    Xv = np.column_stack([np.ones(len(X_va)), (X_va - mu) / sd])
    w, *_ = np.linalg.lstsq(Xt, y_tr, rcond=None)
    return float(np.mean(((Xv @ w) >= 0.5).astype(int) == y_va))

if __name__ == "__main__":
    print("=" * 80)
    print("TOPIC 4 LAB: SINGLE HOLDOUT SEED LOTTERY vs ROTATING CROSS-VALIDATION")
    print("=" * 80)
    holdouts = []
    for seed in range(6):
        perm = np.random.default_rng(seed).permutation(N)
        tr_i, va_i = perm[:96], perm[96:]
        y_va = y[va_i]
        s = fit_pred(X[tr_i], y[tr_i], X[va_i])
        holdouts.append(s * 100)
        print(f"Single Holdout Split Seed {seed}: {s*100:5.1f}%  (on just n=24 val rows!)")

    # 5-Fold Rotating CV on fixed permutation
    perm = rng.permutation(N)
    folds = np.array_split(perm, 5)
    cv_scores = []
    for k in range(5):
        va_i = folds[k]
        tr_i = np.concatenate([folds[j] for j in range(5) if j != k])
        y_va = y[va_i]
        cv_scores.append(fit_pred(X[tr_i], y[tr_i], X[va_i]) * 100)

    print("-" * 80)
    print(f"Holdout Range Swing: {min(holdouts):.1f}% .. {max(holdouts):.1f}% (Span = {max(holdouts)-min(holdouts):.1f}%!)")
    print(f"5-Fold CV Summary  : {np.mean(cv_scores):.2f}% +/- {np.std(cv_scores):.2f}% across all 120 OOF rows!")
    print("=" * 80)
