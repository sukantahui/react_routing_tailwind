import numpy as np

# Topic 3 Lab: Demonstrating 3-Way Partitioning (60/20/20) & Avoiding Selection Overfitting
rng = np.random.default_rng(77)

# Pure noisy binary dataset where true optimal Bayes accuracy is ~50% + mild feature 0 link
N = 300
X = rng.normal(0, 1, size=(N, 15))
y = (0.45 * X[:, 0] + rng.normal(0, 1.0, N) > 0).astype(int)

# Exact 60 / 20 / 20 Partition (180 Train / 60 Val / 60 Test)
idx = rng.permutation(N)
tr_i, va_i, te_i = idx[:180], idx[180:240], idx[240:]
X_tr, y_tr = X[tr_i], y[tr_i]
X_va, y_va = X[va_i], y[va_i]
X_te, y_te = X[te_i], y[te_i]

if __name__ == "__main__":
    # Try 120 random linear hyperplane weights on Train? No - evaluate 120 random feature subsets on Val!
    best_val, best_cols = -1.0, None
    for trial in range(120):
        cols = rng.choice(15, size=3, replace=False)
        Xb_tr = np.column_stack([np.ones(len(X_tr)), X_tr[:, cols]])
        w, *_ = np.linalg.lstsq(Xb_tr, y_tr, rcond=None)
        Xb_va = np.column_stack([np.ones(len(X_va)), X_va[:, cols]])
        val_acc = float(np.mean(((Xb_va @ w) >= 0.5).astype(int) == y_va))
        if val_acc > best_val:
            best_val, best_cols = val_acc, cols

    # Re-evaluate winner ONCE cleanly on locked Test set!
    Xb_tr = np.column_stack([np.ones(len(X_tr)), X_tr[:, best_cols]])
    w_best, *_ = np.linalg.lstsq(Xb_tr, y_tr, rcond=None)
    Xb_te = np.column_stack([np.ones(len(X_te)), X_te[:, best_cols]])
    test_acc = float(np.mean(((Xb_te @ w_best) >= 0.5).astype(int) == y_te))

    print("=" * 84)
    print("TOPIC 3 LAB: WHY VALIDATION SELECTION OVER-OPTIMISM DEMANDS LOCKED X_TEST")
    print("=" * 84)
    print(f"Searched 120 candidate feature subsets -> Best Selected Subset: {best_cols.tolist()}")
    print(f"Lucky Best Accuracy on X_val  (Selection Biased!): {best_val*100:5.1f}%")
    print(f"Honest Accuracy on Sealed X_test (True Unbiased!): {test_acc*100:5.1f}%")
    print(f"Selection Optimism Revealed by Locked Test Set   : {(best_val - test_acc)*100:+5.1f}%")
    print("=" * 84)
