"""
Topic 3: Logistic Regression — Two-Stage Linear Score -> Sigmoid -> Decision
Pure Python implementation comparing weights and calibrated probabilities.
"""
import math

def sigmoid(z):
    return 1.0 / (1.0 + math.exp(-max(min(z, 30.0), -30.0)))

# Trained Barrackpore Banking Risk Model: x = [Income(Lakhs/yr), CIBIL/100]
weights = [0.42, 0.95]
bias = -8.60

applicants = [
    ("Swadeep (Chandan Pukur)", 4.8, 6.2),
    ("Mamata (Barrackpore)",    9.5, 7.6),
    ("Abhronila (Jadavpur)",    6.0, 8.1),
    ("Debangshu (Salt Lake)",   3.5, 5.4),
]

print(f"Model: z = {weights[0]}*Income + {weights[1]}*(CIBIL/100) + ({bias})\n")
for name, inc, cib in applicants:
    z = weights[0] * inc + weights[1] * cib + bias
    p = sigmoid(z)
    decision = "APPROVED (1)" if p >= 0.5 else "REJECTED (0)"
    print(f"{name:<25} | z={z:>+6.3f} | p={p:.4f} ({p*100:5.1f}%) | {decision}")
