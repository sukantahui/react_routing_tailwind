import numpy as np

def entropy(counts):
    c = np.asarray(counts, dtype=float)
    n = c.sum()
    if n == 0: return 0.0
    p = c[c > 0] / n
    return float(-np.sum(p * np.log2(p)))

def compare_weighting(parent, children):
    total_n = sum(parent)
    unweighted = float(np.mean([entropy(ch) for ch in children]))
    weighted = float(sum((sum(ch) / total_n) * entropy(ch) for ch in children))
    return entropy(parent), unweighted, weighted

if __name__ == "__main__":
    print("=" * 84)
    print("TOPIC 6 LAB: WEIGHTED CHILD ENTROPY vs UNWEIGHTED FALLACY")
    print("=" * 84)
    # 1) Play Tennis Outlook vs Humidity
    _, _, w_out = compare_weighting([9, 5], [[2,3], [4,0], [3,2]])
    _, _, w_hum = compare_weighting([9, 5], [[3,4], [6,1]])
    print(f"Play Tennis Outlook  Weighted H = {w_out:.4f} (IG = +{0.9403 - w_out:.4f})")
    print(f"Play Tennis Humidity Weighted H = {w_hum:.4f} (IG = +{0.9403 - w_hum:.4f})")

    # 2) Singleton Peel Trap: [50+, 50-] -> [1+, 0-] & [49+, 50-]
    h_p, u_bad, w_true = compare_weighting([50, 50], [[1, 0], [49, 50]])
    print(f"\nSingleton Peel Trap [1,0] & [49,50] (Parent H={h_p:.4f}):")
    print(f"  WRONG Unweighted Avg = {u_bad:.4f} (Fake Gain = +{h_p - u_bad:.4f}!!)")
    print(f"  TRUE  Weighted   Avg = {w_true:.4f} (Honest Gain = +{h_p - w_true:.4f})")
    print("=" * 84)

