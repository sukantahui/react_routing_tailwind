import numpy as np

# Topic 9 Lab: Safe Frozen Single-Row Inference Contract (NaN Fallback + Bayes tau* + OOD Guard + Reason Codes)
# Frozen Training Artifacts (learned strictly on Train_Pool!)
TRAIN_MEDIAN = np.array([0.34, 62.0])
TRAIN_MU = np.array([0.35, 65.0])
TRAIN_SD = np.array([0.14, 22.0])
TRAIN_W = np.array([1.25, -0.85])
TRAIN_B = -1.65
TAU_STAR = 0.15  # Bayes asymmetric threshold!

def safe_predict_one(raw_row_dict):
    feats = [raw_row_dict.get("dti", np.nan), raw_row_dict.get("income_k", np.nan)]
    arr = np.array([np.nan if v is None else float(v) for v in feats], dtype=float)
    imputed = np.where(np.isnan(arr), TRAIN_MEDIAN, arr)

    # Frozen .transform() ONLY (NEVER refit on 1 row!)
    z = (imputed - TRAIN_MU) / TRAIN_SD
    ood_flag = bool(np.any(np.abs(z) > 4.0))
    prob = float(1.0 / (1.0 + np.exp(-np.clip(float(z @ TRAIN_W + TRAIN_B), -500, 500))))
    decision = "MANUAL_OOD_REVIEW" if ood_flag else ("FLAG_HIGH_RISK" if prob >= TAU_STAR else "APPROVE")

    names = ["Debt-to-Income", "Monthly Income"]
    contribs = z * TRAIN_W
    top_driver = names[int(np.argmax(contribs))]
    return {"prob": round(prob, 4), "decision": decision, "top_risk_driver": top_driver, "ood": ood_flag}

res_clean = safe_predict_one({"dti": 0.45, "income_k": 55.0})
res_nan = safe_predict_one({"dti": 0.58, "income_k": None})     # Live missing field handled safely!
res_ood = safe_predict_one({"dti": 0.20, "income_k": 900.0})    # Extreme 38 SD outlier caught!

assert res_nan["decision"] in {"FLAG_HIGH_RISK", "APPROVE"} and not res_nan["ood"]
assert res_ood["ood"] is True and res_ood["decision"] == "MANUAL_OOD_REVIEW"

print("N=1 Normal Payload :", res_clean)
print("N=1 Missing Income :", res_nan)
print("N=1 OOD Outlier    :", res_ood)
print("Safe Frozen N=1 Inference Contract Verified | PASS")

