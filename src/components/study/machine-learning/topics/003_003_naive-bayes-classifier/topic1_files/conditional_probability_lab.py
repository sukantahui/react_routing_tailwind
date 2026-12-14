"""
=============================================================================
TOPIC 1: CONDITIONAL PROBABILITY
Module: Naive Bayes Classifier (Slug: 003_003_naive-bayes-classifier)
Executable Pure-Python Laboratory: Contingency Matrix, Joint, Marginal & Lift
=============================================================================
"""

from typing import Dict, Tuple


def analyze_contingency(records: list[Tuple[str, str]], event_a: str, event_b: str) -> Dict[str, float]:
    n = len(records)
    both = sum(1 for a, b in records if a == event_a and b == event_b)
    count_a = sum(1 for a, _ in records if a == event_a)
    count_b = sum(1 for _, b in records if b == event_b)

    p_joint = both / n
    p_a = count_a / n
    p_b = count_b / n
    p_a_given_b = both / count_b if count_b else 0.0
    p_b_given_a = both / count_a if count_a else 0.0
    lift = p_a_given_b / p_a if p_a else 0.0

    return {
        "N": n,
        "count_both": both,
        "count_A": count_a,
        "count_B": count_b,
        "P(A∩B)": p_joint,
        "P(A)": p_a,
        "P(B)": p_b,
        "P(A|B)": p_a_given_b,
        "P(B|A)": p_b_given_a,
        "Lift(A|B)": lift,
    }


if __name__ == "__main__":
    cohort = (
        [("Pass", "Revised")] * 42
        + [("Pass", "Skipped")] * 8
        + [("Fail", "Revised")] * 10
        + [("Fail", "Skipped")] * 40
    )
    res = analyze_contingency(cohort, "Pass", "Revised")
    print("=" * 72)
    print("TOPIC 1 LAB: CONDITIONAL PROBABILITY & CONTINGENCY TABLE (N=100)")
    print("=" * 72)
    for k, v in res.items():
        print(f"  {k:<15}: {v:.4f}" if isinstance(v, float) else f"  {k:<15}: {v}")
    print("\nNotice asymmetry: P(Pass|Revised) != P(Revised|Pass)!")
    print("=" * 72)
