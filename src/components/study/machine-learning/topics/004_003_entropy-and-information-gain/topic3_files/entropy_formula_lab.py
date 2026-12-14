import numpy as np

# Comparing Three Equivalent Formulations of the Shannon Entropy Formula!
def entropy_standard(counts):
    c = np.asarray(counts, dtype=float)
    p = c / c.sum()
    p = p[p > 0]  # Safe filter BEFORE log2!
    return float(-np.sum(p * np.log2(p)))

def entropy_positive_flip(counts):
    c = np.asarray(counts, dtype=float)
    n = c.sum()
    c = c[c > 0]
    return float(np.sum((c / n) * np.log2(n / c)))  # No minus sign needed!

def entropy_integer_factored(counts):
    c = np.asarray(counts, dtype=float)
    n = c.sum()
    c = c[c > 0]
    return float(np.log2(n) - np.sum(c * np.log2(c)) / n)  # Uses pure integer logs!

if __name__ == "__main__":
    print("=" * 82)
    print("TOPIC 3 LAB: VERIFYING EQUIVALENT ENTROPY FORMULAS & BASE CONVERSION")
    print("=" * 82)
    for label, vec in [("Binary [6, 4]", [6, 4]), ("PlayTennis [9, 5]", [9, 5]), ("3-Class [5, 3, 2]", [5, 3, 2]), ("Pure [11, 0]", [11, 0])]:
        h1 = entropy_standard(vec)
        h2 = entropy_positive_flip(vec)
        h3 = entropy_integer_factored(vec)
        p = np.asarray(vec, dtype=float); p = p[p > 0] / sum(vec)
        h_nats_conv = float(-np.sum(p * np.log(p)) / np.log(2))
        print(f"{label:18s} | Std={h1:.6f} | Flip={h2:.6f} | Factored={h3:.6f} | BaseConv={h_nats_conv:.6f}")
    print("=" * 82)

