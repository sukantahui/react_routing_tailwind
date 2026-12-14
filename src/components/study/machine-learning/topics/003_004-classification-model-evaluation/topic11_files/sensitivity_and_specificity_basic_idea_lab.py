"""
=============================================================================
TOPIC 11: SENSITIVITY VS SPECIFICITY, YOUDEN'S J & BIOMETRIC FAR/FRR
Module: Classification Model Evaluation (Slug: 003_004-classification-model-evaluation)
=============================================================================
"""

def clinical_summary(name: str, tp: int, fp: int, fn: int, tn: int):
    sens = tp / (tp + fn)
    spec = tn / (tn + fp)
    fpr = 1.0 - spec
    youden_j = sens + spec - 1.0
    lr_plus = sens / fpr if fpr > 0 else float("inf")
    print(f"  {name:<24} | Sens(TPR)={sens*100:5.1f}% | Spec(TNR)={spec*100:5.1f}% | FPR={fpr*100:4.1f}% | J={youden_j:.3f} | LR+={lr_plus:5.2f}x")


if __name__ == "__main__":
    print("=" * 90)
    print("TOPIC 11 LAB: SENSITIVITY, SPECIFICITY, YOUDEN'S J & LIKELIHOOD RATIO+")
    print("=" * 90)
    clinical_summary("Cutoff tau = 0.70", tp=32, fp=2,  fn=18, tn=98)
    clinical_summary("Cutoff tau = 0.50", tp=42, fp=7,  fn=8,  tn=93)
    clinical_summary("Cutoff tau = 0.34", tp=46, fp=11, fn=4,  tn=89)
    clinical_summary("Cutoff tau = 0.15", tp=49, fp=35, fn=1,  tn=65)
    print("\nNotice tau = 0.34 maximizes Youden's J (0.810) cleanly balancing Sens & Spec!")
    print("=" * 90)
