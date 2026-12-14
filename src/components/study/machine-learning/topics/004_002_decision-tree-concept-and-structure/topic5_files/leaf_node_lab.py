import numpy as np

# Evaluating Leaf Purity, Majority Class, Empirical Prob & Laplace Smoothing
leaves = [
    {"id": "Leaf 1 (Att < 75%)",           "counts": [11, 0]},   # [FAIL=11, PASS=0]
    {"id": "Leaf 2 (Att>=75 & Mock>=50)",  "counts": [1, 18]},   # [FAIL=1,  PASS=18]
    {"id": "Leaf 3 (Mock<50 & Labs>=6)",   "counts": [0, 4]},    # [FAIL=0,  PASS=4]
    {"id": "Leaf 4 (Overfit Tiny Leaf!)",  "counts": [0, 1]},    # [FAIL=0,  PASS=1]
]

print("=" * 84)
print("TOPIC 5 LAB: LEAF PREDICTIONS, EMPIRICAL PROBABILITIES & LAPLACE SMOOTHING")
print("=" * 84)
for lf in leaves:
    fail_n, pass_n = lf["counts"]
    n_tot = fail_n + pass_n
    pred = "PASS" if pass_n >= fail_n else "FAIL"
    p_pass = pass_n / n_tot
    p_laplace = (pass_n + 1.0) / (n_tot + 2.0)  # Smooths fragile n=1 leaves!
    gini_val = 1.0 - (fail_n/n_tot)**2 - (pass_n/n_tot)**2
    print(f"{lf['id']:32s} | n={n_tot:2d} | {pred} | Emp P(PASS)={p_pass:.3f} | Smooth={p_laplace:.3f} | Gini={gini_val:.3f}")
print("=" * 84)

