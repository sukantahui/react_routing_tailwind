"""
Topic 4: Root Mean Squared Error (RMSE) — Identity Proof RMSE^2 - MAE^2 = Var(|e|)
Proves RMSE >= MAE algebraically and verifies the ~1.253 Gaussian ratio vs spiky outliers.
"""
import math
import random

random.seed(11)

def summarize(errs, label):
    n = len(errs)
    abs_e = [abs(e) for e in errs]
    mae = sum(abs_e) / n
    mse = sum(e * e for e in errs) / n
    rmse = math.sqrt(mse)
    var_abs = sum((a - mae) ** 2 for a in abs_e) / n
    print(f"{label:<22} | MAE={mae:5.2f} | RMSE={rmse:5.2f} | Ratio={rmse/mae:4.2f}x | Proof: RMSE^2-MAE^2={rmse**2-mae**2:6.2f} == Var(|e|)={var_abs:6.2f}")

# 1. Constant equal errors -> RMSE == MAE strictly (ratio 1.00)
summarize([3.0, -3.0, 3.0, -3.0, 3.0, -3.0], "Uniform ±3 errors")

# 2. Normal Gaussian noise (n=2000) -> Ratio ~ sqrt(pi/2) = 1.253!
gauss_errs = [random.gauss(0.0, 4.0) for _ in range(2000)]
summarize(gauss_errs, "Gaussian N(0, 4^2)")

# 3. Normal + 1 large spike -> Ratio jumps high!
spike_errs = [1.5] * 19 + [35.0]
summarize(spike_errs, "19 small + 1 spike")
