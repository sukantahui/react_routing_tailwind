"""
=============================================================================
TOPIC 2: SIMILARITY, SQUARED EUCLIDEAN, COSINE EQUIVALENCE & FEATURE SCALING
Module: K-Means Clustering (Slug: 004_001_k-means-clustering)
=============================================================================
"""

import math


def dist_sq(a, b):
    return sum((x - y) ** 2 for x, y in zip(a, b))


def minmax_scale(rows):
    cols = list(zip(*rows))
    mins = [min(c) for c in cols]
    maxs = [max(c) for c in cols]
    return [[(v - lo) / (hi - lo) if hi > lo else 0.0 for v, lo, hi in zip(r, mins, maxs)] for r in rows]


if __name__ == "__main__":
    # [Income(INR), Visits/mo]: A(30k,1), B(31k,15), C(90k,2)
    raw = [(30000, 1), (31000, 15), (90000, 2)]
    scaled = minmax_scale(raw)

    print("=" * 80)
    print("TOPIC 2 LAB: RAW SCALE DISTORTION VS MIN-MAX BALANCED DISTANCE")
    print("=" * 80)
    print(f"Raw Distances:    d(A,B)={math.sqrt(dist_sq(raw[0], raw[1])):8.2f}  vs  d(A,C)={math.sqrt(dist_sq(raw[0], raw[2])):8.2f}")
    print(f"Scaled [0,1]:     d(A,B)={math.sqrt(dist_sq(scaled[0], scaled[1])):8.3f}  vs  d(A,C)={math.sqrt(dist_sq(scaled[0], scaled[2])):8.3f}")

    # Cosine Equivalence Proof for L2-Normalized Text Vectors:
    t1, t2 = (3.0, 4.0), (6.0, 8.0)  # Exact same topic direction, 2x doc length!
    u1 = tuple(v / math.hypot(*t1) for v in t1)
    u2 = tuple(v / math.hypot(*t2) for v in t2)
    print(f"\nText Vectors (3,4) vs (6,8): Raw L2 = {math.sqrt(dist_sq(t1, t2)):.2f} | L2-Norm Cosine-Equiv = {math.sqrt(dist_sq(u1, u2)):.2f}!")
    print("=" * 80)

