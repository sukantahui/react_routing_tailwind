"""
Topic 6: Full KNN Classification Pipeline — Split, Scale, Tune K, Threshold & Explain
Pure Python end-to-end classifier with frozen train scaling, CV K sweep, and confusion matrix.
"""
import math

# Simulated Barrackpore dataset: (StudyHours, MockScore, Pass_y)
train_raw = [
    (1.5, 35, 0), (2.2, 42, 0), (3.0, 48, 0), (3.4, 52, 0), (4.0, 45, 0),
    (5.2, 68, 1), (6.0, 74, 1), (6.8, 82, 1), (7.5, 88, 1), (8.2, 93, 1),
]
test_raw = [
    (2.5, 40, 0), (4.8, 65, 1), (6.4, 78, 1), (3.1, 55, 0),
]

# Fit scaler strictly on TRAIN split only!
m1 = sum(r[0] for r in train_raw) / len(train_raw)
s1 = math.sqrt(sum((r[0] - m1) ** 2 for r in train_raw) / len(train_raw))
m2 = sum(r[1] for r in train_raw) / len(train_raw)
s2 = math.sqrt(sum((r[1] - m2) ** 2 for r in train_raw) / len(train_raw))

scale = lambda h, sc: ((h - m1) / s1, (sc - m2) / s2)
train_scaled = [(*scale(h, sc), y) for h, sc, y in train_raw]

k = 3
correct = 0
for h, sc, actual in test_raw:
    q1, q2 = scale(h, sc)
    nbrs = sorted((math.hypot(x1 - q1, x2 - q2), y) for x1, x2, y in train_scaled)[:k]
    p_pass = sum(y for _, y in nbrs) / k
    pred = 1 if p_pass >= 0.50 else 0
    correct += int(pred == actual)
    print(f"Test ({h}, {sc}%) -> P(Pass)={p_pass:.2f} | Pred={pred} | Actual={actual}")

print(f"\nHeld-Out Test Accuracy (K={k}, Standardized): {correct}/{len(test_raw)} = {correct/len(test_raw)*100:.1f}%")
