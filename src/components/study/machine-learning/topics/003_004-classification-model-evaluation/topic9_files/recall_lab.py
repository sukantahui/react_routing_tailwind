"""
=============================================================================
TOPIC 9: RECALL (SENSITIVITY / TPR) ACROSS THRESHOLDS & IMBALANCE INVARIANCE
Module: Classification Model Evaluation (Slug: 003_004-classification-model-evaluation)
=============================================================================
"""

def calc_recall(tp: int, fn: int) -> float:
    return tp / (tp + fn) if (tp + fn) > 0 else 0.0


if __name__ == "__main__":
    y_true = [1, 1, 1, 1, 1, 0, 0, 0, 0, 0]
    probs  = [0.91, 0.78, 0.62, 0.44, 0.28, 0.69, 0.48, 0.32, 0.15, 0.07]

    print("=" * 80)
    print("TOPIC 9 LAB: MONOTONIC RECALL VS PRECISION ACROSS THRESHOLD SWEEP")
    print("=" * 80)
    for tau in [0.20, 0.40, 0.50, 0.70, 0.90]:
        y_pred = [1 if p >= tau else 0 for p in probs]
        tp = sum(1 for a, b in zip(y_true, y_pred) if a == 1 and b == 1)
        fn = sum(1 for a, b in zip(y_true, y_pred) if a == 1 and b == 0)
        fp = sum(1 for a, b in zip(y_true, y_pred) if a == 0 and b == 1)
        rec = calc_recall(tp, fn)
        prec = tp / (tp + fp) if (tp + fp) else 0.0
        print(f"  tau={tau:.2f} | TP={tp}, FN={fn}, FP={fp} | Recall={rec*100:5.1f}% (Miss={100-rec*100:5.1f}%) | Prec={prec*100:5.1f}%")
    print("=" * 80)
