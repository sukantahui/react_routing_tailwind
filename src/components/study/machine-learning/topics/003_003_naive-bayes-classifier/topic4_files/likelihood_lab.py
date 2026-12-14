"""
=============================================================================
TOPIC 4: LIKELIHOOD MODELS (GAUSSIAN PDF VS DISCRETE / BERNOULLI)
Module: Naive Bayes Classifier (Slug: 003_003_naive-bayes-classifier)
Executable Pure-Python Laboratory: Gaussian PDF & Multinomial Likelihoods
=============================================================================
"""

import math


def gaussian_pdf(x: float, mean: float, var: float, eps: float = 1e-9) -> float:
    v = var + eps
    coeff = 1.0 / math.sqrt(2.0 * math.pi * v)
    exponent = math.exp(-((x - mean) ** 2) / (2.0 * v))
    return coeff * exponent


def gaussian_log_pdf(x: float, mean: float, var: float, eps: float = 1e-9) -> float:
    v = var + eps
    return -0.5 * math.log(2.0 * math.pi * v) - ((x - mean) ** 2) / (2.0 * v)


if __name__ == "__main__":
    print("=" * 72)
    print("TOPIC 4 LAB: GAUSSIAN LIKELIHOOD COMPARISON ON MOCK EXAM SCORES")
    print("=" * 72)
    # Barrackpore batch empirical distributions:
    # Distinction: mean=84.0, var=36.0 (std=6)
    # Merit:       mean=62.0, var=64.0 (std=8)
    for score in [55.0, 72.0, 82.0, 91.0]:
        f_dist = gaussian_pdf(score, mean=84.0, var=36.0)
        f_merit = gaussian_pdf(score, mean=62.0, var=64.0)
        ratio = f_dist / f_merit
        winner = "Distinction" if ratio >= 1.0 else "Merit"
        print(f"  Score {score:4.1f} | f(x|Dist)={f_dist:.5f} vs f(x|Merit)={f_merit:.5f} | LR={ratio:6.2f}x -> {winner}")
    print("=" * 72)
