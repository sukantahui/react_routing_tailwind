import numpy as np

# Topic 5 Lab: Proving Pre-Split Feature Selection Bias on 100% Pure Random Noise vs Clean Inside-CV Selection!
rng = np.random.default_rng(505)
n, p_noise = 200, 600
X_noise = rng.normal(0, 1, (n, p_noise))  # Pure 100% independent noise! True accuracy MUST be ~50%!
y_rand = rng.binomial(1, 0.5, n)

def top_k_corr_idx(Xm, ym, k=10):
    corrs = np.abs([np.corrcoef(Xm[:, j], ym)[0, 1] for j in range(Xm.shape[1])])
    return np.argsort(-corrs)[:k]

def cv_mean_acc(select_inside_fold=False):
    folds = np.array_split(np.arange(n), 5)
    accs = []
    # Broken Global Peek if False!
    global_cols = top_k_corr_idx(X_noise, y_rand, k=10) if not select_inside_fold else None
    for k in range(5):
        va = folds[k]; tr = np.setdiff1d(np.arange(n), va)
        cols = top_k_corr_idx(X_noise[tr], y_rand[tr], k=10) if select_inside_fold else global_cols
        Xtr, Xva = X_noise[tr][:, cols], X_noise[va][:, cols]
        # Simple Ridge-Logistic / Mean direction classifier cleanly
        w, b = np.zeros(len(cols)), 0.0
        for _ in range(150):
            p = 1.0 / (1.0 + np.exp(-(Xtr @ w + b)))
            w -= 0.2 * ((Xtr.T @ (p - y_rand[tr])) / len(tr) + 0.1 * w)
            b -= 0.2 * np.mean(p - y_rand[tr])
        pred = (1.0 / (1.0 + np.exp(-(Xva @ w + b))) >= 0.50).astype(int)
        accs.append(float(np.mean(pred == y_rand[va])))
    return float(np.mean(accs))

leaky_acc = cv_mean_acc(select_inside_fold=False)
honest_acc = cv_mean_acc(select_inside_fold=True)

assert leaky_acc > 0.65          # Fake 70%+ phantom accuracy on PURE RANDOM NOISE!!
assert abs(honest_acc - 0.50) < 0.12  # Clean CV stays honest near 50% coin flip!

print(f"Pure Random Noise Dataset ({n} rows x {p_noise} random cols, True Signal = 50%):")
print(f"  BROKEN Pre-Split SelectKBest CV Accuracy = {leaky_acc:.1%} (FAKE LEAKAGE ILLUSION!)")
print(f"  HONEST Inside-Fold Pipeline CV Accuracy  = {honest_acc:.1%} (TRUTHFUL COIN FLIP!) | PASS")

