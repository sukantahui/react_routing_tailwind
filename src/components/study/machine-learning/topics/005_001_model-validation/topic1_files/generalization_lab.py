import numpy as np

# Topic 1 Lab: Visualizing Generalization Across Polynomial Complexity Degrees 1..9
rng = np.random.default_rng(7)
true_fn = lambda x: np.sin(1.4 * np.pi * x) + 0.35 * x

x_tr = np.sort(rng.uniform(-1, 1, size=24))
y_tr = true_fn(x_tr) + rng.normal(0, 0.25, size=24)

x_te = np.linspace(-0.98, 0.98, 120)
y_te = true_fn(x_te) + rng.normal(0, 0.25, size=120)

def poly_design(x, deg):
    return np.column_stack([x ** p for p in range(deg + 1)])

def fit_and_eval(deg):
    A_tr = poly_design(x_tr, deg)
    A_te = poly_design(x_te, deg)
    # Least squares solution cleanly via numpy.linalg.lstsq
    w, *_ = np.linalg.lstsq(A_tr, y_tr, rcond=None)
    tr_rmse = np.sqrt(np.mean((y_tr - A_tr @ w) ** 2))
    te_rmse = np.sqrt(np.mean((y_te - A_te @ w) ** 2))
    return tr_rmse, te_rmse

if __name__ == "__main__":
    print("=" * 82)
    print("TOPIC 1 LAB: POLYNOMIAL GENERALIZATION PROFILE (BIAS -> SWEET SPOT -> VARIANCE)")
    print("=" * 82)
    for d in [1, 2, 3, 4, 6, 9]:
        tr_e, te_e = fit_and_eval(d)
        state = "HIGH BIAS (Underfit)" if d == 1 else ("HIGH VARIANCE (Overfit)" if te_e > 0.45 else "GOOD GENERALIZATION")
        print(f"Degree {d:2d} | Train RMSE: {tr_e:6.3f} | Unseen Test RMSE: {te_e:6.3f} | Regime: {state}")
    print("=" * 82)
