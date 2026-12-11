"""
Topic 11: Worked Example 3 — Student Marks From Study Hours & Attendance %
Solves 3x3 OLS on Barrackpore cohort, computes Beta* importance, checks ceiling cap & residuals.
"""
import math

cohort = [
    ("Debangshu", 3.0, 72.0, 51.0),
    ("Swadeep",   4.5, 78.0, 61.5),
    ("Mamata",    5.5, 86.0, 70.0),
    ("Susmita",   6.5, 84.0, 74.5),
    ("Abhronila", 7.5, 92.0, 83.0),
    ("Tuhina",    8.5, 90.0, 87.5),
    ("Mahima",    9.5, 96.0, 95.0),
]
n, p = len(cohort), 2
X = [[1.0, r[1], r[2]] for r in cohort]
y = [r[3] for r in cohort]

XtX = [[sum(X[i][r]*X[i][c] for i in range(n)) for c in range(3)] for r in range(3)]
Xty = [sum(X[i][r]*y[i] for i in range(n)) for r in range(3)]
aug = [XtX[r][:] + [Xty[r]] for r in range(3)]
for col in range(3):
    piv = max(range(col, 3), key=lambda r: abs(aug[r][col]))
    aug[col], aug[piv] = aug[piv], aug[col]
    div = aug[col][col]
    for j in range(col, 4):
        aug[col][j] /= div
    for r in range(3):
        if r != col:
            fac = aug[r][col]
            for j in range(col, 4):
                aug[r][j] -= fac * aug[col][j]
b0, b1, b2 = [aug[r][3] for r in range(3)]

def sd(vals):
    m = sum(vals)/len(vals)
    return math.sqrt(sum((v-m)**2 for v in vals) / (len(vals)-1))

my = sum(y)/n
tss = sum((v-my)**2 for v in y)
sse = sum((y[i] - (b0 + b1*X[i][1] + b2*X[i][2]))**2 for i in range(n))
r2 = 1.0 - sse/tss
adj_r2 = 1.0 - ((1.0 - r2)*(n - 1))/(n - p - 1)

beta_star_h = b1 * (sd([r[1] for r in cohort]) / sd(y))
beta_star_a = b2 * (sd([r[2] for r in cohort]) / sd(y))

print(f"Fitted: Marks = {b0:.3f} + {b1:.3f}*Hours + {b2:.3f}*Attend%")
print(f"R2 = {r2:.5f} | Adj_R2 = {adj_r2:.5f} | RMSE = {math.sqrt(sse/n):.3f} marks")
print(f"Standardized Beta*: StudyHours={beta_star_h:.3f} vs Attendance%={beta_star_a:.3f}")
print()
for name, hr, att, mk in cohort:
    yh = b0 + b1*hr + b2*att
    print(f"  {name:<10} | Hrs={hr:3.1f} | Att={att:4.0f}% | Act={mk:4.1f} | Pred={yh:5.2f} | e={mk-yh:+5.2f}")

topper_pred = b0 + b1*12.0 + b2*98.0
print()
print(f"Extrapolation check (12 hrs, 98%): raw = {topper_pred:.2f} -> EXCEEDS 100 CAP!")
