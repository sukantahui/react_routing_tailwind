"""
Worked Example 3: Customer Churn Prediction & Retention ROI Thresholding
Pure Python demonstration evaluating Odds Ratios, Recall cutoff tau=0.35, and Net Rupee ROI.
"""
import math

w_tickets, w_hike, bias = 0.72, 0.06, -3.20
subscribers = [
    ("Swadeep (Barrackpore)",   0,  5, 0),
    ("Tuhina (Shyamnagar)",     2, 15, 0),
    ("Susmita (Ichapur)",       3, 10, 1),
    ("Debangshu (Salt Lake)",   5, 25, 1),
]

print(f"Ticket Odds Ratio = exp(0.72) = {math.exp(w_tickets):.2f}x churn odds per ticket\n")
for name, tix, hike, actual in subscribers:
    z = w_tickets * tix + w_hike * hike + bias
    p = 1.0 / (1.0 + math.exp(-z))
    act_35 = "OFFER SENT" if p >= 0.35 else "NO OFFER"
    act_50 = "OFFER SENT" if p >= 0.50 else "MISSED!"
    print(f"{name:<24} | z={z:>+6.2f} | P(Churn)={p*100:5.1f}% | tau=0.35:{act_35:<10} | tau=0.50:{act_50} (Actual={actual})")
