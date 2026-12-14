import numpy as np

def entropy(counts):
    c = np.asarray(counts, dtype=float)
    n = c.sum()
    if n == 0: return 0.0
    p = c[c > 0] / n
    return float(-np.sum(p * np.log2(p)))

if __name__ == "__main__":
    # Exact Parent S = [6 PASS, 4 FAIL], N = 10
    parent = [6, 4]
    h_parent = entropy(parent)

    splits = [
        ("Attendance >= 75%",    [[0, 4], [6, 0]]),
        ("StudyHours >= 4.0",    [[2, 4], [4, 0]]),
        ("BirthDay Parity Noise",[[3, 2], [3, 2]]),
    ]

    print("=" * 84)
    print(f"TOPIC 9 LAB: WORKED EX 2 - FEATURE INFORMATION GAIN (Parent [6P,4F] H={h_parent:.4f})")
    print("=" * 84)
    for fname, ch_list in splits:
        w_h = sum((sum(ch) / 10.0) * entropy(ch) for ch in ch_list)
        ig = h_parent - w_h
        pct = (ig / h_parent) * 100
        print(f"{fname:22s} | ChildWeights={(sum(ch_list[0])/10):.1f}/{(sum(ch_list[1])/10):.1f} | WeightedH={w_h:.4f} | IG=+{ig:.4f} ({pct:5.1f}% cleared)")
    print("=" * 84)

