"""
Topic 0: Classification Concept — Why OLS Fails & Why Sigmoid Succeeds
Pure Python demonstration without external dependencies.
"""
import math

data = [
    (1.5, 0), (2.2, 0), (3.0, 0), (3.8, 0),
    (5.4, 1), (6.2, 1), (7.0, 1), (8.2, 1),
]
outlier_data = data + [(19.5, 1)]

def fit_ols(points):
    n = len(points)
    mx = sum(x for x, _ in points) / n
    my = sum(y for _, y in points) / n
    num = sum((x - mx) * (y - my) for x, y in points)
    den = sum((x - mx) ** 2 for x, _ in points)
    m = num / den
    c = my - m * mx
    return m, c

def eval_ols(points, m, c):
    wrong = sum(1 for x, y in points if (1 if m * x + c >= 0.5 else 0) != y)
    return (0.5 - c) / m, wrong

m1, c1 = fit_ols(data)
t1, w1 = eval_ols(data, m1, c1)
m2, c2 = fit_ols(outlier_data)
t2, w2 = eval_ols(outlier_data, m2, c2)

print(f"Clean Cohort OLS  -> Boundary x={t1:.2f} | Misclassified={w1}/{len(data)}")
print(f"With x=19.5 Outlier -> Boundary x={t2:.2f} | Misclassified={w2}/{len(outlier_data)} (OLS BROKEN!)")

# Logistic Sigmoid stays robust because large x saturates smoothly at ~1.0
log_w, log_b = 1.6, -7.36
log_wrong = sum(1 for x, y in outlier_data if (1 if (1/(1+math.exp(-(log_w*x+log_b)))) >= 0.5 else 0) != y)
print(f"Logistic Sigmoid  -> Boundary x=4.60 | Misclassified={log_wrong}/{len(outlier_data)} (ROBUST)")
