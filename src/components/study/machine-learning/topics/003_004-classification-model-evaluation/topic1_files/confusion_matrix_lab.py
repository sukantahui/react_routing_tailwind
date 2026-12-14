"""
=============================================================================
TOPIC 1: CONFUSION MATRIX (CONSTRUCTION, SKLEARN RAVEL & MULTI-CLASS)
Module: Classification Model Evaluation (Slug: 003_004-classification-model-evaluation)
=============================================================================
"""

def build_binary_cm(y_true, y_pred):
    tn = sum(1 for yt, yp in zip(y_true, y_pred) if yt == 0 and yp == 0)
    fp = sum(1 for yt, yp in zip(y_true, y_pred) if yt == 0 and yp == 1)
    fn = sum(1 for yt, yp in zip(y_true, y_pred) if yt == 1 and yp == 0)
    tp = sum(1 for yt, yp in zip(y_true, y_pred) if yt == 1 and yp == 1)
    return tn, fp, fn, tp


def build_multiclass_cm(y_true, y_pred, labels):
    idx = {lbl: i for i, lbl in enumerate(labels)}
    k = len(labels)
    mat = [[0] * k for _ in range(k)]
    for yt, yp in zip(y_true, y_pred):
        mat[idx[yt]][idx[yp]] += 1
    return mat


if __name__ == "__main__":
    y_t = [1, 1, 1, 1, 0, 0, 0, 0, 1, 0]
    y_p = [1, 1, 0, 1, 1, 0, 0, 0, 1, 0]
    tn, fp, fn, tp = build_binary_cm(y_t, y_p)
    print("=" * 72)
    print("TOPIC 1 LAB: BINARY & MULTI-CLASS CONFUSION MATRIX")
    print("=" * 72)
    print("Binary Matrix (Sklearn layout rows=Actual [0,1], cols=Pred [0,1]):")
    print(f"  Actual 0: [ TN={tn:2d} , FP={fp:2d} ]")
    print(f"  Actual 1: [ FN={fn:2d} , TP={tp:2d} ]")
    print(f"  Checksum N = {tn + fp + fn + tp} (Expected {len(y_t)})\n")

    labels = ["Ham", "Promo", "Spam"]
    mc_t = ["Ham", "Ham", "Spam", "Spam", "Promo", "Promo", "Spam", "Ham"]
    mc_p = ["Ham", "Promo", "Spam", "Promo", "Promo", "Ham", "Spam", "Ham"]
    cm3 = build_multiclass_cm(mc_t, mc_p, labels)
    print("3x3 Text Classification Matrix (rows=Actual, cols=Pred):")
    print(f"  {'':<8} " + " ".join(f"{l:>6}" for l in labels))
    for lbl, row in zip(labels, cm3):
        print(f"  {lbl:<8} " + " ".join(f"{val:6d}" for val in row))
    print("=" * 72)
