"""
Topic 13: Worked Example 4 — Multi-Metric Model Bake-Off (Train vs Held-Out Test)
Compares Lean Model A vs Overfitted Model B on identical test splits using MAE, RMSE, MBE, and Test R^2.
"""
import math

def eval_all(y_true, y_pred):
    n = len(y_true)
    my = sum(y_true) / n
    errs = [y - yp for y, yp in zip(y_true, y_pred)]
    mbe = sum(errs) / n
    mae = sum(abs(e) for e in errs) / n
    sse = sum(e * e for e in errs)
    tss = sum((y - my) ** 2 for y in y_true)
    rmse = math.sqrt(sse / n)
    r2 = 1.0 - sse / tss
    return mbe, mae, rmse, r2

# Identical Held-Out Test Ground Truth (6 houses in Rs Lakhs)
test_y = [45.0, 52.0, 61.0, 68.0, 79.0, 88.0]
pred_A = [46.2, 50.8, 62.5, 66.4, 80.5, 86.2]  # Lean linear generalization
pred_B = [45.1, 51.9, 61.2, 67.8, 78.9, 99.5]  # Complex model memorizes train, blows up edge row 6!

print("HELD-OUT TEST COMPARISON SCORECARD (Identical 6 Test Flats):")
for label, pr in [("Model A (Lean)", pred_A), ("Model B (Complex)", pred_B)]:
    mbe, mae, rmse, r2 = eval_all(test_y, pr)
    print(f"  {label:<18} | Test_MAE={mae:4.2f}L | Test_RMSE={rmse:4.2f}L | Test_R2={r2:.4f} | Test_MBE={mbe:+5.2f}L")

print()
print("Audit Insight: Model B hit tiny misses on rows 1-5 yet missed Flat 6 by -11.5L,")
print("tripling RMSE from 1.48L (Model A) to 4.70L (Model B)! Model A sweeps MAE, RMSE & R^2 clearly.")
