"""
Topic 8: Training Logistic Regression From Scratch Using Gradient Descent
Minimizes Binary Cross-Entropy + L2 Penalty on scaled Barrackpore student data.
"""
import math

# Features: (Hours_scaled, Attendance_scaled, Passed_y)
raw = [
    (2.0, 55, 0), (3.0, 60, 0), (3.5, 68, 0), (4.0, 72, 0),
    (5.5, 78, 1), (6.5, 84, 1), (7.5, 88, 1), (8.5, 94, 1),
]
n = len(raw)
m1 = sum(r[0] for r in raw) / n
s1 = math.sqrt(sum((r[0] - m1) ** 2 for r in raw) / n)
m2 = sum(r[1] for r in raw) / n
s2 = math.sqrt(sum((r[1] - m2) ** 2 for r in raw) / n)

dataset = [((r[0] - m1) / s1, (r[1] - m2) / s2, r[2]) for r in raw]
w1, w2, b = 0.0, 0.0, 0.0
lr, lam = 0.5, 0.05

def sigmoid(z):
    return 1.0 / (1.0 + math.exp(-max(min(z, 30.0), -30.0)))

for epoch in range(0, 101):
    loss, gw1, gw2, gb = 0.0, 0.0, 0.0, 0.0
    for x1, x2, y in dataset:
        p = min(max(sigmoid(w1 * x1 + w2 * x2 + b), 1e-15), 1 - 1e-15)
        loss += -(y * math.log(p) + (1 - y) * math.log(1 - p))
        err = p - y
        gw1 += err * x1
        gw2 += err * x2
        gb += err
    loss = loss / n + (lam / (2 * n)) * (w1 * w1 + w2 * w2)
    if epoch in (0, 10, 25, 50, 100):
        print(f"Epoch {epoch:>3} | LogLoss={loss:.4f} | w=[{w1:.3f}, {w2:.3f}] | b={b:.3f}")
    w1 -= lr * (gw1 / n + (lam / n) * w1)
    w2 -= lr * (gw2 / n + (lam / n) * w2)
    b  -= lr * (gb / n)
