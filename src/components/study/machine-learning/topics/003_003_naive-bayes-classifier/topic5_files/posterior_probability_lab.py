"""
=============================================================================
TOPIC 5: POSTERIOR PROBABILITY & LOG-SUM-EXP NORMALIZATION
Module: Naive Bayes Classifier (Slug: 003_003_naive-bayes-classifier)
Executable Pure-Python Laboratory: Underflow Failure vs Safe Log-Sum-Exp
=============================================================================
"""

import math
from typing import Dict, List


def log_sum_exp_probs(log_scores: Dict[str, float]) -> Dict[str, float]:
    max_log = max(log_scores.values())
    shifted = {k: math.exp(v - max_log) for k, v in log_scores.items()}
    total = sum(shifted.values())
    return {k: val / total for k, val in shifted.items()}


def demonstrate_underflow(chain_length: int = 200) -> None:
    # Raw probability chain of 200 tokens
    raw_c1 = 0.5 * (0.01 ** chain_length)
    raw_c0 = 0.5 * (0.005 ** chain_length)

    log_c1 = math.log(0.5) + chain_length * math.log(0.01)
    log_c0 = math.log(0.5) + chain_length * math.log(0.005)
    safe_probs = log_sum_exp_probs({"Class 1": log_c1, "Class 0": log_c0})

    print(f"Document Length = {chain_length} tokens:")
    print(f"  Raw Multiplication -> C1={raw_c1}, C0={raw_c0}  (BOTH UNDERFLOWED TO ZERO!)")
    print(f"  Log Scores         -> C1={log_c1:.2f}, C0={log_c0:.2f}")
    print(f"  Log-Sum-Exp Probs  -> C1={safe_probs['Class 1']:.6f}, C0={safe_probs['Class 0']:.6f}")


if __name__ == "__main__":
    print("=" * 72)
    print("TOPIC 5 LAB: POSTERIOR CALIBRATION & LOG-SUM-EXP VS UNDERFLOW")
    print("=" * 72)
    demonstrate_underflow(200)
    print("\nQuick Exam Check (U_yes=0.015, U_no=0.005):")
    lse = log_sum_exp_probs({"Yes": math.log(0.015), "No": math.log(0.005)})
    print(f"  Normalized Posteriors -> Yes={lse['Yes']*100:.1f}%, No={lse['No']*100:.1f}%")
    print("=" * 72)
