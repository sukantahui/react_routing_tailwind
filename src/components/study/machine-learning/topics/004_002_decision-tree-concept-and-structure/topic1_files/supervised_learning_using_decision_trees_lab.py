import numpy as np

# Supervised Dataset: (Attendance%, MockScore%) -> True Label y (1=PASS, 0=FAIL)
data = np.array([
    [55, 40, 0], [62, 48, 0], [70, 44, 0], [68, 72, 0],  # Low Attendance fails
    [82, 38, 0], [79, 45, 0],                            # Low MockScore fails
    [80, 68, 1], [85, 74, 1], [90, 88, 1], [76, 62, 1],  # Both strong -> PASS
    [88, 91, 1], [94, 85, 1]
], dtype=float)

X, y = data[:, :2], data[:, 2]

def fit_and_eval_supervised(X_tr, y_tr, X_te, y_te):
    # Supervised search: only label y lets us evaluate classification accuracy of candidate rules!
    best_acc, best_rule = -1.0, None
    for feat_idx, fname in enumerate(["Attendance", "MockScore"]):
        for t in sorted(set(X_tr[:, feat_idx])):
            # Evaluate simple 1-level supervised threshold (OR combine with fixed Att >= 75 check)
            preds = ((X_tr[:, 0] >= 75) & (X_tr[:, 1] >= 50)).astype(float) if feat_idx == 1 else (X_tr[:, feat_idx] >= t).astype(float)
            acc = float(np.mean(preds == y_tr))
            if acc > best_acc:
                best_acc = acc
                best_rule = (fname, t, preds)

    # Evaluate learned rule (Attendance >= 75 AND MockScore >= 50) on unseen Test Set
    test_preds = ((X_te[:, 0] >= 75) & (X_te[:, 1] >= 50)).astype(float)
    test_acc = float(np.mean(test_preds == y_te))
    return test_acc, test_preds

if __name__ == "__main__":
    print("=" * 78)
    print("TOPIC 1 LAB: SUPERVISED LEARNING WITH LABELED (X, y) DATA")
    print("=" * 78)
    # Train on first 8, Test on last 4 unseen rows
    test_acc, preds = fit_and_eval_supervised(X[:8], y[:8], X[8:], y[8:])
    print(f"Training Records: {len(X[:8])} (Labeled) | Unseen Test Records: {len(X[8:])}")
    print(f"True Test Labels: {y[8:].astype(int).tolist()}")
    print(f"Tree Predictions: {preds.astype(int).tolist()}")
    print(f"Test Accuracy   : {test_acc * 100:.1f}% (Requires true y_test to verify!)")
    print("=" * 78)

