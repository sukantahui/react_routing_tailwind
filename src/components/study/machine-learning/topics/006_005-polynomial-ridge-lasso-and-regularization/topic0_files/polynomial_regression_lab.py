import numpy as np

# Topic 0 Lab: Parabolic Quadratic Recovery + Ill-Conditioned Year Centering Cure!
rng = np.random.default_rng(10)
x = np.linspace(-3.0, 3.0, 30)
y = 2.0 - 1.5 * x + 0.8 * (x ** 2) + rng.normal(0, 0.3, size=len(x))

def fit_poly_lstsq(x_in, y_in, deg):
    Phi = np.column_stack([x_in ** k for k in range(deg + 1)])
    w, _, _, _ = np.linalg.lstsq(Phi, y_in, rcond=None)
    return w, float(np.mean((Phi @ w - y_in) ** 2)), float(np.linalg.cond(Phi))

w_lin, mse_lin, _ = fit_poly_lstsq(x, y, 1)
w_quad, mse_quad, _ = fit_poly_lstsq(x, y, 2)
assert mse_quad < mse_lin * 0.25 and abs(w_quad[2] - 0.8) < 0.15

# Condition-Number Disaster on Uncentered Years (2010..2024) vs Centered (year - 2017):
yrs = np.linspace(2010, 2024, 15)
Phi_raw = np.column_stack([yrs ** k for k in range(5)])
Phi_ctr = np.column_stack([(yrs - 2017.0) ** k for k in range(5)])
cond_raw, cond_ctr = float(np.linalg.cond(Phi_raw)), float(np.linalg.cond(Phi_ctr))
assert cond_raw > 1e14 and cond_ctr < 1e4

print(f"Linear d=1 MSE={mse_lin:.3f} vs Quad d=2 MSE={mse_quad:.3f} (Recovered w={np.round(w_quad, 2).tolist()}!)")
print(f"Deg-4 Design Conditioning: Uncentered Years={cond_raw:.2e} vs Centered={cond_ctr:.1f} | PASS")
