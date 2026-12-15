import numpy as np

# Topic 8 Lab: House Price Prediction — Raw OLS vs Log-Transformed OLS (Inverted to Raw INR!)
rng = np.random.default_rng(44)
n = 320
sqft = rng.uniform(600.0, 3200.0, n)
metro_dist = rng.uniform(0.3, 8.0, n)
# True multiplicative market pricing (base lakhs) + luxury tail noise!
true_log_p = 3.2 + 0.00055 * sqft - 0.09 * metro_dist + rng.normal(0, 0.12, n)
price_lakhs = np.exp(true_log_p)  # Right-skewed house prices!

# Temporal split (240 past sales -> 80 recent sales)
X = np.column_stack([np.ones(n), sqft, metro_dist])
X_tr, X_te = X[:240], X[240:]
y_tr, y_te = price_lakhs[:240], price_lakhs[240:]

# Candidate A: Naive Raw-Rupee OLS (distorted by luxury outliers!)
w_raw, *_ = np.linalg.lstsq(X_tr, y_tr, rcond=None)
pred_raw = X_te @ w_raw

# Candidate B: Log1p-Target OLS + Proper expm1 Inversion cleanly!
w_log, *_ = np.linalg.lstsq(X_tr, np.log1p(y_tr), rcond=None)
pred_log_inv = np.expm1(X_te @ w_log)

def metrics_lakhs(yt, yp):
    mae = float(np.mean(np.abs(yt - yp)))
    rmse = float(np.sqrt(np.mean((yt - yp) ** 2)))
    mdape = float(np.median(np.abs(yt - yp) / yt))
    within15 = float(np.mean((np.abs(yt - yp) / yt) <= 0.15))
    return mae, rmse, mdape, within15

m_raw = metrics_lakhs(y_te, pred_raw)
m_log = metrics_lakhs(y_te, pred_log_inv)

assert m_log[0] < m_raw[0] and m_log[2] < m_raw[2]
print(f"Price Range Rs {y_te.min():.1f}L - Rs {y_te.max():.1f}L")
print(f"Raw-OLS      -> MAE=Rs {m_raw[0]:.2f}L, RMSE=Rs {m_raw[1]:.2f}L, MdAPE={m_raw[2]:.1%}, <=15%={m_raw[3]:.1%}")
print(f"Log1p+Expm1  -> MAE=Rs {m_log[0]:.2f}L, RMSE=Rs {m_log[1]:.2f}L, MdAPE={m_log[2]:.1%}, <=15%={m_log[3]:.1%} | PASS")

