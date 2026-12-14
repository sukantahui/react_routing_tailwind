"""
=============================================================================
TOPIC 5: FALSE POSITIVE (TYPE I ERROR), FPR VS FDR ON IMBALANCED ALERTS
Module: Classification Model Evaluation (Slug: 003_004-classification-model-evaluation)
=============================================================================
"""

def show_fp_paradox(prevalence: float, fpr: float, sensitivity: float = 1.0, n_total: int = 10000):
    actual_pos = round(n_total * prevalence)
    actual_neg = n_total - actual_pos
    tp = round(actual_pos * sensitivity)
    fp = round(actual_neg * fpr)
    precision = tp / (tp + fp) if (tp + fp) else 0.0
    fdr = 1.0 - precision
    print(f"  Prev={prevalence*100:4.1f}% | N_pos={actual_pos:4d}, N_neg={actual_neg:4d} | FPR={fpr*100:3.1f}% -> FP={fp:3d} alarms! | Precision={precision*100:5.1f}% | FDR(Wasted)={fdr*100:5.1f}%")


if __name__ == "__main__":
    print("=" * 94)
    print("TOPIC 5 LAB: WHY 1% FPR CRUSHES PRECISION ON RARE EVENTS (FPR != FDR)")
    print("=" * 94)
    for prev in [0.50, 0.10, 0.01, 0.001]:
        show_fp_paradox(prevalence=prev, fpr=0.01, sensitivity=1.0)
    print("=" * 94)
