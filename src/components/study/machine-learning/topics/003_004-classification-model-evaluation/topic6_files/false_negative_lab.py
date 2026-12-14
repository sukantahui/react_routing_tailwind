"""
=============================================================================
TOPIC 6: FALSE NEGATIVE (TYPE II ERROR), MISS RATE & F2 PRIORITIZATION
Module: Classification Model Evaluation (Slug: 003_004-classification-model-evaluation)
=============================================================================
"""

def fn_audit(name: str, tp: int, fp: int, fn: int, tn: int):
    rec = tp / (tp + fn)
    fnr = fn / (tp + fn)
    prec = tp / (tp + fp)
    f2 = (5 * prec * rec) / (4 * prec + rec)
    for_rate = fn / (tn + fn) if (tn + fn) else 0.0
    print(f"  {name:<26} | FN={fn:2d} | MissRate(FNR)={fnr*100:5.1f}% | Recall={rec*100:5.1f}% | FOR={for_rate*100:4.1f}% | F2={f2*100:5.1f}%")


if __name__ == "__main__":
    print("=" * 88)
    print("TOPIC 6 LAB: FALSE NEGATIVE AUDIT (SEPSIS TRIAGE N=200, ACTUAL POS=50)")
    print("=" * 88)
    fn_audit("Default Cutoff (tau=0.50)", tp=34, fp=6,  fn=16, tn=144)
    fn_audit("Balanced Weight Model",     tp=44, fp=15, fn=6,  tn=135)
    fn_audit("Safety Screen (tau=0.22)",  tp=48, fp=24, fn=2,  tn=126)
    print("=" * 88)
