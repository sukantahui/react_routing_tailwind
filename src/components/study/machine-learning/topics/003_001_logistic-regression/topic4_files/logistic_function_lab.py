"""
Topic 4: Logistic (Sigmoid) Function — Safe Math, Symmetry & Derivative Lab
Pure Python demonstration without overflow errors.
"""
import math

def safe_sigmoid(z):
    if z >= 0:
        ez = math.exp(-z)
        return 1.0 / (1.0 + ez)
    ez = math.exp(z)
    return ez / (1.0 + ez)

print(f"{'Logit z':>8} | {'sigma(z)':>10} | {'sigma(-z)':>10} | {'Sum':>6} | {'Deriv s(1-s)':>12}")
print("-" * 58)
for z in [-1000.0, -4.0, -2.0, -1.0, 0.0, 1.0, 2.0, 4.0, 1000.0]:
    p_pos = safe_sigmoid(z)
    p_neg = safe_sigmoid(-z)
    deriv = p_pos * (1.0 - p_pos)
    print(f"{z:>8.1f} | {p_pos:>10.6f} | {p_neg:>10.6f} | {p_pos+p_neg:>6.3f} | {deriv:>12.6f}")
