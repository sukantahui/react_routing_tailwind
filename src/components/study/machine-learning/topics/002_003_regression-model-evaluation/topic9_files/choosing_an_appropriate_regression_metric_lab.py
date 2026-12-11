"""
Topic 9: Choosing Appropriate Regression Metric — MAPE Disaster vs WAPE & RMSLE
Demonstrates tiny-denominator MAPE distortion (102.5%) vs volume-fair WAPE (5.2%), plus RMSLE.
"""
import math

actual = [1.0, 1000.0]     # Quiet SKU A + High-volume SKU B
pred   = [3.0,  950.0]

errs = [a - p for a, p in zip(actual, pred)]
mae = sum(abs(e) for e in errs) / len(actual)
rmse = math.sqrt(sum(e*e for e in errs) / len(actual))
mape = sum(abs(e) / a for e, a in zip(errs, actual)) / len(actual) * 100.0
wape = sum(abs(e) for e in errs) / sum(actual) * 100.0
rmsle = math.sqrt(sum((math.log1p(p) - math.log1p(a))**2 for a, p in zip(actual, pred)) / len(actual))

print(f"MAE   = {mae:.2f} units (dominated by SKU B)")
print(f"RMSE  = {rmse:.2f} units")
print(f"MAPE  = {mape:.2f}%  <-- EXPLODED BY TINY 1-UNIT SKU A (200% APE)!")
print(f"WAPE  = {wape:.2f}%   <-- TRUE AGGREGATE VOLUME MISS!")
print(f"RMSLE = {rmsle:.4f} (log-ratio distance safe even at y=0)")
