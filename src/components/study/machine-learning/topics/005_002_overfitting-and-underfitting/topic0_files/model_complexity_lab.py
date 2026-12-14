import numpy as np

# Topic 0 Lab: Sweeping Polynomial Model Complexity (Degrees 1..9) on True Cubic + Noise
rng = np.random.default_rng(14)
N_tr, N_te = 28, 150
x_tr = np.sort(rng.uniform(-1.0, 1.0, N_tr))
x_te = np.linspace(-0.98, 0.98, N_te)

true_curve = lambda x: 0.9 * (x ** 3) - 0.6 * x + 0.15
y_tr = true_curve(x_tr) + rng.normal(0, 0.18, N_tr)
y_te = true_curve(x_te) + rng.normal(0, 0.18, N_te)

def poly_eval(deg):
    A_tr = np.column_stack([x_tr ** p for p in range(deg + 1)])
    A_te = np.column_stack([x_te ** p for p in range(deg + 1)])
    w, *_ = np.linalg.lstsq(A_tr, y_tr, rcond=None)
    tr_mse = float(np.mean((y_tr - A_tr @ w) ** 2))
    te_mse = float(np.mean((y_te - A_te @ w) ** 2))
    return len(w), tr_mse, te_mse, float(np.linalg.norm(w))

if __name__ == "__main__":
    print("=" * 84)
    print("TOPIC 0 LAB: MODEL COMPLEXITY PROFILE ACROSS POLYNOMIAL DEGREE (TRUE = CUBIC DEG 3)")
    print("=" * 84)
    for d in [1, 2, 3, 5, 7, 9]:
        params, tr_e, te_e, wnorm = poly_eval(d)
        tag = "UNDERFIT" if d < 3 else ("SWEET SPOT!" if d == 3 else ("OVERFIT!" if te_e > 0.08 else "MILD OVERFIT"))
        print(f"Deg {d:2d} (Params={params:2d}) | Train MSE: {tr_e:.4f} | Test MSE: {te_e:.4f} | ||w||={wnorm:7.2f} -> {tag}")
    print("=" * 84)
