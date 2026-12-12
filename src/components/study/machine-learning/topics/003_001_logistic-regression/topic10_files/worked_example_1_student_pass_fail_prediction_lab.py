"""
Worked Example 1: Student Pass/Fail Prediction Using Logistic Regression
Full step-by-step calculation of Logit z, e^(-z), Sigmoid p, Odds, and Decision.
"""
import math

w_hours, w_attend, bias = 0.85, 0.04, -6.80
cohort = [
    ("Swadeep (Shyamnagar)",    2.0, 60, 0),
    ("Debangshu (Chandan P.)",  4.0, 75, 0),
    ("Tuhina (Ichapur)",        5.0, 80, 1),
    ("Mahima (Barrackpore)",    7.0, 92, 1),
]

print("Model: z = 0.85*Hours + 0.04*Attendance - 6.80\n")
for name, hrs, att, actual in cohort:
    z = w_hours * hrs + w_attend * att + bias
    p = 1.0 / (1.0 + math.exp(-z))
    odds = p / (1.0 - p)
    pred = 1 if p >= 0.50 else 0
    print(f"{name:<24} | z={z:>+6.2f} | p={p:.4f} ({p*100:5.1f}%) | Odds={odds:5.2f} | Pred={pred} (Actual={actual})")
