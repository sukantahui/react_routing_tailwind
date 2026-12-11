"""
Topic 0: Need for Model Evaluation — Dummy Baseline vs Fitted Model Benchmark
Demonstrates how evaluation verifies genuine error reduction relative to constant mean/median baselines.
"""
import math

actuals = [42.0, 47.5, 53.5, 59.0, 69.0, 73.5, 84.5, 90.0]
fitted  = [41.35, 47.25, 53.61, 60.13, 69.21, 73.75, 83.90, 89.80]
n = len(actuals)

mean_y = sum(actuals) / n
sorted_y = sorted(actuals)
median_y = 0.5 * (sorted_y[n // 2 - 1] + sorted_y[n // 2])

def metrics(y_true, y_pred):
    errs = [a - p for a, p in zip(y_true, y_pred)]
    mae = sum(abs(e) for e in errs) / len(errs)
    mse = sum(e * e for e in errs) / len(errs)
    return mae, mse, math.sqrt(mse)

d_mae, d_mse, d_rmse = metrics(actuals, [mean_y] * n)
m_mae, m_mse, m_rmse = metrics(actuals, fitted)
skill_r2 = 1.0 - m_mse / d_mse

print(f"Naive Mean Dummy (y_bar = Rs {mean_y:.2f}L): MAE={d_mae:.2f}L | RMSE={d_rmse:.2f}L")
print(f"Evaluated MLR Model                   : MAE={m_mae:.2f}L | RMSE={m_rmse:.2f}L")
print(f"Error Reduction (Skill Score = R^2)   : {skill_r2 * 100:.2f}% MSE reduced!")
