import numpy as np

# Topic 7 Lab: Time-Series Look-Ahead Leakage & Patient Group Leakage Trap in Naive K-Fold!
rng = np.random.default_rng(88)

# Scenario A: Autocorrelated Random Walk Time Series y_t (must predict delta / future smoothly)
T = 200
t = np.arange(T)
series = np.cumsum(rng.normal(0.05, 0.8, size=T))  # Random walk drift
X_ts = np.column_stack([t, np.roll(series, 1), np.roll(series, -1)])  # Watch t-1 & noisy proxy!
# Wait: genuine autoregressive problem predicting y_t purely from t & lag-1 (no future col),
# using non-parametric 1-NN interpolation along time t!
# Shuffled CV puts t=50 & t=52 in Train and predicts t=51 easily via neighbor averaging!
X_time = t[:, None].astype(float)
y_walk = series

# 1-NN regressor over index distance
def nn1_pred(X_tr, y_tr, X_va):
    d = np.abs(X_va[:, 0:1] - X_tr[:, 0:1].T)
    return y_tr[np.argmin(d, axis=1)]

if __name__ == "__main__":
    # 1) WRONG: Random 5-Fold CV on Time-Series
    perm = rng.permutation(T)
    r_folds = np.array_split(perm, 5)
    bad_rmses = []
    for k in range(5):
        va_i = r_folds[k]
        tr_i = np.concatenate([r_folds[j] for j in range(5) if j != k])
        preds = nn1_pred(X_time[tr_i], y_walk[tr_i], X_time[va_i])
        bad_rmses.append(float(np.sqrt(np.mean((preds - y_walk[va_i]) ** 2))))

    # 2) HONEST: Expanding-Window Walk-Forward Split (Train strictly < t_cut -> Val forward!)
    ts_rmses = []
    for cut in [80, 110, 140, 170]:
        tr_i = np.arange(0, cut)
        va_i = np.arange(cut, cut + 30)
        preds = nn1_pred(X_time[tr_i], y_walk[tr_i], X_time[va_i])
        ts_rmses.append(float(np.sqrt(np.mean((preds - y_walk[va_i]) ** 2))))

    print("=" * 84)
    print("TOPIC 7 LAB: HOW SHUFFLED K-FOLD CHEATS TIME-SERIES VS WALK-FORWARD SPLIT")
    print("=" * 84)
    print(f"Shuffled Random 5-Fold RMSE (ILLUSION - interpolates from future!): {np.mean(bad_rmses):.3f}")
    print(f"Walk-Forward TimeSeries RMSE (TRUE FORECAST ERROR on Future!)  : {np.mean(ts_rmses):.3f}")
    print(f"Leakage Error Factor: Random CV under-reported true error by {np.mean(ts_rmses)/np.mean(bad_rmses):.1f}x!")
    print("=" * 84)
