import numpy as np

# Topic 6 Lab: Demonstrating CV Advantages (Stability Comparison + Full OOF Auditing)
rng = np.random.default_rng(2026)
N = 200
X = rng.normal(0, 1, size=(N, 5))
# Nonlinear true pattern + noise
y = ((1.8 * X[:, 0] - 1.2 * X[:, 1] + 0.8 * (X[:, 2] ** 2) + rng.normal(0, 0.9, N)) > 0.6).astype(int)

def fit_predict_score(X_tr, y_tr, X_va, deg=1):
    def build(A):
        cols = [np.ones(len(A)), A]
        if deg >= 2:
            cols.append(A ** 2)
        return np.column_stack(cols)
    Phi_tr, Phi_va = build(X_tr), build(X_va)
    w, *_ = np.linalg.lstsq(Phi_tr, y_tr, rcond=None)
    return ((Phi_va @ w) >= 0.5).astype(int)

if __name__ == "__main__":
    perm = rng.permutation(N)
    folds = np.array_split(perm, 5)

    # Fair paired comparison across identical 5 folds + collect 100% OOF predictions!
    scores_d1, scores_d2 = [], []
    oof_d2 = np.zeros(N, dtype=int)

    for k in range(5):
        va_i = folds[k]
        tr_i = np.concatenate([folds[j] for j in range(5) if j != k])
        p1 = fit_predict_score(X[tr_i], y[tr_i], X[va_i], deg=1)
        p2 = fit_predict_score(X[tr_i], y[tr_i], X[va_i], deg=2)
        oof_d2[va_i] = p2
        scores_d1.append(float(np.mean(p1 == y[va_i])) * 100)
        scores_d2.append(float(np.mean(p2 == y[va_i])) * 100)

    print("=" * 84)
    print("TOPIC 6 LAB: PAIRED FOLD MODEL COMPARISON & 100% OUT-OF-FOLD DIAGNOSTIC")
    print("=" * 84)
    for k in range(5):
        print(f"Fold {k+1}: Linear = {scores_d1[k]:5.1f}%  |  Quadratic = {scores_d2[k]:5.1f}%  |  Diff = {scores_d2[k]-scores_d1[k]:+5.1f}%")
    print("-" * 84)
    print(f"Linear CV   : {np.mean(scores_d1):.2f}% +/- {np.std(scores_d1):.2f}%")
    print(f"Quadratic CV: {np.mean(scores_d2):.2f}% +/- {np.std(scores_d2):.2f}% (Beat Linear on {sum(b>a for a,b in zip(scores_d1, scores_d2))}/5 folds!)")
    print(f"Full 200-Row OOF Errors Ready to Audit: {int((oof_d2 != y).sum())} out-of-fold mistakes identified cleanly.")
    print("=" * 84)
