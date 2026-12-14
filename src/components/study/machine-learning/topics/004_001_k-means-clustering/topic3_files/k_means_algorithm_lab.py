"""
=============================================================================
TOPIC 3: COMPLETE K-MEANS ALGORITHM (LLOYD'S ENGINE FROM SCRATCH)
Module: K-Means Clustering (Slug: 004_001_k-means-clustering)
=============================================================================
"""

from typing import List, Tuple


def lloyd_kmeans(points: List[Tuple[float, float]], init_centroids: List[Tuple[float, float]], max_iter: int = 10):
    centroids = [list(c) for c in init_centroids]
    k = len(centroids)
    labels = [-1] * len(points)

    for it in range(max_iter):
        # 1. Assignment Step
        new_labels = []
        wcss = 0.0
        for p in points:
            dists2 = [(p[0] - c[0]) ** 2 + (p[1] - c[1]) ** 2 for c in centroids]
            best_c = dists2.index(min(dists2))
            new_labels.append(best_c)
            wcss += dists2[best_c]

        print(f"  Iter {it}: WCSS = {wcss:7.3f} | Centroids = {[(round(c[0],2), round(c[1],2)) for c in centroids]}")
        if new_labels == labels:
            print(f"  -> CONVERGED CLEANLY AT ITERATION {it} (Assignments stable)!")
            break
        labels = new_labels

        # 2. Centroid Update Step
        for cid in range(k):
            members = [p for p, l in zip(points, labels) if l == cid]
            if members:
                centroids[cid][0] = sum(m[0] for m in members) / len(members)
                centroids[cid][1] = sum(m[1] for m in members) / len(members)
    return labels, centroids


if __name__ == "__main__":
    data = [(1.0, 1.0), (1.5, 2.0), (3.0, 4.0), (5.0, 7.0), (3.5, 5.0), (4.5, 5.0), (3.5, 4.5)]
    print("=" * 82)
    print("TOPIC 3 LAB: COMPLETE LLOYD'S K-MEANS LOOP CONVERGENCE TRACE (K=2)")
    print("=" * 82)
    lloyd_kmeans(data, init_centroids=[(1.0, 1.0), (5.0, 7.0)])
    print("=" * 82)

