"""
Topic 2: Dependent (Y) vs Independent (X) Variable Asymmetry
Demonstrates why Line of Y on X differs from Line of X on Y and verifies b_yx * b_xy = r^2.
"""

def ols_slope_intercept(indep, dep):
    mx = sum(indep) / len(indep)
    my = sum(dep) / len(dep)
    sxx = sum((v - mx) ** 2 for v in indep)
    sxy = sum((xi - mx) * (yi - my) for xi, yi in zip(indep, dep))
    slope = sxy / sxx
    intercept = my - slope * mx
    return intercept, slope

# Experience (Years) vs Salary (INR Lakhs)
exp_x = [1, 2, 3, 4, 5, 6, 7]
sal_y = [3.4, 4.1, 4.4, 5.5, 5.9, 7.1, 7.6]

b0_yx, b1_yx = ols_slope_intercept(exp_x, sal_y)  # Y on X
b0_xy, b1_xy = ols_slope_intercept(sal_y, exp_x)  # X on Y

mx, my = sum(exp_x) / len(exp_x), sum(sal_y) / len(sal_y)
sxy = sum((x - mx) * (y - my) for x, y in zip(exp_x, sal_y))
sxx = sum((x - mx) ** 2 for x in exp_x)
syy = sum((y - my) ** 2 for y in sal_y)
r_sq = (sxy ** 2) / (sxx * syy)

print(f"Line of Y on X: Salary = {b0_yx:.3f} + {b1_yx:.4f} * Exp")
print(f"Naive inversion of Y-on-X: Exp = {-b0_yx/b1_yx:.3f} + {1/b1_yx:.4f} * Salary")
print(f"True OLS Line of X on Y: Exp = {b0_xy:.3f} + {b1_xy:.4f} * Salary")
print(f"Identity verification: b_yx * b_xy = {b1_yx * b1_xy:.6f} == r^2 = {r_sq:.6f}")
