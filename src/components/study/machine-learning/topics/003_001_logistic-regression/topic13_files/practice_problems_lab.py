"""
Topic 13: Practice Problems — Self-Checking Numerical & Gradient Verification Suite
Run cleanly to verify all 5 exam drill archetypes in Python.
"""
import math

# Drill 1: Forward Check (z = 0.6*6 + 0.05*80 - 5.5)
z1 = 0.6 * 6 + 0.05 * 80 - 5.5
p1 = 1.0 / (1.0 + math.exp(-z1))
print(f"Drill 1 (Forward): z={z1:.2f} -> p={p1:.4f} | Reverse Check ln(p/(1-p))={math.log(p1/(1-p1)):.2f}")

# Drill 2: Inverse Boundary Check for p = 0.80 under z = 2x - 6
x_star = (6.0 + math.log(0.80 / 0.20)) / 2.0
print(f"Drill 2 (Inverse): x* for p=0.80 is {x_star:.4f} (Check p={1/(1+math.exp(-(2*x_star-6))):.4f})")

# Drill 3: Single Batch Gradient Descent Step (2 samples)
w, b, lr = 0.5, 0.0, 1.0
samples = [(2.0, 1), (-1.0, 0)]
probs = [0.7, 0.4]  # Hypothetical given model probabilities for hand-drill match
gw = sum((p - y) * x for (x, y), p in zip(samples, probs)) / len(samples)
print(f"Drill 3 (GD Step): grad_w={gw:+.3f} -> w_new = {w - lr * gw:.3f}")

# Drill 4: Confusion Tally Check (TP=40, FP=10, TN=35, FN=15)
tp, fp, tn, fn = 40, 10, 35, 15
prec = tp / (tp + fp)
rec = tp / (tp + fn)
f1 = 2 * prec * rec / (prec + rec)
print(f"Drill 4 (Metrics): Acc={(tp+tn)/100:.2f} | Prec={prec:.3f} | Rec={rec:.3f} | F1={f1:.3f}")
