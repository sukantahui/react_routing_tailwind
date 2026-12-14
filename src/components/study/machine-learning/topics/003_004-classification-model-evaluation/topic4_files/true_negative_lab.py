"""
=============================================================================
TOPIC 4: TRUE NEGATIVE (TN), SPECIFICITY, NPV & PRECISION/RECALL INVARIANCE
Module: Classification Model Evaluation (Slug: 003_004-classification-model-evaluation)
=============================================================================
"""

def audit_tn_impact(label: str, tp: int, fp: int, fn: int, tn: int):
    acc = (tp + tn) / (tp + fp + fn + tn)
    spec = tn / (tn + fp) if (tn + fp) else 0.0
    npv = tn / (tn + fn) if (tn + fn) else 0.0
    prec = tp / (tp + fp)
    rec = tp / (tp + fn)
    f1 = 2 * prec * rec / (prec + rec)
    print(f"  {label:<28} | Acc={acc*100:5.1f}% | Spec={spec*100:5.1f}% | NPV={npv*100:5.1f}% | F1={f1*100:5.1f}% (Prec={prec:.2f}, Rec={rec:.2f})")


if __name__ == "__main__":
    print("=" * 88)
    print("TOPIC 4 LAB: EFFECT OF ADDING 5,000 TRUE NEGATIVES (TN INFLATION PROOF)")
    print("=" * 88)
    audit_tn_impact("Balanced Test (N=100)",   tp=40, fp=10, fn=10, tn=40)
    audit_tn_impact("Imbalanced Test (N=5100)", tp=40, fp=10, fn=10, tn=5040)
    print("\nNotice Accuracy jumped 80.0% -> 99.6% purely from TN volume while F1 stayed 80.0%!")
    print("=" * 88)
