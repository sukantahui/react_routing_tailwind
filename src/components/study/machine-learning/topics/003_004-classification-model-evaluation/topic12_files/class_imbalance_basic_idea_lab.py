"""
=============================================================================
TOPIC 12: CLASS IMBALANCE (STRATIFIED SPLIT, CLASS WEIGHT & SMOTE LEAK TRAP)
Module: Classification Model Evaluation (Slug: 003_004-classification-model-evaluation)
=============================================================================
"""

def compute_balanced_weights(n_neg: int, n_pos: int):
    n = n_neg + n_pos
    w_neg = n / (2.0 * n_neg)
    w_pos = n / (2.0 * n_pos)
    return w_neg, w_pos


def pr_baseline_vs_roc(prevalence: float, model_pr_auc: float):
    lift = model_pr_auc / prevalence
    print(f"  Prevalence={prevalence*100:4.1f}% | Random ROC=0.500 | Random PR-AUC={prevalence:.3f} | Model PR-AUC={model_pr_auc:.3f} ({lift:.1f}x Lift!)")


if __name__ == "__main__":
    print("=" * 88)
    print("TOPIC 12 LAB: IMBALANCE WEIGHTS, RANDOM PR BASELINE & ZERO-LEAK RULES")
    print("=" * 88)
    for neg, pos in [(500, 500), (900, 100), (980, 20), (995, 5)]:
        wn, wp = compute_balanced_weights(neg, pos)
        print(f"  Neg={neg}, Pos={pos} (IR={neg/pos:5.1f}:1) -> class_weight={{0:{wn:.3f}, 1:{wp:.2f}}} (Ratio={wp/wn:.1f}x)")

    print("\nPR-AUC Lift Over Random Baseline (Prevalence):")
    pr_baseline_vs_roc(0.50, 0.85)
    pr_baseline_vs_roc(0.02, 0.40)
    print("=" * 88)
