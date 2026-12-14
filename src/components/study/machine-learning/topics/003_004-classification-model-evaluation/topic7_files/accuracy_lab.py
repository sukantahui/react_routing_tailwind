"""
=============================================================================
TOPIC 7: ACCURACY VS BALANCED ACCURACY VS ERROR RATE & MICRO-F1 EQUIVALENCE
Module: Classification Model Evaluation (Slug: 003_004-classification-model-evaluation)
=============================================================================
"""

def accuracy_report(name: str, tp: int, fp: int, fn: int, tn: int):
    n = tp + fp + fn + tn
    acc = (tp + tn) / n
    err = (fp + fn) / n
    tpr = tp / (tp + fn) if (tp + fn) else 0.0
    tnr = tn / (tn + fp) if (tn + fp) else 0.0
    bal_acc = 0.5 * (tpr + tnr)
    print(f"  {name:<26} | Acc={acc*100:5.1f}% | Err={err*100:4.1f}% | BalAcc={bal_acc*100:5.1f}% (TPR={tpr*100:4.1f}%, TNR={tnr*100:4.1f}%)")


if __name__ == "__main__":
    print("=" * 90)
    print("TOPIC 7 LAB: ACCURACY = PREVALENCE*TPR + (1-PREVALENCE)*TNR VS BALANCED ACC")
    print("=" * 90)
    accuracy_report("Always-Neg Dummy (2% Pos)", tp=0,  fp=0,  fn=20, tn=980)
    accuracy_report("Good Detector (2% Pos)",    tp=18, fp=25, fn=2,  tn=955)
    accuracy_report("Balanced Batch (50% Pos)",  tp=44, fp=6,  fn=6,  tn=44)
    print("=" * 90)
