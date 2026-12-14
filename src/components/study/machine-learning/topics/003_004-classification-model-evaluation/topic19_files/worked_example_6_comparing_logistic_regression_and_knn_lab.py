"""
=============================================================================
TOPIC 19: WORKED EXAMPLE 6 - COMPARING LOGISTIC REGRESSION AND KNN
Module: Classification Model Evaluation (Slug: 003_004-classification-model-evaluation)
=============================================================================
"""

def compare_row(name: str, tp: int, fp: int, fn: int, tn: int, fp_cost: int, fn_cost: int, ms: float):
    n = tp + fp + fn + tn
    acc = (tp + tn) / n
    prec = tp / (tp + fp)
    rec = tp / (tp + fn)
    f1 = (2 * tp) / (2 * tp + fp + fn)
    cost = fp * fp_cost + fn * fn_cost
    print(f"  {name:<20} | Acc={acc*100:4.1f}% Prec={prec*100:4.1f}% Rec={rec*100:4.1f}% F1={f1*100:5.2f}% | Cost=Rs.{cost:6,} | {ms:4.2f}ms")


if __name__ == "__main__":
    print("=" * 94)
    print("TOPIC 19 LAB: LOGISTIC REGRESSION VS KNN ACROSS OPPOSITE BUSINESS COST PROFILES")
    print("=" * 94)
    print("Scenario A: Recall/Placement Focus (FP=Rs.500, FN=Rs.2500):")
    compare_row("Logistic Regression", 42, 6,  8,  44, 500, 2500, 0.05)
    compare_row("Scaled KNN (K=5)",    45, 9,  5,  41, 500, 2500, 8.40)
    compare_row("Unscaled KNN (K=1)",  31, 18, 19, 32, 500, 2500, 8.20)

    print("\nScenario B: Anti-Friction / Precision Focus (FP=Rs.3000, FN=Rs.200):")
    compare_row("Logistic Regression", 42, 6,  8,  44, 3000, 200, 0.05)
    compare_row("Scaled KNN (K=5)",    45, 9,  5,  41, 3000, 200, 8.40)
    print("=" * 94)
