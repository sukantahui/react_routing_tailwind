"""
=============================================================================
TOPIC 9: WORKED EXAMPLE 1 - SIMPLE CATEGORICAL NAIVE BAYES (14-DAY WEATHER)
Module: Naive Bayes Classifier (Slug: 003_003_naive-bayes-classifier)
Executable Pure-Python Laboratory: Exact Fractions, Normalization & Overcast Fix
=============================================================================
"""

from collections import Counter, defaultdict

WEATHER_14 = [
    ("Sunny",    "Hot",  "High",   "Weak",   "No"),
    ("Sunny",    "Hot",  "High",   "Strong", "No"),
    ("Overcast", "Hot",  "High",   "Weak",   "Yes"),
    ("Rain",     "Mild", "High",   "Weak",   "Yes"),
    ("Rain",     "Cool", "Normal", "Weak",   "Yes"),
    ("Rain",     "Cool", "Normal", "Strong", "No"),
    ("Overcast", "Cool", "Normal", "Strong", "Yes"),
    ("Sunny",    "Mild", "High",   "Weak",   "No"),
    ("Sunny",    "Cool", "Normal", "Weak",   "Yes"),
    ("Rain",     "Mild", "Normal", "Weak",   "Yes"),
    ("Sunny",    "Mild", "Normal", "Strong", "Yes"),
    ("Overcast", "Mild", "High",   "Strong", "Yes"),
    ("Overcast", "Hot",  "Normal", "Weak",   "Yes"),
    ("Rain",     "Mild", "High",   "Strong", "No"),
]

FEATURES = ["Outlook", "Temp", "Humidity", "Wind"]


def solve_categorical_nb(query, alpha=0.0):
    n = len(WEATHER_14)
    cls_counts = Counter(row[4] for row in WEATHER_14)
    attr_domains = [set(row[i] for row in WEATHER_14) for i in range(4)]

    scores = {}
    for cls in ["Yes", "No"]:
        prior = cls_counts[cls] / n
        prob = prior
        details = [f"P({cls})={cls_counts[cls]}/{n}"]
        for i in range(4):
            match = sum(1 for row in WEATHER_14 if row[4] == cls and row[i] == query[i])
            k_i = len(attr_domains[i])
            cond_p = (match + alpha) / (cls_counts[cls] + alpha * k_i)
            prob *= cond_p
            details.append(f"P({query[i]}|{cls})={cond_p:.4f}")
        scores[cls] = prob
        print(f"  Class {cls:<3} | " + " * ".join(details) + f" => U={prob:.6f}")

    tot = scores["Yes"] + scores["No"]
    p_yes = scores["Yes"] / tot
    p_no = scores["No"] / tot
    print(f"  Normalized => P(Yes|X) = {p_yes*100:.2f}%, P(No|X) = {p_no*100:.2f}% | Verdict: {'Yes' if p_yes >= p_no else 'No'}\n")


if __name__ == "__main__":
    print("=" * 76)
    print("TOPIC 9 LAB: CLASSIC 14-DAY WEATHER PLAY CRICKET WORKED EXAMPLE")
    print("=" * 76)
    q1 = ("Sunny", "Cool", "High", "Strong")
    print(f"Query 1 (Exam Standard, alpha=0): {q1}")
    solve_categorical_nb(q1, alpha=0.0)

    q2 = ("Overcast", "Cool", "High", "Strong")
    print(f"Query 2 Zero-Trap Check WITHOUT smoothing (alpha=0): {q2}")
    solve_categorical_nb(q2, alpha=0.0)

    print(f"Query 2 FIXED WITH Categorical Laplace Smoothing (alpha=1.0): {q2}")
    solve_categorical_nb(q2, alpha=1.0)
    print("=" * 76)
