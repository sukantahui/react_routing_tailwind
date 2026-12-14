"""
=============================================================================
TOPIC 3: PRIOR PROBABILITY & LABEL SHIFT ADAPTATION
Module: Naive Bayes Classifier (Slug: 003_003_naive-bayes-classifier)
Executable Pure-Python Laboratory: Empirical vs Uniform vs Domain Priors
=============================================================================
"""

from collections import Counter


def predict_with_custom_prior(p_x_given_spam: float, p_x_given_ham: float, prior_spam: float) -> float:
    prior_ham = 1.0 - prior_spam
    num_spam = prior_spam * p_x_given_spam
    num_ham = prior_ham * p_x_given_ham
    return num_spam / (num_spam + num_ham)


if __name__ == "__main__":
    y_train = ["Ham"] * 70 + ["Spam"] * 30
    counts = Counter(y_train)
    n = len(y_train)
    priors = {c: cnt / n for c, cnt in counts.items()}

    print("=" * 72)
    print("TOPIC 3 LAB: PRIOR PROBABILITY & DEPLOYMENT SHIFT")
    print("=" * 72)
    print(f"Empirical Training Priors (N={n}): {priors}\n")

    # Borderline email: P(x|Spam)=0.12 vs P(x|Ham)=0.06 (2x likelihood ratio)
    print("Sensitivity of Posterior P(Spam|x) to Regional Prior Shift (LR=2.0):")
    for label, p_s in [("Low-Spam Uni (5%)", 0.05), ("Training Rate (30%)", 0.30), ("Balanced Lab (50%)", 0.50), ("Heavy Bot Attack (80%)", 0.80)]:
        post = predict_with_custom_prior(0.12, 0.06, p_s)
        verdict = "SPAM" if post >= 0.5 else "HAM"
        print(f"  {label:<24} -> P(Spam|x) = {post*100:5.2f}%  [{verdict}]")
    print("=" * 72)
