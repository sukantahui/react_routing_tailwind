"""
=============================================================================
TOPIC 13: COMPARING CLASSIFICATION MODELS (FAIR PIPELINE SCORECARD & MCNEMAR)
Module: Classification Model Evaluation (Slug: 003_004-classification-model-evaluation)
=============================================================================
"""

def mcnemar_test(n_01_b_wins: int, n_10_a_wins: int):
    # n_01: A wrong & B right | n_10: A right & B wrong
    tot = n_01_b_wins + n_10_a_wins
    chi2 = ((abs(n_01_b_wins - n_10_a_wins) - 1) ** 2) / tot if tot > 0 else 0.0
    sig = "SIGNIFICANT (p < 0.05)" if chi2 > 3.84 else "NOT SIGNIFICANT (Tie within noise)"
    print(f"  Disagreements (B wins={n_01_b_wins}, A wins={n_10_a_wins}) -> McNemar chi2 = {chi2:.2f} [{sig}]")


if __name__ == "__main__":
    print("=" * 84)
    print("TOPIC 13 LAB: PAIRED MODEL COMPARISON & MCNEMAR SIGNIFICANCE CHECK")
    print("=" * 84)
    mcnemar_test(n_01_b_wins=11, n_10_a_wins=1)
    mcnemar_test(n_01_b_wins=7,  n_10_a_wins=5)
    print("=" * 84)
