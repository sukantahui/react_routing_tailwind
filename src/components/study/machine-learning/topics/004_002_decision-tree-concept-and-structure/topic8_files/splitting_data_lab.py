import numpy as np

def gini(y):
    _, counts = np.unique(y, return_counts=True)
    p = counts / len(y)
    return float(1.0 - np.sum(p ** 2))

def entropy(y):
    _, counts = np.unique(y, return_counts=True)
    p = counts / len(y)
    p = p[p > 0]  # 0 * log2(0) = 0 safe guard!
    return float(-np.sum(p * np.log2(p)))

def misclass_error(y):
    _, counts = np.unique(y, return_counts=True)
    return float(1.0 - np.max(counts) / len(y))

if __name__ == "__main__":
    # Subtle Split Check: Parent=[8 PASS, 2 FAIL] -> Left=[6 PASS, 0 FAIL], Right=[2 PASS, 2 FAIL]
    parent = np.array([1]*8 + [0]*2)
    left   = np.array([1]*6)
    right  = np.array([1]*2 + [0]*2)

    print("=" * 84)
    print("TOPIC 8 LAB: GINI vs ENTROPY vs MISCLASSIFICATION ERROR GAIN")
    print("=" * 84)
    for name, fn in [("Gini Impurity", gini), ("Entropy (bits)", entropy), ("Misclass Error", misclass_error)]:
        ip = fn(parent)
        iw = (len(left)/len(parent))*fn(left) + (len(right)/len(parent))*fn(right)
        print(f"{name:16s} | Parent={ip:.4f} -> Weighted Children={iw:.4f} | Gain=+{ip - iw:.4f}")
    print("\nNotice: Gini & Entropy detect purity improvement cleanly while Misclass Error stays 0.0000!")
    print("=" * 84)

