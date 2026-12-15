import numpy as np

# Topic 3 Lab: Train-Only Winsorizer + Indicator-Preserving Median Imputer (Zero Test Leak!)
rng = np.random.default_rng(33)
# 100 Train rows + 40 Test rows with one corrupted sensor glitch (-5.0) & legitimate high outlier + informative NaNs
x_tr = np.concatenate([rng.normal(50, 8, 92), [np.nan]*6, [-5.0, 260.0]])
x_te = np.concatenate([rng.normal(50, 8, 36), [np.nan]*3, [310.0]])

# Step 1 (Stateless Domain Repair): Impossible negative value (-5.0) -> NaN
x_tr_stateless = np.where(x_tr < 0, np.nan, x_tr)
x_te_stateless = np.where(x_te < 0, np.nan, x_te)

# Step 2 (Stateful Fit strictly on Train!): Compute missingness flags, Train Median & 95th Cap
miss_tr = np.isnan(x_tr_stateless).astype(float)
miss_te = np.isnan(x_te_stateless).astype(float)

train_valid = x_tr_stateless[~np.isnan(x_tr_stateless)]
med_tr = float(np.median(train_valid))
lo_tr, hi_tr = float(np.quantile(train_valid, 0.02)), float(np.quantile(train_valid, 0.98))

x_tr_clean = np.clip(np.where(np.isnan(x_tr_stateless), med_tr, x_tr_stateless), lo_tr, hi_tr)
x_te_clean = np.clip(np.where(np.isnan(x_te_stateless), med_tr, x_te_stateless), lo_tr, hi_tr)

assert not np.any(np.isnan(x_tr_clean)) and not np.any(np.isnan(x_te_clean))
assert x_te_clean.max() <= hi_tr + 1e-9  # Legitimate Test outlier capped cleanly using Train boundary only!
assert int(miss_tr.sum()) == 7  # 6 NaNs + 1 impossible (-5.0) captured!

print(f"Train Imputed Median={med_tr:.2f} | Train Clip=[{lo_tr:.1f}, {hi_tr:.1f}]")
print(f"Test Max Original=310.0 -> Capped Safely to {x_te_clean.max():.1f} | Test Missing Flags Preserved={int(miss_te.sum())} | PASS")

