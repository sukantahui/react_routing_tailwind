import numpy as np

# Topic 13 Lab: Fairness Audit — Disparate Impact, Equal Opportunity & Quasi-Identifier Risk
# Group A (Privileged, n=200) vs Group B (Unprivileged, n=200), identical true qualifications!
y_A = np.array([1]*100 + [0]*100)
y_B = np.array([1]*100 + [0]*100)

# Proxy-compromised model scores B systematically lower due to neighborhood/school proxy!
rng = np.random.default_rng(91)
s_A = np.concatenate([rng.normal(0.72, 0.14, 100), rng.normal(0.30, 0.15, 100)])
s_B = np.concatenate([rng.normal(0.54, 0.14, 100), rng.normal(0.22, 0.14, 100)])

def fairness_report(tau_A, tau_B):
    pA = (s_A >= tau_A).astype(int)
    pB = (s_B >= tau_B).astype(int)
    sel_A, sel_B = float(np.mean(pA)), float(np.mean(pB))
    tpr_A = float(np.mean(pA[y_A == 1]))
    tpr_B = float(np.mean(pB[y_B == 1]))
    di = sel_B / max(1e-9, sel_A)
    eo_gap = abs(tpr_A - tpr_B)
    return sel_A, sel_B, di, tpr_A, tpr_B, eo_gap

r_single = fairness_report(0.55, 0.55)
r_cal = fairness_report(0.55, 0.41)

assert r_single[2] < 0.80  # Fails Four-Fifths under blind single cutoff!
assert r_cal[2] >= 0.80 and r_cal[5] < 0.08

print(f"Blind Cutoff (0.55): Sel_A={r_single[0]:.2f}, Sel_B={r_single[1]:.2f}, DI={r_single[2]:.2f} (FAILS <0.80) | TPR Gap={r_single[5]:.2f}")
print(f"Audit-Calibrated   : Sel_A={r_cal[0]:.2f}, Sel_B={r_cal[1]:.2f}, DI={r_cal[2]:.2f} (PASS >=0.80) | TPR Gap={r_cal[5]:.2f} | PASS")

