"""
=============================================================================
TOPIC 16: WORKED EXAMPLE 3 - CALCULATING PRECISION, FDR, NPV & MULTI-CLASS
Module: Classification Model Evaluation (Slug: 003_004-classification-model-evaluation)
=============================================================================
"""

def solve_worked_precision():
    tn, fp, fn, tp = 45, 10, 5, 40
    prec = tp / (tp + fp)
    fdr = fp / (tp + fp)
    npv = tn / (tn + fn)
    print("Binary Matrix [[TN=45, FP=10], [FN=5, TP=40]]:")
    print(f"  Col 1 (Pred Pos = {tp+fp}): Precision = {tp}/{tp+fp} = {prec*100:.1f}% | FDR = {fdr*100:.1f}%")
    print(f"  Col 0 (Pred Neg = {tn+fn}): NPV       = {tn}/{tn+fn} = {npv*100:.1f}%\n")

    # 3x3 Multi-class [Ham, Promo, Spam] (rows=Actual, cols=Predicted)
    labels = ["Ham", "Promo", "Spam"]
    cm3 = [
        [20, 2, 1],   # Actual Ham = 23
        [2, 12, 1],   # Actual Promo = 15
        [2,  2, 18],  # Actual Spam = 22
    ]
    n_tot = sum(sum(r) for r in cm3)
    precs = []
    weights = []
    print("3x3 Multi-class Precision Down Columns:")
    for j, lbl in enumerate(labels):
        col_sum = sum(cm3[r][j] for r in range(3))
        row_sum = sum(cm3[j])
        p_j = cm3[j][j] / col_sum
        precs.append(p_j)
        weights.append(row_sum / n_tot)
        print(f"  {lbl:<6}: Diag={cm3[j][j]:2d} / ColSum={col_sum:2d} -> Precision = {p_j*100:5.2f}% (RowSupport={row_sum})")
    macro_p = sum(precs) / 3
    weighted_p = sum(w * p for w, p in zip(weights, precs))
    print(f"  Macro Precision = {macro_p*100:.2f}% | Weighted Precision = {weighted_p*100:.2f}%")


if __name__ == "__main__":
    print("=" * 80)
    print("TOPIC 16 LAB: WORKED PRECISION (BINARY, NPV & 3x3 MULTI-CLASS)")
    print("=" * 80)
    solve_worked_precision()
    print("=" * 80)
