"""
Topic 3: Mean Squared Error (MSE) — Smooth Convexity, Bias²+Var Identity & Typo Hijack
Verifies MSE = Bias^2 + ErrorVar and demonstrates how one single typo hijacks >95% of total MSE.
"""

def compute_mse(y_true, y_pred):
    errs = [a - p for a, p in zip(y_true, y_pred)]
    n = len(errs)
    mse_val = sum(e * e for e in errs) / n
    mbe = sum(errs) / n
    err_var = sum((e - mbe) ** 2 for e in errs) / n
    return mse_val, mbe, err_var

actual = [40.0, 45.0, 52.0, 58.0, 65.0, 70.0]
pred   = [42.0, 44.0, 50.0, 61.0, 63.0, 68.0]  # mild ±1..3L misses
mse_clean, mbe, ev = compute_mse(actual, pred)
print(f"Clean Batch -> MSE={mse_clean:.3f} (Bias^2 + Var = {mbe**2 + ev:.3f} exact match!)")

# Inject one decimal typo on row 6: actual typed 700 instead of 70!
actual_typo = actual[:-1] + [700.0]
mse_typo, _, _ = compute_mse(actual_typo, pred)
row6_share = ((700.0 - 68.0) ** 2 / 6.0) / mse_typo * 100.0
print(f"Typo Batch  -> MSE exploded from {mse_clean:.2f} to {mse_typo:,.1f} ({row6_share:.2f}% from row 6 alone!)")
