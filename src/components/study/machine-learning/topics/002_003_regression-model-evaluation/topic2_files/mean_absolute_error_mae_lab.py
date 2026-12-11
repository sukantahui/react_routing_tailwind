"""
Topic 2: Mean Absolute Error (MAE) — Median Optimality & Linear Outlier Resistance
Proves sample median beats mean strictly for MAE, and contrasts linear MAE growth vs quadratic MSE.
"""

def mae(y_true, y_pred):
    return sum(abs(y - yp) for y, yp in zip(y_true, y_pred)) / len(y_true)

def mse(y_true, y_pred):
    return sum((y - yp) ** 2 for y, yp in zip(y_true, y_pred)) / len(y_true)

skewed_prices = [32.0, 35.0, 38.0, 41.0, 250.0]  # 4 normal flats + 1 luxury penthouse
n = len(skewed_prices)
mean_c = sum(skewed_prices) / n
median_c = sorted(skewed_prices)[n // 2]

print(f"Skewed Data: {skewed_prices}")
print(f"Constant MEAN   = {mean_c:.1f}L -> MAE = {mae(skewed_prices, [mean_c]*n):.2f}L | MSE = {mse(skewed_prices, [mean_c]*n):.1f}")
print(f"Constant MEDIAN = {median_c:.1f}L -> MAE = {mae(skewed_prices, [median_c]*n):.2f}L (WINS MAE!) | MSE = {mse(skewed_prices, [median_c]*n):.1f}")
print()

# Linear shift verification on 10-point batch
errs = [2.0] * 10
mae_base = sum(errs) / 10.0
errs_spike = [2.0] * 9 + [102.0]  # +100 added to last row
mae_spike = sum(errs_spike) / 10.0
print(f"Adding +100 to 1 out of 10 errors -> MAE jumps strictly by +{(mae_spike - mae_base):.2f} (= 100 / 10)!")
