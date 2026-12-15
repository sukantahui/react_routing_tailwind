import numpy as np

# Topic 12 Lab: Numeric Coordinates for Key ML Evaluation Charts (Calibration Curve + Cumulative Gain + Error Bins)
rng = np.random.default_rng(1212)
n = 1000
x_lat = rng.normal(-1.8, 2.2, n)
p_model = 1.0 / (1.0 + np.exp(-x_lat))
y_t = (rng.uniform(0, 1, n) < p_model).astype(int)

# 1. Reliability / Calibration Curve (5 probability quintile bins)
edges = np.linspace(0.0, 1.0, 6)
print("CHART 1 - RELIABILITY CALIBRATION DATA (Predicted Mean vs Empirical True Rate):")
cal_errors = []
for i in range(5):
    m = (p_model >= edges[i]) & (p_model < edges[i + 1] + (0.01 if i == 4 else 0.0))
    if np.any(m):
        xp, yp = float(np.mean(p_model[m])), float(np.mean(y_t[m]))
        cal_errors.append(abs(xp - yp))
        print(f"  Bin [{edges[i]:.1f}..{edges[i+1]:.1f}] (n={m.sum():3d}): Pred={xp:.3f} vs Empirical={yp:.3f} | Gap={yp-xp:+.3f}")

# 2. Cumulative Gain Chart coordinates (Top 10%, 20%, 30%, 50%, 100%)
order = np.argsort(-p_model)
tot_pos = max(1, int(y_t.sum()))
print("CHART 2 - CUMULATIVE GAIN LIFT POINTS:")
gains = {}
for pct in [0.10, 0.20, 0.30, 0.50, 1.00]:
    k = int(pct * n)
    gain = float(np.sum(y_t[order[:k]]) / tot_pos)
    gains[pct] = gain
    bar = "#" * int(gain * 24)
    print(f"  Top {int(pct*100):3d}% Scored -> Captures {gain:5.1%} Positives (vs Random {int(pct*100):3d}%) [{bar:24s}]")

assert gains[0.20] > 0.50 and np.mean(cal_errors) < 0.15
print("Visualization summary tables ready cleanly without misleading axes! PASS")

