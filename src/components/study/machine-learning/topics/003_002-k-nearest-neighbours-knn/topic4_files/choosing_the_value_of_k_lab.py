"""
Topic 4: Choosing Hyperparameter K — Bias-Variance Error Curve Simulation
Demonstrates fake 0% training error at K=1 vs true optimal validation K* on noisy data.
"""
import math
import random

random.seed(7)
# Create noisy 2D cohort: x1+x2 > 10 => Class 1, plus 10% label flips!
def gen_points(n):
    pts = []
    for _ in range(n):
        x1, x2 = random.uniform(1, 9), random.uniform(1, 9)
        y = 1 if (x1 + x2) > 10.0 else 0
        if random.random() < 0.12:
            y = 1 - y  # 12% label noise
        pts.append((x1, x2, y))
    return pts

train_pts = gen_points(120)
val_pts = gen_points(120)

def knn_error(ref, eval_set, k):
    wrong = 0
    for q1, q2, true_y in eval_set:
        dists = sorted((math.hypot(x1 - q1, x2 - q2), y) for x1, x2, y in ref)
        votes = sum(y for _, y in dists[:k])
        pred = 1 if votes > k / 2.0 else 0
        if pred != true_y:
            wrong += 1
    return wrong / len(eval_set)

print(f"{'K':>3} | {'Train Err (Fake!)':>18} | {'Val Err (Honest!)':>18} | Regime")
print("-" * 64)
for k in [1, 3, 5, 9, 15, 35, 81]:
    tr_e = knn_error(train_pts, train_pts, k)
    va_e = knn_error(train_pts, val_pts, k)
    note = "Overfit!" if k == 1 else ("Underfit!" if k >= 35 else "Sweet Spot / Balanced")
    print(f"{k:>3} | {tr_e*100:>17.1f}% | {va_e*100:>17.1f}% | {note}")
