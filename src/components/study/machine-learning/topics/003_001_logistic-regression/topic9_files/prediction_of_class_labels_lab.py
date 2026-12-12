"""
Topic 9: End-to-End Inference Pipeline — Frozen Scaler -> Logit -> Sigmoid -> Threshold
Demonstrates correct singleton prediction without test leakage or column-order bugs.
"""
import math

EXPECTED_COLS = ["study_hours", "attendance_pct"]
TRAIN_MEAN = {"study_hours": 5.2, "attendance_pct": 76.5}
TRAIN_STD  = {"study_hours": 2.1, "attendance_pct": 12.0}
WEIGHTS    = {"study_hours": 1.45, "attendance_pct": 0.72}
BIAS       = 0.35

def predict_student(payload, tau=0.50):
    z = BIAS
    for col in EXPECTED_COLS:
        x_scaled = (float(payload[col]) - TRAIN_MEAN[col]) / TRAIN_STD[col]
        z += WEIGHTS[col] * x_scaled
    p = 1.0 / (1.0 + math.exp(-max(min(z, 30.0), -30.0)))
    label = "PASS" if p >= tau else "FAIL"
    return {"logit_z": round(z, 3), "prob": round(p, 4), "label": label}

incoming = [
    {"name": "Susmita", "attendance_pct": 88, "study_hours": 6.5},  # Intentional key swap in JSON!
    {"name": "Debangshu", "study_hours": 3.0, "attendance_pct": 62},
]

for row in incoming:
    res = predict_student(row, tau=0.55)
    print(f"{row['name']:<10} -> z={res['logit_z']:>+6.3f} | p={res['prob']:.4f} | Decision(tau=0.55)={res['label']}")
