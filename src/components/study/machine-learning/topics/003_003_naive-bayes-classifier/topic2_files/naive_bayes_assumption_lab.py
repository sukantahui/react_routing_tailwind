"""
=============================================================================
TOPIC 2: NAIVE BAYES ASSUMPTION & LAPLACE SMOOTHING
Module: Naive Bayes Classifier (Slug: 003_003_naive-bayes-classifier)
Executable Pure-Python Laboratory: Exponential vs O(d) Scaling & Alpha Sweep
=============================================================================
"""

def compare_parameter_complexity(feature_counts=(3, 5, 10, 20, 50)):
    print("Parameter Count per Class (Binary Features):")
    print(f"  {'d Features':<12} | {'Full Joint (2^d - 1)':<24} | {'Naive Bayes (d)':<15}")
    print("  " + "-" * 56)
    for d in feature_counts:
        full_joint = (2 ** d) - 1
        print(f"  {d:<12} | {full_joint:<24,} | {d:<15}")


def zero_frequency_demo():
    # Spam class has observed words: free=4, offer=5, deal=1 (total N=10, vocab V=5)
    # Test doc contains ["free", "offer", "crypto"] where "crypto" count=0 in Spam!
    counts_spam = {"free": 4, "offer": 5, "deal": 1, "urgent": 0, "crypto": 0}
    total_spam = sum(counts_spam.values())
    vocab = len(counts_spam)
    prior_spam = 0.40

    doc = ["free", "offer", "crypto"]
    print("\nZero-Frequency Collapse vs Laplace Smoothing:")
    for alpha in (0.0, 0.5, 1.0, 2.0):
        score = prior_spam
        factors = []
        for w in doc:
            p = (counts_spam[w] + alpha) / (total_spam + alpha * vocab)
            factors.append(f"{p:.4f}")
            score *= p
        status = "COLLAPSED TO ZERO!" if score == 0 else "ALIVE"
        print(f"  alpha={alpha:<3.1f} | factors={factors} | score={score:.6f} ({status})")


if __name__ == "__main__":
    print("=" * 72)
    print("TOPIC 2 LAB: CONDITIONAL INDEPENDENCE & ZERO-FREQUENCY SMOOTHING")
    print("=" * 72)
    compare_parameter_complexity()
    zero_frequency_demo()
    print("=" * 72)
