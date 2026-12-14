import numpy as np

# Visualizing Entropy as Disorder (0 -> log2 C bits) & Optimal Binary Coding Questions
def shannon_entropy(counts):
    counts = np.asarray(counts, dtype=float)
    p = counts / counts.sum()
    p = p[p > 0]
    return float(-np.sum(p * np.log2(p)))

if __name__ == "__main__":
    scenarios = [
        ("100% Pure Jar [20 Blue, 0 Red]",      [20, 0]),
        ("Skewed 90/10 Batch [18 Pass, 2 Fail]", [18, 2]),
        ("3-to-1 Ratio [15 Pass, 5 Fail]",       [15, 5]),
        ("Fair Coin 50/50 [10 Pass, 10 Fail]",   [10, 10]),
        ("Balanced 3-Class SKUs [10, 10, 10]",   [10, 10, 10]),
        ("Balanced 4-Class Suits [5, 5, 5, 5]",  [5, 5, 5, 5]),
        ("Fair 8-Sided Die [1]*8",               [1]*8),
    ]
    print("=" * 80)
    print("TOPIC 1 LAB: SHANNON ENTROPY AS DISORDER & EXPECTED YES/NO BITS")
    print("=" * 80)
    for name, vec in scenarios:
        h = shannon_entropy(vec)
        print(f"{name:40s} => H = {h:.4f} bits (max cap log2({len(vec)}) = {np.log2(len(vec)):.4f})")
    print("=" * 80)

