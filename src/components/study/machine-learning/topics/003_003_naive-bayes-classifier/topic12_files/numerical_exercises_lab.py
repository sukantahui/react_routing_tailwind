"""
=============================================================================
TOPIC 12: NAIVE BAYES NUMERICAL EXERCISES (5 EXAM ARCHETYPE AUTO-VERIFIER)
Module: Naive Bayes Classifier (Slug: 003_003_naive-bayes-classifier)
Executable Pure-Python Laboratory: Complete Quantitative Verification Suite
=============================================================================
"""

import math


def drill_1_medical_bayes():
    # Prevalence=0.02, Sens=0.95, FPR=0.04
    tp = 0.02 * 0.95
    fp = 0.98 * 0.04
    post = tp / (tp + fp)
    print(f"Drill 1 (Medical Bayes): TP={tp:.5f}, FP={fp:.5f} => P(Disease|+)={post*100:.2f}%")


def drill_2_categorical_buy_computer():
    # Play/Buy Computer style: 9 Yes, 5 No. Query: Youth, Medium, Yes, Fair
    # Given smoothed/raw likelihoods: Yes=[2/9, 4/9, 6/9, 6/9], No=[3/5, 2/5, 1/5, 2/5]
    u_yes = (9 / 14) * (2 / 9) * (4 / 9) * (6 / 9) * (6 / 9)
    u_no  = (5 / 14) * (3 / 5) * (2 / 5) * (1 / 5) * (2 / 5)
    tot = u_yes + u_no
    print(f"Drill 2 (Buy Computer):  U_Yes={u_yes:.5f}, U_No={u_no:.5f} => Yes={u_yes/tot*100:.2f}%, No={u_no/tot*100:.2f}%")


def drill_3_text_laplace():
    # Class A (12 words), Class B (16 words), Priors 0.5/0.5, Vocab V=8, alpha=1
    # Query ["data", "bayes"]: c_A=(3, 1), c_B=(1, 0)
    u_a = 0.5 * ((3 + 1) / (12 + 8)) * ((1 + 1) / (12 + 8))
    u_b = 0.5 * ((1 + 1) / (16 + 8)) * ((0 + 1) / (16 + 8))
    tot = u_a + u_b
    print(f"Drill 3 (Text Laplace):  U_A={u_a:.6f}, U_B={u_b:.6f} => P(A)={u_a/tot*100:.2f}%, P(B)={u_b/tot*100:.2f}%")


def drill_4_gaussian_pdf():
    # Classic Male vs Female Height=6.0 ft, Weight=130 lbs (equal variance simplified check)
    def gpdf(x, mu, var):
        return (1.0 / math.sqrt(2.0 * math.pi * var)) * math.exp(-((x - mu) ** 2) / (2.0 * var))

    u_male = 0.5 * gpdf(6.0, 5.855, 0.03503) * gpdf(130, 176.25, 122.92)
    u_fem  = 0.5 * gpdf(6.0, 5.4175, 0.09722) * gpdf(130, 132.5, 558.33)
    tot = u_male + u_fem
    print(f"Drill 4 (Gaussian Height/Wt): P(Male)={u_male/tot*100:.2f}%, P(Female)={u_fem/tot*100:.2f}% (Female wins!)")


def drill_5_log_sum_exp():
    logs = {"Spam": -42.0, "Ham": -44.2, "Promo": -45.0}
    m = max(logs.values())
    exps = {k: math.exp(v - m) for k, v in logs.items()}
    s = sum(exps.values())
    probs = {k: round((v / s) * 100, 2) for k, v in exps.items()}
    print(f"Drill 5 (Log-Sum-Exp):   {probs} (Sum={sum(probs.values()):.2f}%)")


if __name__ == "__main__":
    print("=" * 76)
    print("TOPIC 12 LAB: COMPLETE 5-ARCHETYPE EXAM NUMERICAL VERIFIER")
    print("=" * 76)
    drill_1_medical_bayes()
    drill_2_categorical_buy_computer()
    drill_3_text_laplace()
    drill_4_gaussian_pdf()
    drill_5_log_sum_exp()
    print("=" * 76)
