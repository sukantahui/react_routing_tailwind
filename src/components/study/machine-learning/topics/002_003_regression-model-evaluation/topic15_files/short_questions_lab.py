"""
Topic 15: Regression Model Evaluation Master Quiz & Summary Verifier
Computes Dummy Floor, MAE, MSE, RMSE, WAPE, R^2, Adj_R^2, and MBE across sample predictions.
"""
import math

y_true = [45.0, 52.0, 61.0, 68.0, 79.0, 88.0]
y_pred = [46.2, 50.8, 62.5, 66.4, 80.5, 86.2]
n, p = len(y_true), 2

errs = [y - yh for y, yh in zip(y_true, y_pred)]
mbe = sum(errs) / n
mae = sum(abs(e) for e in errs) / n
sse = sum(e * e for e in errs)
mse = sse / n
rmse = math.sqrt(mse)
my = sum(y_true) / n
tss = sum((y - my) ** 2 for y in y_true)
r2 = 1.0 - sse / tss
adj_r2 = 1.0 - ((1.0 - r2) * (n - 1)) / (n - p - 1)
wape = sum(abs(e) for e in errs) / sum(y_true) * 100.0

print(f"Eval Scorecard -> MBE={mbe:+.2f} | MAE={mae:.2f} | MSE={mse:.2f} | RMSE={rmse:.2f} | WAPE={wape:.2f}%")
print(f"Explained Share -> R^2={r2:.4f} | Adj_R^2={adj_r2:.4f} | RMSE/MAE={rmse/mae:.3f}x")
