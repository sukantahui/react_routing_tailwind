"""
Worked Example 2: Loan Approval Prediction & Prudent Bank Thresholding
Demonstrates unit scaling, manual probability verification, and expected Rupee profit check.
"""
import math

w_inc, w_cibil, bias = 0.045, 0.080, -8.20
applicants = [
    ("Naihati Applicant A",     40, 600),
    ("Barrackpore Applicant B", 60, 720),
    ("Salt Lake Applicant C",   80, 780),
    ("Kolkata Applicant D",    110, 810),
]

for name, inc_k, cibil in applicants:
    x2 = cibil / 10.0
    z = w_inc * inc_k + w_cibil * x2 + bias
    p = 1.0 / (1.0 + math.exp(-z))
    if p >= 0.65:
        tier = "AUTO-APPROVE"
    elif p >= 0.50:
        tier = "MANUAL REVIEW"
    else:
        tier = "REJECT"
    exp_profit = p * 15000.0 - (1.0 - p) * 60000.0
    print(f"{name:<24} | z={z:>+6.2f} | P(Safe)={p*100:5.1f}% | Tier={tier:<13} | E[Profit]=Rs {exp_profit:>+8.0f}")
