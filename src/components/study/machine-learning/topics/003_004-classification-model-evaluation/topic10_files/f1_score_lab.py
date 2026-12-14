"""
=============================================================================
TOPIC 10: F1-SCORE (HARMONIC MEAN, DIRECT COUNT FORMULA & MACRO VS WEIGHTED)
Module: Classification Model Evaluation (Slug: 003_004-classification-model-evaluation)
=============================================================================
"""

def f1_audit(label: str, tp: int, fp: int, fn: int):
    prec = tp / (tp + fp) if (tp + fp) else 0.0
    rec = tp / (tp + fn) if (tp + fn) else 0.0
    arith = 0.5 * (prec + rec)
    f1_rates = (2 * prec * rec) / (prec + rec) if (prec + rec) else 0.0
    f1_counts = (2 * tp) / (2 * tp + fp + fn) if (2 * tp + fp + fn) else 0.0
    assert abs(f1_rates - f1_counts) < 1e-12
    print(f"  {label:<24} | Prec={prec*100:5.1f}% Rec={rec*100:5.1f}% | AM={arith*100:5.1f}% vs F1={f1_counts*100:5.1f}%")


if __name__ == "__main__":
    print("=" * 84)
    print("TOPIC 10 LAB: ARITHMETIC MEAN VS HARMONIC F1 (PROOF F1 <= AM & EXACT COUNT CHECK)")
    print("=" * 84)
    f1_audit("Extreme Precision Cheat", tp=1,  fp=0,  fn=49)
    f1_audit("All-Positive Dummy",      tp=10, fp=90, fn=0)
    f1_audit("Balanced Good Model",     tp=30, fp=10, fn=20)
    f1_audit("Symmetric Model (P==R)",  tp=40, fp=10, fn=10)
    print("=" * 84)
