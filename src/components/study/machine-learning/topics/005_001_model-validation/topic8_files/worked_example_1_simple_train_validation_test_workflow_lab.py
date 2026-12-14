import numpy as np

# Topic 8 Lab: Complete End-to-End 60/20/20 Train-Validation-Test Workflow (Zero sklearn needed!)
rng = np.random.default_rng(42)
N = 500
glucose = rng.normal(128, 32, size=N)
bmi     = rng.normal(28, 5.5, size=N)
age     = rng.normal(44, 13, size=N)
logit = 0.045 * (glucose - 130) + 0.14 * (bmi - 28) + 0.04 * (age - 44) + rng.normal(0, 0.85, N)
y = (logit > 0).astype(int)
X = np.column_stack([glucose, bmi, age])

# Phase 1: Stratified Split (20% Sealed Test -> then 25% of 80% = 20% Val, 60% Train)
pos, neg = np.where(y == 1)[0], np.where(y == 0)[0]
rng.shuffle(pos); rng.shuffle(neg)
def cut3(arr):
    n_te, n_va = int(0.20 * len(arr)), int(0.20 * len(arr))
    return arr[n_te+n_va:], arr[n_te:n_te+n_va], arr[:n_te]
p_tr, p_va, p_te = cut3(pos)
n_tr, n_va, n_te = cut3(neg)
tr_i = np.concatenate([p_tr, n_tr]); va_i = np.concatenate([p_va, n_va]); te_i = np.concatenate([p_te, n_te])
assert len(set(tr_i) & set(va_i)) == 0 and len(set(va_i) & set(te_i)) == 0

def knn_probs(X_ref, y_ref, X_q, k):
    mu, sd = X_ref.mean(axis=0), X_ref.std(axis=0) + 1e-8
    Z_ref = (X_ref - mu) / sd
    Z_q   = (X_q   - mu) / sd
    d = np.sqrt(((Z_q[:, None, :] - Z_ref[None, :, :]) ** 2).sum(axis=2))
    nn = np.argsort(d, axis=1)[:, :k]
    return np.mean(y_ref[nn], axis=1)

if __name__ == "__main__":
    print("=" * 84)
    print(f"TOPIC 8 WORKED EX 1: 60/20/20 WORKFLOW (Train={len(tr_i)}, Val={len(va_i)}, Locked Test={len(te_i)})")
    print("=" * 84)
    best_k, best_val = None, -1.0
    for k in [1, 3, 7, 15, 29]:
        tr_acc = np.mean((knn_probs(X[tr_i], y[tr_i], X[tr_i], k) >= 0.5) == y[tr_i]) * 100
        va_acc = np.mean((knn_probs(X[tr_i], y[tr_i], X[va_i], k) >= 0.5) == y[va_i]) * 100
        print(f"Tune k={k:2d} | Train Acc: {tr_acc:5.1f}% | Val Acc: {va_acc:5.1f}% (X_test LOCKED!)")
        if va_acc > best_val:
            best_val, best_k = va_acc, k

    # Phase 4: Refit winning pipeline on Train + Val and score LOCKED Test ONCE!
    trva_i = np.concatenate([tr_i, va_i])
    te_probs = knn_probs(X[trva_i], y[trva_i], X[te_i], k=best_k)
    te_preds = (te_probs >= 0.5).astype(int)
    te_acc = np.mean(te_preds == y[te_i]) * 100
    tp = int(((te_preds == 1) & (y[te_i] == 1)).sum())
    fp = int(((te_preds == 1) & (y[te_i] == 0)).sum())
    fn = int(((te_preds == 0) & (y[te_i] == 1)).sum())
    print("-" * 84)
    print(f"Selected Winner strictly on Val: k={best_k} (Val Acc={best_val:.1f}%)")
    print(f"FINAL SEALED TEST AUDIT (1x Only, Refit Train+Val={len(trva_i)}): Test Acc={te_acc:.1f}% | TP={tp}, FP={fp}, FN={fn}")
    print("=" * 84)
