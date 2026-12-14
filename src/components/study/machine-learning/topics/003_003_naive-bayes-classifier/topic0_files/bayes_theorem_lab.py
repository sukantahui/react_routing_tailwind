"""
=============================================================================
TOPIC 0: BAYES THEOREM
Module: Naive Bayes Classifier (Slug: 003_003_naive-bayes-classifier)
Executable Pure-Python Laboratory: Base Rate, Updating & Sequential Evidence
Author: Sukanta Hui | Coder & AccoTax | Barrackpore, WB
=============================================================================
"""

from typing import Dict, List, Tuple


def bayes_binary(prior_h: float, likelihood_e_given_h: float, false_pos_e_given_not_h: float) -> Dict[str, float]:
    """Compute exact Bayes posterior P(H|E) with full breakdown."""
    prior_not_h = 1.0 - prior_h
    true_pos = prior_h * likelihood_e_given_h
    false_pos = prior_not_h * false_pos_e_given_not_h
    evidence_p = true_pos + false_pos
    posterior = true_pos / evidence_p if evidence_p > 0 else 0.0
    return {
        "prior_h": prior_h,
        "true_pos_joint": true_pos,
        "false_pos_joint": false_pos,
        "evidence_p": evidence_p,
        "posterior": posterior,
        "likelihood_ratio": (likelihood_e_given_h / false_pos_e_given_not_h) if false_pos_e_given_not_h > 0 else float("inf"),
    }


def sequential_bayes_update(initial_prior: float, test_results: List[Tuple[str, float, float]]) -> None:
    """Demonstrate posterior becoming next prior across independent tests."""
    p = initial_prior
    print(f"Initial Prior P(H) = {p:.4f}")
    for test_name, sens, fpr in test_results:
        res = bayes_binary(p, sens, fpr)
        p = res["posterior"]
        print(f"  After {test_name:<24}: P(H|E) = {p:.4f} ({p*100:.2f}%) | LR+ = {res['likelihood_ratio']:.2f}x")


if __name__ == "__main__":
    print("=" * 72)
    print("CODER & ACCOTAX - TOPIC 0 LAB: EXACT BAYES THEOREM UPDATING")
    print("=" * 72)

    dengue = bayes_binary(prior_h=0.01, likelihood_e_given_h=0.95, false_pos_e_given_not_h=0.05)
    print(f"1) Barrackpore Winter Dengue Screening (1% prevalence):")
    print(f"   TP joint = {dengue['true_pos_joint']:.4f}, FP joint = {dengue['false_pos_joint']:.4f}")
    print(f"   P(Positive) = {dengue['evidence_p']:.4f} => Posterior P(Dengue|+) = {dengue['posterior']*100:.2f}%\n")

    print("2) Sequential Confirming Tests (Mahima's Lab Exercise):")
    sequential_bayes_update(0.01, [
        ("Rapid NS1 Positive", 0.95, 0.05),
        ("ELISA IgM Positive", 0.92, 0.03),
    ])
    print("=" * 72)
