"""
=============================================================================
TOPIC 0: NEED FOR CLASSIFICATION EVALUATION (ACCURACY PARADOX & COST AUDIT)
Module: Classification Model Evaluation (Slug: 003_004-classification-model-evaluation)
=============================================================================
"""

def evaluate_business_impact(name: str, tp: int, fp: int, fn: int, tn: int, fp_cost: int, fn_cost: int):
    n = tp + fp + fn + tn
    acc = (tp + tn) / n
    prec = tp / (tp + fp) if (tp + fp) else 0.0
    rec = tp / (tp + fn) if (tp + fn) else 0.0
    cost = fp * fp_cost + fn * fn_cost
    print(f"  {name:<26} | Acc={acc*100:5.1f}% | Prec={prec*100:5.1f}% | Rec={rec*100:5.1f}% | Total Cost=Rs.{cost:,}")


if __name__ == "__main__":
    print("=" * 80)
    print("TOPIC 0 LAB: WHY BARE ACCURACY FAILS ON SKEWED UPI FRAUD (N=1000, 20 FRAUDS)")
    print("=" * 80)
    # 1 FP (SMS Check) costs Rs.100; 1 FN (Unblocked Theft) costs Rs.15,000
    evaluate_business_impact("Dummy All-Valid Model",  tp=0,  fp=0,  fn=20, tn=980, fp_cost=100, fn_cost=15000)
    evaluate_business_impact("Strict Low-Alert Model", tp=8,  fp=1,  fn=12, tn=979, fp_cost=100, fn_cost=15000)
    evaluate_business_impact("Balanced Fraud Shield",  tp=19, fp=12, fn=1,  tn=968, fp_cost=100, fn_cost=15000)
    print("=" * 80)
