import numpy as np

# Topic 5 Lab: Fair 4-Classifier Benchmark (Dummy, Scaled Logistic, Gaussian NB, Scaled KNN) on Skewed Data!
rng = np.random.default_rng(555)
N = 400
# 18% Positive Skewed Dataset with non-linear + linear mix!
X = rng.normal(0, 1, size=(N, 3))
logits = 1.7 * X[:, 0] - 1.3 * X[:, 1] + 0.65 * (X[:, 2] ** 2) - 1.55 + rng.normal(0, 0.55, N)
y = (logits > 0).astype(int)

X_tr, y_tr, X_te, y_te = X[:280], y[:280], X[280:], y[280:]
mu, sd = X_tr.mean(axis=0), X_tr.std(axis=0) + 1e-8
Z_tr, Z_te = (X_tr - mu) / sd, (X_te - mu) / sd

def eval_probs(y_t, probs, cutoff=0.5):
    p = np.clip(probs, 1e-9, 1 - 1e-9)
    logloss = float(-np.mean(y_t * np.log(p) + (1 - y_t) * np.log(1 - p)))
    pred = (p >= cutoff).astype(int)
    acc = float(np.mean(pred == y_t)) * 100
    tp = int(((pred == 1) & (y_t == 1)).sum()); fp = int(((pred == 1) & (y_t == 0)).sum()); fn = int(((pred == 0) & (y_t == 1)).sum())
    prec = tp / (tp + fp) if (tp + fp) else 0.0; rec = tp / (tp + fn) if (tp + fn) else 0.0
    f1 = (2 * prec * rec / (prec + rec)) if (prec + rec) else 0.0
    return acc, f1, logloss

if __name__ == "__main__":
    # 1) Dummy Prior Baseline
    p_dum = np.full(len(y_te), float(y_tr.mean()))

    # 2) Scaled Logistic Regression (Minimizes Cross-Entropy directly!)
    Xb_tr = np.column_stack([np.ones(len(Z_tr)), Z_tr]); Xb_te = np.column_stack([np.ones(len(Z_te)), Z_te])
    w = np.zeros(4)
    for _ in range(500):
        pr = 1.0 / (1.0 + np.exp(-np.clip(Xb_tr @ w, -20, 20)))
        g = (Xb_tr.T @ (pr - y_tr)) / len(y_tr); g[1:] += 0.02 * w[1:]
        w -= 0.25 * g
    p_lr = 1.0 / (1.0 + np.exp(-np.clip(Xb_te @ w, -20, 20)))

    # 3) Gaussian Naive Bayes (Independent Gaussian feature densities)
    p1 = float(y_tr.mean()); m0, s0 = Z_tr[y_tr == 0].mean(0), Z_tr[y_tr == 0].std(0) + 1e-4; m1, s1 = Z_tr[y_tr == 1].mean(0), Z_tr[y_tr == 1].std(0) + 1e-4
    ll0 = np.log(1 - p1) - 0.5 * np.sum(np.log(2 * np.pi * s0**2) + ((Z_te - m0) / s0)**2, axis=1)
    ll1 = np.log(p1)     - 0.5 * np.sum(np.log(2 * np.pi * s1**2) + ((Z_te - m1) / s1)**2, axis=1)
    mx = np.maximum(ll0, ll1)
    p_nb = np.exp(ll1 - mx) / (np.exp(ll0 - mx) + np.exp(ll1 - mx))

    # 4) Scaled KNN (k=11 captures curved x2^2 pocket!)
    d = np.sqrt(((Z_te[:, None, :] - Z_tr[None, :, :]) ** 2).sum(axis=2))
    p_knn = np.mean(y_tr[np.argsort(d, axis=1)[:, :11]], axis=1)

    print("=" * 88)
    print(f"TOPIC 5 LAB: MULTI-CLASSIFIER COMPARISON ({y_te.mean()*100:.1f}% Pos | Cutoff=0.35 tuned vs Log-Loss!)")
    print("=" * 88)
    for name, probs in [("Dummy Prior", p_dum), ("Logistic Regression (L2)", p_lr), ("Gaussian Naive Bayes", p_nb), ("Scaled KNN (k=11)", p_knn)]:
        acc, f1, ll = eval_probs(y_te, probs, cutoff=0.35)
        print(f"{name:26s} | Acc@0.35: {acc:5.1f}% | F1@0.35: {f1:.3f} | Test Log-Loss: {ll:.3f}")
    print("=" * 88)
