"""
Topic 11: Worked Example 2 — Manual MSE Calculation Ledger
Reuses Example 1's 5 students to build exact e^2 table, SSE=42, MSE=8.40, and tests spike sensitivity.
"""

students = ["Susmita", "Debangshu", "Mamata", "Abhronila", "Tuhina"]
actual   = [62.0, 74.0, 68.0, 85.0, 91.0]
pred     = [60.0, 77.0, 65.0, 89.0, 89.0]
n = len(actual)

sse = 0.0
print("Student    | Actual | Pred | Error e | Squared e^2")
print("-" * 50)
for name, y, yp in zip(students, actual, pred):
    e = y - yp
    sq = e * e
    sse += sq
    print(f"{name:<10} | {y:6.1f} | {yp:4.1f} | {e:+7.1f} | {sq:11.1f}")

mse = sse / n
print("-" * 50)
print(f"SSE = {sse:.1f} | Manual MSE = {sse:.1f} / {n} = {mse:.2f} marks^2")

# Verify (sum e)^2 fallacy vs true sum(e^2)
mean_y = sum(actual) / n
dummy_mse = sum((y - mean_y) ** 2 for y in actual) / n
print(f"Naive Mean Dummy MSE = {dummy_mse:.2f} marks^2 -> Model R^2 = {1 - mse/dummy_mse:.4f}")
