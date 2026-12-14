import numpy as np

# Topic 5 Lab: Empirically Measuring Bias^2 vs Variance Across 60 Random Training Draws!
rng = np.random.default_rng(505)
true_f = lambda x: np.sin(1.2 * np.pi * x)  # Nonlinear smooth truth!
x_eval = np.linspace(-0.85, 0.85, 60)
y_true = true_f(x_eval)

def eval_poly_bv(deg, n_trials=60, n_train=22, sigma=0.28):
    preds = np.zeros((n_trials, len(x_eval)))
    for t in range(n_trials):
        xt = rng.uniform(-1.0, 1.0, size=n_train)
        yt = true_f(xt) + rng.normal(0, sigma, size=n_train)
        At = np.column_stack([xt ** p for p in range(deg + 1)])
        Ae = np.column_stack([x_eval ** p for p in range(deg + 1)])
        w, *_ = np.linalg.lstsq(At, yt, rcond=None)
        preds[t] = Ae @ w
    mean_pred = preds.mean(axis=0)
    bias_sq = float(np.mean((mean_pred - y_true) ** 2))
    variance = float(np.mean(np.var(preds, axis=0)))
    noise_sq = sigma ** 2
    total_mse = bias_sq + variance + noise_sq
    return bias_sq, variance, noise_sq, total_mse

if __name__ == "__main__":
    print("=" * 84)
    print("TOPIC 5 LAB: EMPIRICAL BIAS^2 + VARIANCE + NOISE DECOMPOSITION (60 DATASETS EACH)")
    print("=" * 84)
    for deg in [1, 2, 3, 5, 7, 9]:
        b2, var, n2, tot = eval_poly_bv(deg)
        tag = "HIGH BIAS!" if deg == 1 else ("OPTIMAL SWEET SPOT!" if tot < 0.14 else ("HIGH VARIANCE!" if var > 0.12 else "BALANCED"))
        print(f"Degree {deg:2d} | Bias^2: {b2:.4f} | Variance: {var:.4f} | Noise: {n2:.4f} | Total MSE: {tot:.4f} -> {tag}")
    print("=" * 84)
