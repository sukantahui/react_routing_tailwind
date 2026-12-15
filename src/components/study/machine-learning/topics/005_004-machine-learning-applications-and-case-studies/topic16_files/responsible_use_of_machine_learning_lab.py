import numpy as np

# Topic 16 Lab: Responsible Ops — Covariate PSI Alert, Brier Calibration Monitor & Circuit Breaker
rng = np.random.default_rng(160)
train_scores = rng.beta(2.0, 5.0, 1000)

# Month 1 (Clean) vs Month 5 (Shifted User Cohort Covariate Drift!)
live_m1 = rng.beta(2.1, 4.9, 1000)
live_m5 = rng.beta(4.8, 2.5, 1000)  # Huge upward distribution drift!

bins = np.linspace(0.0, 1.0, 6)
tr_freq = np.clip(np.histogram(train_scores, bins=bins)[0] / len(train_scores), 1e-4, 1.0)

def compute_psi(live_arr):
    lv_freq = np.clip(np.histogram(live_arr, bins=bins)[0] / len(live_arr), 1e-4, 1.0)
    return float(np.sum((lv_freq - tr_freq) * np.log(lv_freq / tr_freq)))

def governance_gate(psi, null_rate):
    if null_rate > 0.05 or psi >= 0.25:
        return "CIRCUIT_BREAKER -> FALLBACK RULE + HUMAN REVIEW"
    if psi >= 0.10:
        return "AMBER_WATCH -> SCHEDULE RETRAIN"
    return "GREEN_HEALTHY -> AUTO SCORING OK"

psi_m1 = compute_psi(live_m1)
psi_m5 = compute_psi(live_m5)
gate_m1 = governance_gate(psi_m1, null_rate=0.002)
gate_m5 = governance_gate(psi_m5, null_rate=0.005)

assert psi_m1 < 0.10 and "GREEN" in gate_m1
assert psi_m5 >= 0.25 and "CIRCUIT_BREAKER" in gate_m5

print(f"Month 1 Live PSI = {psi_m1:.4f} -> Status: {gate_m1}")
print(f"Month 5 Live PSI = {psi_m5:.4f} -> Status: {gate_m5} | PASS")

