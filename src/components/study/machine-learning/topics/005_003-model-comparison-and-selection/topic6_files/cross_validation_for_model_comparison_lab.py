import numpy as np

# Topic 6 Lab: Paired Shared-Fold Model Comparison + Nadeau-Bengio Statistical Check + Nested CV!
rng = np.random.default_rng(666)
N = 250
X = rng.normal(0, 1, size=(N, 6))
# Moderately quadratic problem: Linear misses x0^2 term; Poly-2 Ridge captures it!
y = (1.6 * X[:, 0] - 1.3 * X[:, 1] + 0.85 * (X[:, 0] ** 2) + rng.normal(0, 0.85, N) > 0.5).astype(int)

folds = np.array_split(rng.permutation(N), 5)

def fit_logreg(Xtr, ytr, Xva, yva, lam=0.1, poly2=False):
    def phi(A):
        cols = [np.ones(len(A)), A]
        if poly2: cols.append(A ** 2)
        return np.column_stack(cols)
    Ptr, Pva = phi(Xtr), phi(Xva)
    w = np.zeros(Ptr.shape[1])
    for _ in range(350):
        p = 1.0 / (1.0 + np.exp(-np.clip(Ptr @ w, -20, 20)))
        g = (Ptr.T @ (p - ytr)) / len(ytr); g[1:] += lam * w[1:]
        w -= 0.25 * g
    return float(np.mean(((Pva @ w) >= 0) == yva)) * 100

if __name__ == "__main__":
    print("=" * 88)
    print("TOPIC 6 LAB: PAIRED 5-FOLD MODEL COMPARISON & NADEAU-BENGIO SIGNIFICANCE CHECK")
    print("=" * 88)
    scores_lin, scores_poly = [], []
    for k in range(5):
        va_k = folds[k]; tr_k = np.concatenate([folds[j] for j in range(5) if j != k])
        s_a = fit_logreg(X[tr_k], y[tr_k], X[va_k], y[va_k], lam=0.1, poly2=False)
        s_b = fit_logreg(X[tr_k], y[tr_k], X[va_k], y[va_k], lam=0.2, poly2=True)
        scores_lin.append(s_a); scores_poly.append(s_b)
        print(f"Shared Fold {k+1} | Linear: {s_a:5.1f}%  |  Poly-2 Ridge: {s_b:5.1f}%  |  Paired Diff (B-A): {s_b - s_a:+5.1f}%")

    diffs = np.array(scores_poly) - np.array(scores_lin)
    d_bar = float(np.mean(diffs))
    s_d2  = float(np.var(diffs, ddof=1)) + 1e-9
    # Nadeau-Bengio corrected t (K=5 -> n_val/n_train = 1/4 = 0.25)
    t_nb = d_bar / np.sqrt((1.0 / 5.0 + 0.25) * s_d2)
    print("-" * 88)
    print(f"Linear Mean: {np.mean(scores_lin):.2f}% +/- {np.std(scores_lin):.2f}%  |  Poly-2 Mean: {np.mean(scores_poly):.2f}% +/- {np.std(scores_poly):.2f}%")
    print(f"Mean Paired Lift: {d_bar:+.2f}% (Won {int((diffs > 0).sum())}/5 folds) | Corrected Nadeau-Bengio t = {t_nb:.2f}")
    print("=" * 88)
