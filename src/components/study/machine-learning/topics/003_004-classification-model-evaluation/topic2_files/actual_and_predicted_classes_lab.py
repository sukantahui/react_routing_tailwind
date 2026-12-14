"""
=============================================================================
TOPIC 2: ACTUAL VS PREDICTED CLASSES, POSITIVE LABEL & THRESHOLD SWEEP
Module: Classification Model Evaluation (Slug: 003_004-classification-model-evaluation)
=============================================================================
"""

y_true = [1, 1, 1, 1, 0, 1, 0, 0, 0, 0]
probs  = [0.92, 0.84, 0.67, 0.44, 0.58, 0.79, 0.35, 0.19, 0.52, 0.11]


def threshold_audit(tau: float):
    y_pred = [1 if p >= tau else 0 for p in probs]
    tp = sum(1 for yt, yp in zip(y_true, y_pred) if yt == 1 and yp == 1)
    fp = sum(1 for yt, yp in zip(y_true, y_pred) if yt == 0 and yp == 1)
    fn = sum(1 for yt, yp in zip(y_true, y_pred) if yt == 1 and yp == 0)
    tn = sum(1 for yt, yp in zip(y_true, y_pred) if yt == 0 and yp == 0)
    prec = tp / (tp + fp) if (tp + fp) else 0.0
    rec = tp / (tp + fn) if (tp + fn) else 0.0
    print(f"  tau={tau:.2f} | Pred Pos={tp+fp:2d} (Actual Pos=5 fixed!) | TP={tp} FP={fp} FN={fn} TN={tn} | Prec={prec:.2f} Rec={rec:.2f}")


if __name__ == "__main__":
    print("=" * 80)
    print("TOPIC 2 LAB: HOW THRESHOLD tau SHIFTS PREDICTED CLASSES WHILE ACTUAL STAYS FIXED")
    print("=" * 80)
    for t in [0.30, 0.50, 0.65, 0.80]:
        threshold_audit(t)
    print("\nNotice how flipping pos_label changes metrics:")
    # Verify asymmetry of pos_label=1 vs pos_label=0 at tau=0.50
    yp50 = [1 if p >= 0.50 else 0 for p in probs]
    tp1 = sum(1 for a, b in zip(y_true, yp50) if a == 1 and b == 1)
    fp1 = sum(1 for a, b in zip(y_true, yp50) if a == 0 and b == 1)
    tp0 = sum(1 for a, b in zip(y_true, yp50) if a == 0 and b == 0)
    fp0 = sum(1 for a, b in zip(y_true, yp50) if a == 1 and b == 0)
    print(f"  Precision(pos=1) = {tp1}/{tp1+fp1} = {tp1/(tp1+fp1):.3f}")
    print(f"  Precision(pos=0) = {tp0}/{tp0+fp0} = {tp0/(tp0+fp0):.3f}  (Completely different!)")
    print("=" * 80)
