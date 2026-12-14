import numpy as np

# Topic 1 Lab: Detecting Sentinel -1 Trap vs Clean NaN + MissingIndicator + Ratio Prep
# Dataset: [CIBIL_raw (-1 means New-To-Credit!), LoanAmt_INR, Income_INR] -> y (1=SAFE, 0=DEFAULT)
raw_rows = [
    (760, 100000, 50000, 1), (740, 120000, 60000, 1),
    (540, 200000, 35000, 0), (520, 180000, 28000, 0),  # Low CIBIL high default risk!
    (-1,   30000, 48000, 1), (-1,   25000, 55000, 1),  # New-to-Credit safe small-loan earners!
    (-1,  300000, 22000, 0)                            # New-to-Credit risky huge-loan earner!
]

def gini(y):
    if len(y) == 0: return 0.0
    p = np.mean(y == 1)
    return 1.0 - p**2 - (1 - p)**2

def best_single_stump(X, y, names):
    pg = gini(y)
    best = (-1.0, None, None)
    for j, nm in enumerate(names):
        u = np.sort(np.unique(X[:, j]))
        for i in range(len(u) - 1):
            t = 0.5 * (u[i] + u[i+1])
            m = X[:, j] <= t
            gain = pg - (m.sum()*gini(y[m]) + (~m).sum()*gini(y[~m])) / len(y)
            if gain > best[0]: best = (gain, nm, t)
    return best

if __name__ == "__main__":
    arr = np.array(raw_rows, dtype=float)
    y = arr[:, 3]
    print("=" * 84)
    print("TOPIC 1 LAB: DATA PREP IMPACT (SENTINEL TRAP vs INDICATOR + RATIO ENGINEERING)")
    print("=" * 84)
    # 1) Dirty Raw Matrix (leaves -1 inside CIBIL, no ratio!)
    g_raw, f_raw, t_raw = best_single_stump(arr[:, :3], y, ["CIBIL_raw", "LoanAmt", "Income"])
    print(f"Dirty Raw Data Stump    => Best=[{f_raw} <= {t_raw:,.1f}] (Gain=+{g_raw:.4f})")

    # 2) Clean Engineered Matrix: [Is_NoHistory, CIBIL_imputed, Loan_to_Income_Ratio]
    is_no_hist = (arr[:, 0] == -1).astype(float)
    valid_med = np.median(arr[arr[:, 0] != -1, 0])
    cibil_clean = np.where(arr[:, 0] == -1, valid_med, arr[:, 0])
    loan_ratio = arr[:, 1] / arr[:, 2]
    X_clean = np.column_stack([is_no_hist, cibil_clean, loan_ratio])

    g_cln, f_cln, t_cln = best_single_stump(X_clean, y, ["Is_NoHist", "CIBIL_imp", "Loan_Income_Ratio"])
    print(f"Clean + Ratio Data Stump=> Best=[{f_cln} <= {t_cln:.2f}] (Gain=+{g_cln:.4f} CLEAN JUMP!)")
    print("=" * 84)
