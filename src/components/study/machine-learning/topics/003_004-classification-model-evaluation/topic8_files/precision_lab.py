"""
=============================================================================
TOPIC 8: PRECISION (POSITIVE PREDICTIVE VALUE), PPV VS PREVALENCE & PREC@K
Module: Classification Model Evaluation (Slug: 003_004-classification-model-evaluation)
=============================================================================
"""

def calc_precision(tp: int, fp: int) -> float:
    return tp / (tp + fp) if (tp + fp) > 0 else 0.0


def ppv_from_prevalence(sens: float, spec: float, prev: float) -> float:
    num = sens * prev
    den = num + (1.0 - spec) * (1.0 - prev)
    return num / den if den > 0 else 0.0


if __name__ == "__main__":
    print("=" * 82)
    print("TOPIC 8 LAB: PRECISION (PPV), MNEMONIC & PREVALENCE SHIFT PROOF")
    print("=" * 82)
    print(f"Spam Check (TP=80, FP=20): Precision = {calc_precision(80, 20)*100:.1f}% | FDR = {(1-calc_precision(80, 20))*100:.1f}%")
    print(f"Cheated Cutoff (TP=1, FP=0): Precision = {calc_precision(1, 0)*100:.1f}%  (Must check Recall!)\n")

    print("Exact Same Kit (Sens=92%, Spec=95%) Across Seasonal Prevalence:")
    for prev in [0.50, 0.20, 0.05, 0.01]:
        print(f"  Prevalence={prev*100:4.1f}% -> Precision (PPV) = {ppv_from_prevalence(0.92, 0.95, prev)*100:5.1f}%")
    print("=" * 82)
