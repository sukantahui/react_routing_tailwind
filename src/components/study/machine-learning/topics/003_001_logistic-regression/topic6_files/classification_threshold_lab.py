"""
Topic 6: Classification Threshold (tau) Sweep & Cost-Optimal Cutoff Lab
Pure Python evaluation over 10 probabilities demonstrating TP/FP/TN/FN dynamics.
"""
cohort = [
    (0.14, 0), (0.23, 0), (0.34, 1), (0.42, 0), (0.48, 1),
    (0.56, 0), (0.64, 1), (0.72, 1), (0.84, 1), (0.92, 1),
]

print(f"{'Tau':>5} | {'TP':>2} {'FP':>2} {'TN':>2} {'FN':>2} | {'Acc':>5} | {'Prec':>5} | {'Rec':>5} | {'F1':>5}")
print("-" * 55)
for tau in [0.30, 0.45, 0.50, 0.65, 0.75]:
    tp = sum(1 for p, y in cohort if p >= tau and y == 1)
    fp = sum(1 for p, y in cohort if p >= tau and y == 0)
    tn = sum(1 for p, y in cohort if p < tau and y == 0)
    fn = sum(1 for p, y in cohort if p < tau and y == 1)
    acc = (tp + tn) / len(cohort)
    prec = tp / (tp + fp) if (tp + fp) else 0.0
    rec = tp / (tp + fn) if (tp + fn) else 0.0
    f1 = 2 * prec * rec / (prec + rec) if (prec + rec) else 0.0
    print(f"{tau:>5.2f} | {tp:>2} {fp:>2} {tn:>2} {fn:>2} | {acc:>5.2f} | {prec:>5.2f} | {rec:>5.2f} | {f1:>5.2f}")

c_fp, c_fn = 200.0, 1800.0
print(f"\nIf Cost(FP)=Rs {c_fp:.0f} and Cost(FN)=Rs {c_fn:.0f} -> Optimal Bayes tau* = {c_fp/(c_fp+c_fn):.2f}")
