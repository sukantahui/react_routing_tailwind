import numpy as np

# Topic 8 Lab: Performance Interpretation Toolkit — Binomial CI, Subgroup Slicing & Worst-OOF Forensics!
rng = np.random.default_rng(888)
N = 300
# Cohort includes Regional Slices: 0=Metro (75%), 1=Rural (25%) with unit trap in 10% Rural inputs!
region = (rng.random(N) < 0.25).astype(int)  # 0=Metro, 1=Rural
temp_c = rng.normal(37.0, 0.8, size=N)       # Body Temp in Celsius!
# BUG EXPOSED BY WORST-MISSES AUDIT: 30% of Rural clinics logged Fahrenheit (98.6) into temp column!
corrupt_mask = (region == 1) & (rng.random(N) < 0.45)
temp_logged = np.where(corrupt_mask, temp_c * 9/5 + 32, temp_c)

wbc = rng.normal(7.5, 2.2, size=N)
y_sick = ((temp_c > 37.6) | (wbc > 10.2)).astype(int)

# Suppose fitted baseline classifier predicts cleanly on healthy Celsius scale:
logit = 2.8 * (temp_logged - 37.5) + 0.65 * (wbc - 9.5)
p_hat = 1.0 / (1.0 + np.exp(-np.clip(logit, -15, 15)))
preds = (p_hat >= 0.5).astype(int)

# Log-loss per individual sample for Error Forensics!
eps = 1e-9
sample_loss = -(y_sick * np.log(np.clip(p_hat, eps, 1 - eps)) + (1 - y_sick) * np.log(np.clip(1 - p_hat, eps, 1 - eps)))

if __name__ == "__main__":
    acc_all = float(np.mean(preds == y_sick))
    se_95   = 1.96 * np.sqrt(acc_all * (1 - acc_all) / N)
    acc_m   = float(np.mean(preds[region == 0] == y_sick[region == 0])) * 100
    acc_r   = float(np.mean(preds[region == 1] == y_sick[region == 1])) * 100

    print("=" * 86)
    print("TOPIC 8 LAB: INTERPRETING BEYOND AGGREGATE ACCURACY (CI + SLICING + WORST-MISS AUDIT)")
    print("=" * 86)
    print(f"Overall Accuracy : {acc_all*100:5.1f}%  (95% Binomial CI: [{(acc_all-se_95)*100:.1f}%, {(acc_all+se_95)*100:.1f}%])")
    print(f"Subgroup Slice   : Metro Accuracy = {acc_m:5.1f}%  |  Rural Accuracy = {acc_r:5.1f}%  <- SLICE COLLAPSE EXPOSED!")
    top5 = np.argsort(sample_loss)[-5:][::-1]
    print("-" * 86)
    print("Top 5 Worst Individual Confidence Errors (Spot Exact Root Cause in Logged Temp!):")
    for idx in top5:
        reg_lbl = "Rural" if region[idx] else "Metro"
        print(f"  Row #{idx:3d} ({reg_lbl:5s}) | Logged Temp={temp_logged[idx]:6.1f} | True={y_sick[idx]} vs p_hat={p_hat[idx]:.4f} | Loss={sample_loss[idx]:.2f}")
    print("=" * 86)
