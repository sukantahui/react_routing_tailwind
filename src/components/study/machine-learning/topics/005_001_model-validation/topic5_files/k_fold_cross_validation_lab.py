import numpy as np

# Topic 5 Lab: Stratified vs Plain K-Fold + Compare K=2, 5, 10 Behavior
rng = np.random.default_rng(55)
# Skewed 12% minority dataset (N=150, 18 positives, 132 negatives) sorted badly on purpose!
N = 150
X_pos = rng.normal(1.2, 0.9, size=(18, 3))
X_neg = rng.normal(0.0, 0.9, size=(132, 3))
X = np.vstack([X_neg, X_pos])
y = np.concatenate([np.zeros(132, dtype=int), np.ones(18, dtype=int)])

def make_stratified_folds(y_arr, k=5, seed=42):
    r = np.random.default_rng(seed)
    c0 = np.where(y_arr == 0)[0]; r.shuffle(c0)
    c1 = np.where(y_arr == 1)[0]; r.shuffle(c1)
    s0, s1 = np.array_split(c0, k), np.array_split(c1, k)
    return [np.concatenate([s0[i], s1[i]]) for i in range(k)]

def eval_folds(folds, X_arr, y_arr):
    accs, pos_counts = [], []
    for i in range(len(folds)):
        va_i = folds[i]
        tr_i = np.concatenate([folds[j] for j in range(len(folds)) if j != i])
        Xb_tr = np.column_stack([np.ones(len(tr_i)), X_arr[tr_i]])
        w, *_ = np.linalg.lstsq(Xb_tr, y_arr[tr_i], rcond=None)
        Xb_va = np.column_stack([np.ones(len(va_i)), X_arr[va_i]])
        preds = ((Xb_va @ w) >= 0.5).astype(int)
        accs.append(float(np.mean(preds == y_arr[va_i])) * 100)
        pos_counts.append(int(y_arr[va_i].sum()))
    return accs, pos_counts

if __name__ == "__main__":
    print("=" * 84)
    print("TOPIC 5 LAB: UNSHUFFLED PLAIN KFOLD FAILURE vs STRATIFIED K=2, 5, 10")
    print("=" * 84)
    plain_unshuffled = np.array_split(np.arange(N), 5)
    p_acc, p_pos = eval_folds(plain_unshuffled, X, y)
    print(f"Plain Unshuffled 5-Fold | Positives/Fold: {p_pos} | Fold Accs: {[round(x,1) for x in p_acc]}")

    for k in [2, 5, 10]:
        s_folds = make_stratified_folds(y, k=k, seed=42)
        s_acc, s_pos = eval_folds(s_folds, X, y)
        print(f"Stratified K={k:2d}         | Positives/Fold: {s_pos[:5]}{'...' if k>5 else ''} | Mean: {np.mean(s_acc):.2f}% +/- {np.std(s_acc):.2f}%")
    print("=" * 84)
