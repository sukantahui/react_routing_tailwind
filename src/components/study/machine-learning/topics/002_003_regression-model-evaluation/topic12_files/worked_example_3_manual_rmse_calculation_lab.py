"""
Topic 12: Worked Example 3 — Manual RMSE Calculation & Common Mistake Traps
Verifies RMSE = sqrt(8.40) = 2.898 marks, checks RMSE >= MAE, and highlights sqrt(SSE)/n trap.
"""
import math

actual = [62.0, 74.0, 68.0, 85.0, 91.0]
pred   = [60.0, 77.0, 65.0, 89.0, 89.0]
n = len(actual)

errs = [y - yp for y, yp in zip(actual, pred)]
mae  = sum(abs(e) for e in errs) / n
sse  = sum(e * e for e in errs)
mse  = sse / n
rmse = math.sqrt(mse)

wrong_sqrt_first = math.sqrt(sse) / n
wrong_forget_div = math.sqrt(sse)

print(f"Correct Chain -> SSE={sse:.1f} -> MSE={mse:.2f} -> RMSE=sqrt({mse:.2f}) = {rmse:.4f} marks")
print(f"Sanity Audit  -> RMSE ({rmse:.2f}) >= MAE ({mae:.2f})? {rmse >= mae} | Ratio = {rmse/mae:.3f}x")
print()
print("Classic Student Traps Avoided:")
print(f"  Trap 1 (sqrt(SSE)/n): {wrong_sqrt_first:.2f} <-- Caught immediately because {wrong_sqrt_first:.2f} < MAE ({mae:.2f})!")
print(f"  Trap 2 (forgot / n) : {wrong_sqrt_first*n:.2f} (= sqrt(SSE) {wrong_forget_div:.2f}, forgot to average!)")
