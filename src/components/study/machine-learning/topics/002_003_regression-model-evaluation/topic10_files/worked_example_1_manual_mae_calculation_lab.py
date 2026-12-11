"""
Topic 10: Worked Example 1 — Manual MAE Step-by-Step Verification
Prints the full formatted 5-row calculation table verifying MAE = 2.80 marks and dummy comparison.
"""

students = ["Susmita", "Debangshu", "Mamata", "Abhronila", "Tuhina"]
actual   = [62.0, 74.0, 68.0, 85.0, 91.0]
pred     = [60.0, 77.0, 65.0, 89.0, 89.0]
n = len(actual)

abs_sum = 0.0
signed_sum = 0.0
print("Student    | Actual | Pred | Signed e | Abs |e|")
print("-" * 48)
for name, y, yp in zip(students, actual, pred):
    e = y - yp
    ae = abs(e)
    signed_sum += e
    abs_sum += ae
    print(f"{name:<10} | {y:6.1f} | {yp:4.1f} | {e:+8.1f} | {ae:7.1f}")

mae = abs_sum / n
med_y = sorted(actual)[n // 2]
dummy_mae = sum(abs(y - med_y) for y in actual) / n

print("-" * 48)
print(f"Sums: Signed = {signed_sum:+.1f} | Abs Total = {abs_sum:.1f}")
print(f"Manual MAE = {abs_sum:.1f} / {n} = {mae:.2f} marks (vs Median Dummy MAE = {dummy_mae:.2f} marks)")
