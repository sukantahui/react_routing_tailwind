"""
Topic 1: Prediction Error — Signed Cancellation Illusion & Bias-Variance Decomposition
Demonstrates zero Mean Signed Error hiding massive errors, plus test-set drift bias detection.
"""
import math

actuals = [100.0, 200.0, 150.0, 250.0]
terrible_preds = [20.0, 280.0, 70.0, 330.0]  # Off by ±80 every single row!

signed_errs = [a - p for a, p in zip(actuals, terrible_preds)]
mbe = sum(signed_errs) / len(signed_errs)
mae = sum(abs(e) for e in signed_errs) / len(signed_errs)
rmse = math.sqrt(sum(e * e for e in signed_errs) / len(signed_errs))

print("Signed Errors:", signed_errs)
print(f"Mean Signed Bias (MBE) = {mbe:.2f}  <-- CANCELLED ILLUSION!")
print(f"Actual Error Magnitude : MAE = {mae:.2f} | RMSE = {rmse:.2f}")
print()

# Test-set shift example (e.g. sudden +25 market inflation unseen in training)
test_errs_shifted = [22.0, 28.0, 24.0, 26.0]
print(f"Shifted Test Set MBE   = +{sum(test_errs_shifted)/len(test_errs_shifted):.2f} (Systematic Under-Prediction!)")
