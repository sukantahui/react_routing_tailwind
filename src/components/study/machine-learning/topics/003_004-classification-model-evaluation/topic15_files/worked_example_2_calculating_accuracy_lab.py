"""
=============================================================================
TOPIC 15: WORKED EXAMPLE 2 - CALCULATING ACCURACY, ERROR RATE & BALANCED ACC
Module: Classification Model Evaluation (Slug: 003_004-classification-model-evaluation)
=============================================================================
"""

def solve_accuracy(title: str, tn: int, fp: int, fn: int, tp: int):
    n = tn + fp + fn + tp
    acc = (tp + tn) / n
    err = (fp + fn) / n
    tpr = tp / (tp + fn)
    tnr = tn / (tn + fp)
    bal_acc = 0.5 * (tpr + tnr)
    maj_floor = max(tp + fn, tn + fp) / n
    print(f"{title}:")
    print(f"  Matrix: TN={tn}, FP={fp}, FN={fn}, TP={tp} (N={n})")
    print(f"  Accuracy = ({tp}+{tn})/{n} = {acc*100:.2f}% | Error Rate = {err*100:.2f}% | Maj Baseline = {maj_floor*100:.1f}%")
    print(f"  Balanced Acc = 0.5*({tpr:.4f} + {tnr:.4f}) = {bal_acc*100:.2f}%\n")


if __name__ == "__main__":
    print("=" * 80)
    print("TOPIC 15 LAB: WORKED ACCURACY DERIVATIONS & IMBALANCE VERIFICATION")
    print("=" * 80)
    solve_accuracy("Case A: Standard Student Cohort", tn=45, fp=10, fn=5, tp=40)
    solve_accuracy("Case C1: Dummy Fraud (2% Pos)",   tn=980, fp=0, fn=20, tp=0)
    solve_accuracy("Case C2: Fraud Shield (2% Pos)",  tn=950, fp=30, fn=2, tp=18)
    print("=" * 80)
