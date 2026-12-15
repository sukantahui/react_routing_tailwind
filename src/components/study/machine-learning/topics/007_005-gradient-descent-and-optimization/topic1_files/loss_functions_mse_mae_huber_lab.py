import numpy as np

# Topic 1 Lab: Proving Huber Outlier Resilience vs MSE Collapse + MAE Fixed-LR Bounce!
rng = np.random.default_rng(751)
x = rng.uniform(-2.0, 2.0, 100)
y_clean = 2.0 * x + 1.0 + rng.normal(0, 0.2, 100)

# Inject just 3 extreme price-typo outliers (+40.0 error on x ~ +1.5)!
y_corr = y_clean.copy()
y_corr[:3] += 45.0 * np.sign(x[:3] + 2.0)

def fit_lin_gd(loss_fn, steps=600, lr=0.05):
    w, b = 0.0, 0.0
    for _ in range(steps):
        e = (w * x + b) - y_corr
        if loss_fn == "mse":
            ge = e
        elif loss_fn == "huber":
            ge = np.clip(e, -1.0, 1.0)
        else:  # mae
            ge = np.sign(e)
        w -= lr * float(np.mean(ge * x))
        b -= lr * float(np.mean(ge))
    return w, b

w_mse, b_mse = fit_lin_gd("mse")
w_hub, b_hub = fit_lin_gd("huber")
w_mae, b_mae = fit_lin_gd("mae")

# Clean Test Evaluation against True Underlying 2.0*x + 1.0!
x_test = np.linspace(-2, 2, 50)
y_true_line = 2.0 * x_test + 1.0
err_mse = float(np.mean(np.abs((w_mse * x_test + b_mse) - y_true_line)))
err_hub = float(np.mean(np.abs((w_hub * x_test + b_hub) - y_true_line)))
assert err_hub < 0.20 and err_mse > 1.00

# 2. Prove Constant-LR MAE Bouncing vs Huber Smooth Settling on 1D Minimum (target = 0.0)
p_mae, p_hub = 0.25, 0.25
for _ in range(50):
    p_mae -= 0.20 * np.sign(p_mae)
    p_hub -= 0.20 * np.clip(p_hub, -1.0, 1.0)
assert abs(p_mae) > 0.04 and abs(p_hub) < 1e-4

print(f"Slope Fit (True=2.00) With 3 Outliers: MSE={w_mse:.2f} (Err={err_mse:.2f}) vs Huber={w_hub:.2f} (Err={err_hub:.3f}!)")
print(f"50 Steps at Constant lr=0.20 toward 0: MAE Stuck Bouncing={p_mae:+.3f} vs Huber Settled={p_hub:.2e} | PASS")
