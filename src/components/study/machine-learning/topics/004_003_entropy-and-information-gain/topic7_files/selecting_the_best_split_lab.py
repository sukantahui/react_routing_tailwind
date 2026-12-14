import numpy as np

def entropy(y):
    if len(y) == 0: return 0.0
    _, c = np.unique(y, return_counts=True)
    p = c / len(y)
    p = p[p > 0]
    return float(-np.sum(p * np.log2(p)))

def best_continuous_split(X, y, col_names):
    h_parent = entropy(y)
    candidates = []
    for j, name in enumerate(col_names):
        vals = np.sort(np.unique(X[:, j]))
        best_col_ig, best_t = -1.0, None
        for i in range(len(vals) - 1):
            t = 0.5 * (vals[i] + vals[i + 1])
            mask = X[:, j] <= t
            w_h = (mask.sum() * entropy(y[mask]) + (~mask).sum() * entropy(y[~mask])) / len(y)
            ig = h_parent - w_h
            if ig > best_col_ig:
                best_col_ig, best_t = ig, t
        candidates.append((best_col_ig, name, best_t))
        print(f"Column {name:14s} | Best Cutoff t* <= {best_t:6.1f} | Best IG = +{best_col_ig:.4f} bits")
    winner = max(candidates, key=lambda x: x[0])
    return winner

if __name__ == "__main__":
    # Mixed Scale Numeric Candidates: [Attendance%, MonthlyTuitionFees_INR, StudyHrs]
    X = np.array([
        [58, 2500, 1.5], [64, 3000, 2.0], [70, 2000, 3.0], [72, 2800, 1.8],
        [77, 2200, 4.5], [81, 3500, 5.2], [85, 2400, 6.0], [90, 2900, 7.5]
    ], dtype=float)
    y = np.array([0, 0, 0, 0,  1, 1, 1, 1])

    print("=" * 82)
    print("TOPIC 7 LAB: TWO-STAGE BEST SPLIT ELECTION ACROSS CONTINUOUS FEATURES")
    print("=" * 82)
    print(f"Parent Entropy H(S) = {entropy(y):.4f} bits (4 PASS / 4 FAIL)\n")
    best_ig, feat, thresh = best_continuous_split(X, y, ["Attendance%", "Fees_INR", "StudyHrs/wk"])
    print(f"\n>>> ELECTED WINNER SPLIT: [{feat} <= {thresh:.2f}] (Gain = +{best_ig:.4f} bits!) <<<")
    print("=" * 82)

