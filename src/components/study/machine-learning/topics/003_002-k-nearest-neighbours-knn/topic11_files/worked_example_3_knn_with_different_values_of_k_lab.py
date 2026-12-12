"""
Worked Example 3: Tracing Exact Prediction Flips Across K = 1, 3, 5, 7, 9
Demonstrates Uniform Majority vs Distance-Weighted (1/d) stability on fixed neighbors.
"""

neighbors = [
    ("N1 (Noisy Outlier)", 0.45, 0),
    ("N2 (Core Peer)",     0.72, 1),
    ("N3 (Core Peer)",     0.85, 1),
    ("N4 (Core Peer)",     1.05, 1),
    ("N5 (Outer Ring)",    1.25, 0),
    ("N6 (Outer Ring)",    1.55, 0),
    ("N7 (Outer Ring)",    1.80, 0),
    ("N8 (Outer Ring)",    2.10, 0),
    ("N9 (Outer Ring)",    2.40, 0),
]

print(f"{'K':>2} | {'Uniform C1:C0':>13} | {'Uni Pred':>8} | {'Dist W1 vs W0':>17} | {'Wgt Pred':>8} | Phase")
print("-" * 78)
for k in [1, 3, 5, 7, 9]:
    sub = neighbors[:k]
    c1 = sum(1 for _, _, y in sub if y == 1)
    c0 = k - c1
    u_pred = 1 if c1 >= c0 else 0
    w1 = sum(1.0 / d for _, d, y in sub if y == 1)
    w0 = sum(1.0 / d for _, d, y in sub if y == 0)
    w_pred = 1 if w1 >= w0 else 0
    phase = "Overfit Noise" if k == 1 else ("Sweet Spot" if k in (3, 5) else "Underfit Bleed")
    print(f"{k:>2} | {f'{c1}:{c0}':>13} | {u_pred:>8} | {f'{w1:.2f} vs {w0:.2f}':>17} | {w_pred:>8} | {phase}")
