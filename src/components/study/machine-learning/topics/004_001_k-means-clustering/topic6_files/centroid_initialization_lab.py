"""
=============================================================================
TOPIC 6: CENTROID INITIALIZATION (FORGY TRAP VS K-MEANS++ D^2 SAMPLING)
Module: K-Means Clustering (Slug: 004_001_k-means-clustering)
=============================================================================
"""

import random


def kmeans_pp_next_weights(points, chosen_seeds):
    d2_list = []
    for p in points:
        nearest_d2 = min((p[0] - s[0]) ** 2 + (p[1] - s[1]) ** 2 for s in chosen_seeds)
        d2_list.append(nearest_d2)
    tot = sum(d2_list)
    probs = [v / tot if tot > 0 else 0.0 for v in d2_list]
    return d2_list, probs


if __name__ == "__main__":
    # Cluster 1 near (0,0), Cluster 2 near (10,0), plus 1 distant outlier at (20,0)
    pts = [(0, 0), (0.5, 0.2), (10, 0), (10.2, 0.3), (9.8, -0.2), (10.1, 0.1), (20, 0)]
    chosen = [(0, 0)]
    d2, probs = kmeans_pp_next_weights(pts, chosen)
    print("=" * 82)
    print("TOPIC 6 LAB: K-MEANS++ D^2 SELECTION PROBABILITIES AFTER SEED #1 = (0,0)")
    print("=" * 82)
    for p, dist2, pr in zip(pts, d2, probs):
        print(f"  Point {str(p):<12} | Nearest D^2 = {dist2:6.2f} | Selection Prob = {pr*100:5.1f}%")
    print(f"\nCombined probability of picking INSIDE true Cluster 2 (~10,0) = {sum(probs[2:6])*100:.1f}%!")
    print("=" * 82)

