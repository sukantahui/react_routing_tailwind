import numpy as np

# Topic 0 Lab: Meaning of Model Validation & Leak-Free Out-of-Sample Evaluation
rng = np.random.default_rng(42)

# Synthetic Medical Risk Classification: y depends cleanly on normalized BloodSugar & Age + noise
N = 240
sugar = rng.normal(120, 28, size=N)
age   = rng.normal(45, 14, size=N)
logit = 0.045 * (sugar - 125) + 0.055 * (age - 45) + rng.normal(0, 0.75, size=N)
y = (logit > 0).astype(int)
X = np.column_stack([sugar, age])

# Clean Stratified 70/30 Split
pos_idx = np.where(y == 1)[0]
neg_idx = np.where(y == 0)[0]
rng.shuffle(pos_idx); rng.shuffle(neg_idx)
p_cut, n_cut = int(0.7 * len(pos_idx)), int(0.7 * len(neg_idx))
tr_idx = np.concatenate([pos_idx[:p_cut], neg_idx[:n_cut]])
te_idx = np.concatenate([pos_idx[p_cut:], neg_idx[n_cut:]])

X_tr, y_tr = X[tr_idx], y[tr_idx]
X_te, y_te = X[te_idx], y[te_idx]

def knn_predict(X_ref, y_ref, X_q, k=1):
    dists = np.sqrt(((X_q[:, None, :] - X_ref[None, :, :]) ** 2).sum(axis=2))
    nn = np.argsort(dists, axis=1)[:, :k]
    return (np.mean(y_ref[nn], axis=1) >= 0.5).astype(int)

if __name__ == "__main__":
    print("=" * 80)
    print("TOPIC 0 LAB: WHY TRAINING SCORE ALONE LIES vs HELD-OUT VALIDATION")
    print("=" * 80)
    for k in [1, 7, 25]:
        tr_acc = np.mean(knn_predict(X_tr, y_tr, X_tr, k=k) == y_tr)
        te_acc = np.mean(knn_predict(X_tr, y_tr, X_te, k=k) == y_te)
        gap = (tr_acc - te_acc) * 100
        tag = "MEMORIZED!" if gap > 12 else ("SWEET SPOT" if te_acc >= 0.75 else "HIGH BIAS")
        print(f"k = {k:2d} | Train Acc: {tr_acc*100:5.1f}% | Unseen Test Acc: {te_acc*100:5.1f}% | Gap: {gap:+5.1f}%  -> {tag}")
    print("=" * 80)
