import numpy as np

# Topic 15 Lab (Example Project 1): Complete End-to-End House Price AVM Pipeline (Zero Leak + Expm1 INR!)
rng = np.random.default_rng(1515)
n = 360
sqft = rng.uniform(550.0, 3400.0, n)
metro_km = rng.uniform(0.2, 9.0, n)
age_yr = rng.uniform(0.0, 30.0, n)

# True multiplicative real-estate market curve (skewed right tail up to luxury tier!)
log_y = 3.25 + 0.00058 * sqft - 0.085 * metro_km - 0.014 * age_yr + rng.normal(0, 0.10, n)
price_lakhs = np.exp(log_y)

# 1. Seal Chronological Future Year Holdout (last 90 recent sales) upfront!
X = np.column_stack([sqft, metro_km, age_yr])
X_pool, X_fut = X[:270], X[270:]
y_pool, y_fut = price_lakhs[:270], price_lakhs[270:]

# 2. Naive Domain Rule Baseline (Median Price/SqFt * Area learned strictly on Train_Pool!)
psf_train = float(np.median(y_pool / X_pool[:, 0]))
pred_rule_fut = psf_train * X_fut[:, 0]

# 3. 5-Fold CV Scaled Log1p-Ridge Tuning (evaluated cleanly in RAW Lakhs MAE via expm1!)
best_l2, best_cv_mae = 0.01, 1e18
folds = np.array_split(np.arange(270), 5)
for l2 in [0.01, 0.5, 5.0]:
    fold_maes = []
    for k in range(5):
        va = folds[k]; tr = np.setdiff1d(np.arange(270), va)
        mu, sd = X_pool[tr].mean(0), X_pool[tr].std(0)
        Atr = np.column_stack([np.ones(len(tr)), (X_pool[tr] - mu) / sd])
        Ava = np.column_stack([np.ones(len(va)), (X_pool[va] - mu) / sd])
        reg = np.diag([0.0, l2, l2, l2])
        w = np.linalg.solve(Atr.T @ Atr + reg, Atr.T @ np.log1p(y_pool[tr]))
        pred_inr = np.expm1(Ava @ w)
        fold_maes.append(float(np.mean(np.abs(y_pool[va] - pred_inr))))
    if np.mean(fold_maes) < best_cv_mae:
        best_cv_mae, best_l2 = float(np.mean(fold_maes)), l2

# 4. Raw-OLS Comparison + Final Refit of Log1p-Ridge on 100% Train_Pool -> Eval ONCE on 2025 Sealed Holdout!
mu, sd = X_pool.mean(0), X_pool.std(0)
Apool = np.column_stack([np.ones(270), (X_pool - mu) / sd])
Afut = np.column_stack([np.ones(90), (X_fut - mu) / sd])

w_raw = np.linalg.lstsq(Apool, y_pool, rcond=None)[0]
pred_raw_fut = Afut @ w_raw

reg = np.diag([0.0, best_l2, best_l2, best_l2])
w_log = np.linalg.solve(Apool.T @ Apool + reg, Apool.T @ np.log1p(y_pool))
pred_log_fut = np.expm1(Afut @ w_log)

def reg_stats(yt, yp):
    mae = float(np.mean(np.abs(yt - yp)))
    rmse = float(np.sqrt(np.mean((yt - yp) ** 2)))
    mdape = float(np.median(np.abs(yt - yp) / yt))
    ppe15 = float(np.mean((np.abs(yt - yp) / yt) <= 0.15))
    return mae, rmse, mdape, ppe15

st_rule = reg_stats(y_fut, pred_rule_fut)
st_raw = reg_stats(y_fut, pred_raw_fut)
st_log = reg_stats(y_fut, pred_log_fut)

assert st_log[0] < st_raw[0] and st_log[0] < st_rule[0] and st_log[2] < 0.12
print(f"2025 Future Holdout (N=90, Range Rs {y_fut.min():.1f}L-Rs {y_fut.max():.1f}L):")
print(f"  PSF Rule Baseline -> MAE=Rs {st_rule[0]:.2f}L, MdAPE={st_rule[2]:.1%}, PPE15={st_rule[3]:.1%}")
print(f"  Raw-OLS Candidate -> MAE=Rs {st_raw[0]:.2f}L, MdAPE={st_raw[2]:.1%}, PPE15={st_raw[3]:.1%}")
print(f"  Log1p-Ridge Winner -> MAE=Rs {st_log[0]:.2f}L, MdAPE={st_log[2]:.1%}, PPE15={st_log[3]:.1%} (L2={best_l2}) | PASS")

