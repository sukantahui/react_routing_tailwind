import numpy as np

# Topic 3 Lab: Healthcare Net Clinical Benefit, F2 Triage & Alert Fatigue Check
N = 1000
y_true = np.array([1]*60 + [0]*940)  # 6% ICU critical event prevalence
# Simulated predicted risks separating positives cleanly yet showing FP trade-off
rng = np.random.default_rng(11)
probs = np.concatenate([rng.beta(4.5, 2.2, 60), rng.beta(1.0, 12.0, 940)])

def net_benefit(pt):
    pred = (probs >= pt).astype(int)
    tp = np.sum((pred == 1) & (y_true == 1))
    fp = np.sum((pred == 1) & (y_true == 0))
    fn = np.sum((pred == 0) & (y_true == 1))
    nb = (tp / N) - (fp / N) * (pt / (1.0 - pt))
    prec = tp / max(1, tp + fp)
    rec = tp / max(1, tp + fn)
    f2 = (5 * prec * rec) / max(1e-9, 4 * prec + rec)
    return float(nb), float(prec), float(rec), float(f2), int(tp + fp)

nb_treat_all = (60 / N) - (940 / N) * (0.25 / 0.75)
nb25, p25, r25, f2_25, alerts25 = net_benefit(0.25)
nb60, p60, r60, f2_60, alerts60 = net_benefit(0.60)

assert nb25 > nb_treat_all and nb25 > 0.0
assert r25 > r60

print(f"Prevalence = 6.0% (60/1000) | Treat-All NetBenefit @ pt=0.25 = {nb_treat_all:.4f}")
print(f"Cutoff pt=0.25 -> Alerts={alerts25}, Prec={p25:.2f}, Rec={r25:.2f}, F2={f2_25:.3f}, NetBenefit=+{nb25:.4f}")
print(f"Cutoff pt=0.60 -> Alerts={alerts60}, Prec={p60:.2f}, Rec={r60:.2f}, F2={f2_60:.3f}, NetBenefit=+{nb60:.4f} | PASS")

