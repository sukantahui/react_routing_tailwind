"""
=============================================================================
TOPIC 20: CLASSIFICATION EVALUATION NUMERICAL EXERCISES (5-DRILL AUTO-VERIFIER)
Module: Classification Model Evaluation (Slug: 003_004-classification-model-evaluation)
=============================================================================
"""

def drill_1_raw():
    yt = [1, 0, 1, 0, 1, 0, 0, 1]
    yp = [1, 1, 1, 0, 0, 0, 0, 1]
    tp = sum(a == 1 and b == 1 for a, b in zip(yt, yp))
    fp = sum(a == 0 and b == 1 for a, b in zip(yt, yp))
    fn = sum(a == 1 and b == 0 for a, b in zip(yt, yp))
    tn = sum(a == 0 and b == 0 for a, b in zip(yt, yp))
    print(f"Drill 1 (Raw -> CM):  [[TN={tn}, FP={fp}], [FN={fn}, TP={tp}]] (Acc={(tp+tn)/len(yt)*100:.1f}%)")


def drill_2_clean_five():
    tp, fp, fn, tn = 36, 4, 14, 46
    acc = (tp + tn) / 100
    prec = tp / (tp + fp)
    rec = tp / (tp + fn)
    spec = tn / (tn + fp)
    f1 = (2 * tp) / (2 * tp + fp + fn)
    print(f"Drill 2 (5-Metrics):  Acc={acc*100:.1f}%, Prec={prec*100:.1f}%, Rec={rec*100:.1f}%, Spec={spec*100:.1f}%, F1={f1*100:.1f}%")


def drill_3_reverse_recovery():
    n, actual_pos, rec, prec = 200, 50, 0.80, 0.50
    tp = round(rec * actual_pos)
    fn = actual_pos - tp
    pred_pos = round(tp / prec)
    fp = pred_pos - tp
    tn = n - actual_pos - fp
    print(f"Drill 3 (Recover CM): TP={tp}, FN={fn}, FP={fp}, TN={tn} -> Acc={(tp+tn)/n*100:.1f}%, Spec={tn/(tn+fp)*100:.1f}%")


def drill_4_clinical_ppv():
    n, prev, sens, spec = 1000, 0.02, 0.90, 0.95
    pos = round(n * prev)
    neg = n - pos
    tp = round(pos * sens)
    fn = pos - tp
    tn = round(neg * spec)
    fp = neg - tn
    prec = tp / (tp + fp)
    print(f"Drill 4 (2% Clinic):  TP={tp}, FP={fp}, FN={fn}, TN={tn} -> Prec(PPV)={prec*100:.2f}%, BalAcc=92.50%")


def drill_5_mcnemar():
    b, c = 15, 3
    chi2 = ((abs(b - c) - 1) ** 2) / (b + c)
    print(f"Drill 5 (McNemar):    b={b}, c={c} -> chi2 = {chi2:.2f} ({'Significant > 3.84' if chi2 > 3.84 else 'NS'})")


if __name__ == "__main__":
    print("=" * 84)
    print("TOPIC 20 LAB: COMPLETE 5-BLUEPRINT CLASSIFICATION EXAM AUTO-VERIFIER")
    print("=" * 84)
    drill_1_raw()
    drill_2_clean_five()
    drill_3_reverse_recovery()
    drill_4_clinical_ppv()
    drill_5_mcnemar()
    print("=" * 84)
