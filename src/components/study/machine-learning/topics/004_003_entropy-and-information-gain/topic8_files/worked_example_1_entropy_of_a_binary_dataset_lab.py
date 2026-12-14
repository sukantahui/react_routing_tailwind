import numpy as np

# Worked Example 1: Binary Dataset Entropy [6 PASS, 4 FAIL] & Scale/Skew Comparisons
def trace_binary_entropy(label, pos, neg):
    n = pos + neg
    p, q = pos / n, neg / n
    t1 = -p * np.log2(p) if p > 0 else 0.0
    t2 = -q * np.log2(q) if q > 0 else 0.0
    h = t1 + t2
    gini = 1.0 - p**2 - q**2
    print(f"{label:24s} [{pos:4d}, {neg:4d}] | p={p:.2f}, q={q:.2f} | (+){t1:.4f} + (-){t2:.4f} = H={h:.4f} bits (Gini={gini:.4f})")

if __name__ == "__main__":
    print("=" * 90)
    print("TOPIC 8 LAB: WORKED EX 1 - BINARY DATASET ENTROPY STEP-BY-STEP TRACE")
    print("=" * 90)
    trace_binary_entropy("Pure Leaf [10, 0]",        10,   0)
    trace_binary_entropy("Skewed [9, 1]",             9,   1)
    trace_binary_entropy("Quarter [75, 25]",         75,  25)
    trace_binary_entropy("Worked Ex 1 [6, 4]",        6,   4)
    trace_binary_entropy("Swapped Ex 1 [4, 6]",       4,   6)
    trace_binary_entropy("Scaled 500x [3000, 2000]", 3000, 2000)
    trace_binary_entropy("Fair Tie [5, 5]",           5,   5)
    print("=" * 90)

