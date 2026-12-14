"""
=============================================================================
TOPIC 18: WORKED EXAMPLE 5 - CALCULATING F1, F0.5, F2 & 3x3 MACRO/WEIGHTED F1
Module: Classification Model Evaluation (Slug: 003_004-classification-model-evaluation)
=============================================================================
"""

def f_beta(prec: float, rec: float, beta: float) -> float:
    b2 = beta ** 2
    denom = b2 * prec + rec
    return ((1 + b2) * prec * rec) / denom if denom > 0 else 0.0


def solve_worked_f1():
    tn, fp, fn, tp = 45, 10, 5, 40
    p = tp / (tp + fp)
    r = tp / (tp + fn)
    f1_count = (2 * tp) / (2 * tp + fp + fn)
    f1_rate = f_beta(p, r, 1.0)
    f05 = f_beta(p, r, 0.5)
    f2 = f_beta(p, r, 2.0)
    am = 0.5 * (p + r)
    assert abs(f1_count - f1_rate) < 1e-12
    print(f"Binary Worked Matrix [[45, 10], [5, 40]]: P={p*100:.2f}%, R={r*100:.2f}%")
    print(f"  Arithmetic Mean (Wrong) = {am*100:.2f}%")
    print(f"  Exact F1 (80/95)        = {f1_count*100:.2f}%")
    print(f"  F0.5 (Prec focus)       = {f05*100:.2f}% | F2 (Rec focus) = {f2*100:.2f}%\n")

    cm3 = [[20, 2, 1], [2, 12, 1], [2, 2, 18]]
    n_tot = sum(sum(row) for row in cm3)
    f1s, supps = [], []
    for k, name in enumerate(["Ham", "Promo", "Spam"]):
        tp_k = cm3[k][k]
        fp_k = sum(cm3[r_i][k] for r_i in range(3) if r_i != k)
        fn_k = sum(cm3[k][c_i] for c_i in range(3) if c_i != k)
        f1_k = (2 * tp_k) / (2 * tp_k + fp_k + fn_k)
        f1s.append(f1_k)
        supps.append(sum(cm3[k]))
        print(f"  Class {name:<5}: TP={tp_k}, FP={fp_k}, FN={fn_k} -> F1 = {f1_k*100:.2f}% (Support={sum(cm3[k])})")
    macro = sum(f1s) / 3
    weighted = sum((s / n_tot) * f for s, f in zip(supps, f1s))
    micro = sum(cm3[k][k] for k in range(3)) / n_tot
    print(f"  Macro-F1={macro*100:.2f}% | Weighted-F1={weighted*100:.2f}% | Micro-F1(Acc)={micro*100:.2f}%")


if __name__ == "__main__":
    print("=" * 82)
    print("TOPIC 18 LAB: WORKED F1-SCORE, COUNT SHORTCUT & MULTI-CLASS F1 SUITE")
    print("=" * 82)
    solve_worked_f1()
    print("=" * 82)
