"""
Topic 5: Comparison of MAE, MSE and RMSE — Model Winner Paradox Demonstration
Shows Model A winning RMSE/MSE cleanly while Model B wins MAE on identical actual observations!
"""
import math

actual = [42.0, 55.0, 63.0, 74.0, 86.0]
model_a = [40.0, 52.0, 65.0, 71.0, 82.0]   # Steady ±2..4 errors everywhere
model_b = [41.5, 54.5, 63.0, 73.5, 96.0]   # Almost zero error on 4 rows, ONE -10 spike on Row 5!

def report(name, y, yp):
    n = len(y)
    errs = [a - p for a, p in zip(y, yp)]
    mae = sum(abs(e) for e in errs) / n
    mse = sum(e * e for e in errs) / n
    rmse = math.sqrt(mse)
    print(f"{name:<8} | Errors={errs} | MAE={mae:5.2f} | MSE={mse:6.2f} | RMSE={rmse:5.2f}")

report("Model A", actual, model_a)
report("Model B", actual, model_b)
print()
print("VERDICT PARADOX:")
print("  -> Under MAE (typical miss): Model B WINS (2.30 < 2.80)!")
print("  -> Under MSE & RMSE (big-miss aversion): Model A WINS (2.90 < 4.49)!")
