import numpy as np

# Why Decision Trees NEED Concave Splitting Criteria (Entropy/Gini) Over Accuracy!
def entropy(y):
    _, c = np.unique(y, return_counts=True)
    p = c / len(y)
    p = p[p > 0]
    return float(-np.sum(p * np.log2(p)))

def gini(y):
    _, c = np.unique(y, return_counts=True)
    p = c / len(y)
    return float(1.0 - np.sum(p ** 2))

def error_rate(y):
    _, c = np.unique(y, return_counts=True)
    return float(1.0 - np.max(c) / len(y))

if __name__ == "__main__":
    # Scenario: Imbalanced Parent [8+, 2-] -> Split isolates [6+, 0-] cleanly!
    parent = np.array([1]*8 + [0]*2)
    left   = np.array([1]*6)
    right  = np.array([1]*2 + [0]*2)

    print("=" * 80)
    print("TOPIC 0 LAB: WHY ACCURACY/ERROR RATE FAILS WHILE ENTROPY SUCCEEDS!")
    print("=" * 80)
    for label, fn in [("Entropy (bits)", entropy), ("Gini Impurity ", gini), ("Misclass Error", error_rate)]:
        ip = fn(parent)
        iw = (len(left)/len(parent))*fn(left) + (len(right)/len(parent))*fn(right)
        print(f"{label} | Parent={ip:.4f} -> Weighted Children={iw:.4f} | Gain=+{ip - iw:.4f}")
    print("\nTakeaway: Strict concavity of Entropy & Gini rewards purifying Left [6+,0-] immediately!")
    print("=" * 80)

