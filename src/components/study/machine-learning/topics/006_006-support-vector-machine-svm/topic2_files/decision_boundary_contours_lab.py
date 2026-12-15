import numpy as np

# Topic 2 Lab: Decision Boundary (f=0) vs Margin Gutters (f=+-1) & Quadratic Lifted Contour
w = np.array([1.0, 1.0])
b = -4.0   # Decision boundary: x1 + x2 = 4

queries = np.array([
    [1.0, 1.0],   # f = -2.0 -> -1 confident
    [1.8, 1.8],   # f = -0.4 -> -1 inside margin!
    [2.0, 2.0],   # f =  0.0 -> dead ON decision boundary
    [2.3, 2.1],   # f = +0.4 -> +1 inside margin!
    [3.5, 3.0],   # f = +2.5 -> +1 confident
])

scores = queries @ w + b
preds = np.where(scores >= 0, 1, -1)
zones = []
for s in scores:
    if abs(s) < 1e-9:
        zones.append("ON_DECISION_BOUNDARY")
    elif abs(s) < 1.0:
        zones.append("INSIDE_MARGIN_CORRIDOR")
    else:
        zones.append("CONFIDENT_OUTSIDE_GUTTER")

assert list(preds) == [-1, -1, 1, 1, 1]
assert zones[1] == "INSIDE_MARGIN_CORRIDOR" and zones[2] == "ON_DECISION_BOUNDARY" and zones[3] == "INSIDE_MARGIN_CORRIDOR"

# Bonus Check: ROC ranking threshold sweep accuracy using continuous scores vs clipped binary!
rng = np.random.default_rng(12)
X_ring = rng.uniform(-2.0, 2.0, size=(200, 2))
# Non-linear circular boundary x1^2 + x2^2 <= 1.5 -> +1 inside, -1 outside:
y_ring = np.where((X_ring[:, 0] ** 2 + X_ring[:, 1] ** 2) <= 1.5, 1, -1)
# Lifted quadratic weights w_q = [-1, -1], b_q = 1.5 -> f(x) = 1.5 - (x1^2 + x2^2)
f_quad = 1.5 - (X_ring[:, 0] ** 2 + X_ring[:, 1] ** 2)
acc_quad = float(np.mean(np.where(f_quad >= 0, 1, -1) == y_ring))
assert acc_quad == 1.0

for i, (pt, sc, pr, zn) in enumerate(zip(queries, scores, preds, zones)):
    print(f"Q{i+1} {pt.tolist()} -> f(x)={sc:+5.2f} | Pred={pr:+2d} | Zone={zn}")
print(f"Curved Circular Decision Boundary via Lifted Linear Rule Acc = {acc_quad:.2%} | PASS")
