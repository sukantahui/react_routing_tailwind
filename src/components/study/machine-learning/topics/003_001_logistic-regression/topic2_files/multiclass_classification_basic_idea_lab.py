"""
Topic 2: Multiclass Classification — OvR vs Numerically Safe Softmax
Pure Python demonstration with 3 student performance classes: Fail, Pass, Distinction.
"""
import math

def sigmoid(z):
    return 1.0 / (1.0 + math.exp(-max(min(z, 30.0), -30.0)))

def softmax(logits):
    m = max(logits)
    exps = [math.exp(z - m) for z in logits]
    s = sum(exps)
    return [e / s for e in exps]

samples = [
    ("Debangshu", 38, 62),
    ("Tuhina",    66, 78),
    ("Mahima",    91, 94),
]
labels = ["Fail (0)", "Pass (1)", "Distinction (2)"]

for name, mock, att in samples:
    z_fail = 4.2 - 0.06 * mock - 0.03 * att
    z_pass = -1.2 + 0.025 * mock + 0.015 * att
    z_dist = -7.8 + 0.078 * mock + 0.042 * att
    logits = [z_fail, z_pass, z_dist]
    ovr = [sigmoid(z) for z in logits]
    soft = softmax(logits)
    win = soft.index(max(soft))
    print(f"{name:<10} (Mock={mock}%, Att={att}%) -> OvR={[round(x,3) for x in ovr]} (sum={sum(ovr):.2f})")
    print(f"           Softmax={[round(x,3) for x in soft]} (sum={sum(soft):.2f}) => Winner: {labels[win]}\n")
