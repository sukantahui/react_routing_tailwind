"""
=============================================================================
TOPIC 17: WORKED EXAMPLE 4 - CALCULATING RECALL, FNR, SPECIFICITY & MACRO REC
Module: Classification Model Evaluation (Slug: 003_004-classification-model-evaluation)
=============================================================================
"""

def solve_worked_recall():
    tn, fp, fn, tp = 45, 10, 5, 40
    rec = tp / (tp + fn)
    fnr = fn / (tp + fn)
    spec = tn / (tn + fp)
    fpr = fp / (tn + fp)
    print("Binary Matrix [[TN=45, FP=10], [FN=5, TP=40]]:")
    print(f"  Row 1 (Actual Pos = {tp+fn}): Recall(TPR)      = {tp}/{tp+fn} = {rec*100:.2f}% | Miss Rate(FNR) = {fnr*100:.2f}%")
    print(f"  Row 0 (Actual Neg = {tn+fp}): Specificity(TNR) = {tn}/{tn+fp} = {spec*100:.2f}% | FPR            = {fpr*100:.2f}%\n")

    # 3x3 Matrix identity check: Weighted Recall == Accuracy!
    cm3 = [[20, 2, 1], [2, 12, 1], [2, 2, 18]]
    n_tot = sum(sum(r) for r in cm3)
    recalls = [cm3[i][i] / sum(cm3[i]) for i in range(3)]
    macro_rec = sum(recalls) / 3
    weighted_rec = sum((sum(cm3[i]) / n_tot) * recalls[i] for i in range(3))
    acc = sum(cm3[i][i] for i in range(3)) / n_tot
    assert abs(weighted_rec - acc) < 1e-12
    print("3x3 Multi-class Recall Identity Proof:")
    print(f"  Per-Class Recalls = {[round(r*100, 2) for r in recalls]}%")
    print(f"  Macro Recall (Balanced Acc) = {macro_rec*100:.2f}% | Weighted Recall == Accuracy = {weighted_rec*100:.2f}%")


if __name__ == "__main__":
    print("=" * 80)
    print("TOPIC 17 LAB: WORKED RECALL, SPECIFICITY & WEIGHTED RECALL == ACCURACY")
    print("=" * 80)
    solve_worked_recall()
    print("=" * 80)
