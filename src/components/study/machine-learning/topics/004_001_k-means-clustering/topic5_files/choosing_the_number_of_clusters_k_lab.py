"""
=============================================================================
TOPIC 5: CHOOSING NUMBER OF CLUSTERS K (WCSS DROP, SILHOUETTE & CH INDEX)
Module: K-Means Clustering (Slug: 004_001_k-means-clustering)
=============================================================================
"""

import math


def silhouette_mean_1d_demo(points: list[tuple[float, float]], labels: list[int]) -> float:
    k_set = set(labels)
    if len(k_set) < 2:
        return 0.0
    scores = []
    for i, (pi, li) in enumerate(zip(points, labels)):
        same = [math.hypot(pi[0] - pj[0], pi[1] - pj[1]) for j, (pj, lj) in enumerate(zip(points, labels)) if j != i and lj == li]
        a_i = sum(same) / len(same) if same else 0.0
        other_means = []
        for ck in k_set:
            if ck != li:
                dists = [math.hypot(pi[0] - pj[0], pi[1] - pj[1]) for pj, lj in zip(points, labels) if lj == ck]
                other_means.append(sum(dists) / len(dists))
        b_i = min(other_means)
        scores.append((b_i - a_i) / max(a_i, b_i) if max(a_i, b_i) > 0 else 0.0)
    return sum(scores) / len(scores)


if __name__ == "__main__":
    # Three tight 2D blobs
    data = [(1.0, 1.0), (1.3, 1.2), (1.1, 1.4), (5.0, 8.0), (5.2, 8.3), (4.8, 7.9), (9.0, 1.5), (9.2, 1.8), (8.8, 1.3)]
    print("=" * 80)
    print("TOPIC 5 LAB: SILHOUETTE AUDIT ACROSS K=2, K=3 (OPTIMAL) & K=4 (OVER-SPLIT)")
    print("=" * 80)
    lbl_k2 = [0, 0, 0, 1, 1, 1, 0, 0, 0]
    lbl_k3 = [0, 0, 0, 1, 1, 1, 2, 2, 2]
    lbl_k4 = [0, 0, 3, 1, 1, 1, 2, 2, 2]
    for k, lbls in [(2, lbl_k2), (3, lbl_k3), (4, lbl_k4)]:
        print(f"  K = {k} -> Mean Silhouette Score = {silhouette_mean_1d_demo(data, lbls):.4f}")
    print("=" * 80)

