import numpy as np

# Topic 1 Lab: Exposing the 94% Accuracy Mirage Using Tier-0 Dummy & Tier-1 Baselines!
rng = np.random.default_rng(202)
N = 500
# Skewed 94% Safe / 6% Rare Failure Dataset!
X = rng.normal(0, 1, size=(N, 3))
score = 1.6 * X[:, 0] - 1.2 * X[:, 1] + rng.normal(0, 0.7, N)
# Top ~6% flagged positive failure (threshold shifted sharply)
y = (score > np.percentile(score, 94)).astype(int)

X_tr, y_tr, X_te, y_te = X[:350], y[:350], X[350:], y[350:]

def metrics(y_true, y_pred):
    acc = float(np.mean(y_pred == y_true)) * 100
    tp = int(((y_pred == 1) & (y_true == 1)).sum())
    fp = int(((y_pred == 1) & (y_true == 0)).sum())
    fn = int(((y_pred == 0) & (y_true == 1)).sum())
    prec = tp / (tp + fp) if (tp + fp) else 0.0
    rec  = tp / (tp + fn) if (tp + fn) else 0.0
    f1   = (2 * prec * rec / (prec + rec)) if (prec + rec) else 0.0
    return acc, prec, rec, f1

if __name__ == "__main__":
    # 1) Tier-0 Dummy Majority Baseline (Predicts 0 ALWAYS!)
    maj = int(np.mean(y_tr) >= 0.5)
    dummy_pred = np.full_like(y_te, maj)

    # 2) Tier-1 Simple Weighted Logistic Baseline with Balanced Threshold
    Xb_tr = np.column_stack([np.ones(len(X_tr)), X_tr])
    Xb_te = np.column_stack([np.ones(len(X_te)), X_te])
    w = np.zeros(4)
    pos_w = np.where(y_tr == 1, 10.0, 1.0)  # Upweight minority class cleanly!
    for _ in range(500):
        p = 1.0 / (1.0 + np.exp(-np.clip(Xb_tr @ w, -20, 20)))
        w -= 0.15 * (Xb_tr.T @ (pos_w * (p - y_tr))) / pos_w.sum()
    t1_pred = (1.0 / (1.0 + np.exp(-np.clip(Xb_te @ w, -20, 20))) >= 0.55).astype(int)

    print("=" * 84)
    print(f"TOPIC 1 LAB: BASELINE REALITY CHECK ON SKEWED {y_te.mean()*100:.1f}% POSITIVE TEST DATA (n={len(y_te)})")
    print("=" * 84)
    for name, pr in [("Tier 0: Dummy Majority Baseline", dummy_pred), ("Tier 1: Weighted Logistic Baseline", t1_pred)]:
        acc, prec, rec, f1 = metrics(y_te, pr)
        print(f"{name:36s} | Acc: {acc:5.1f}% | Prec: {prec:.2f} | Rec: {rec:.2f} | F1: {f1:.2f}")
    print("=" * 84)
