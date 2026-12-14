import numpy as np

def entropy(counts):
    c = np.asarray(counts, dtype=float)
    p = c[c > 0] / c.sum()
    return float(-np.sum(p * np.log2(p)))

if __name__ == "__main__":
    print("=" * 84)
    print("TOPIC 11 LAB: NUMERICAL EXERCISES ON ENTROPY, INFO GAIN & GAIN RATIO")
    print("=" * 84)

    # Drill 1: Exact Dyadic 4-Class [8, 4, 2, 2]
    h_dyadic = entropy([8, 4, 2, 2])
    print(f"Drill 1 (Dyadic [8,4,2,2])  => H = {h_dyadic:.4f} bits (max 2.0000)")

    # Drill 2: Weighted IG [10+, 6-] -> Left [8+, 2-], Right [2+, 4-]
    hp = entropy([10, 6])
    hl, hr = entropy([8, 2]), entropy([2, 4])
    wh = (10/16)*hl + (6/16)*hr
    ig = hp - wh
    print(f"\nDrill 2 (Split [10,6])      => H_par={hp:.4f} | H_L={hl:.4f}, H_R={hr:.4f}")
    print(f"                               Weighted H = {wh:.4f} => Exact IG = +{ig:.4f} bits")

    # Drill 3: SplitInfo & Gain Ratio for [10, 6] branch sizes
    si = entropy([10, 6])
    gr = ig / si
    print(f"\nDrill 3 (Gain Ratio)        => SplitInfo([10, 6]) = {si:.4f} => GainRatio = {gr:.4f}")

    # Drill 4: Self-Info & Nats->Bits conversion
    i_rare = -np.log2(1 / 64)
    h_nats = float(-np.sum(np.array([5/8, 3/8]) * np.log([5/8, 3/8])))
    print(f"\nDrill 4 (I & Base Convert)  => I(1/64)={i_rare:.1f} bits | {h_nats:.4f} nats / ln(2) = {h_nats/np.log(2):.4f} bits")
    print("=" * 84)

