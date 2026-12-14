"""
=============================================================================
TOPIC 7: ASSIGNMENT STEP (VORONOI NEAREST CENTROID & WCSS TRACKER)
Module: K-Means Clustering (Slug: 004_001_k-means-clustering)
=============================================================================
"""

def assignment_step(points, centroids):
    labels = []
    total_wcss = 0.0
    print(f"Running Batch Assignment against Frozen Centroids = {centroids}:")
    for idx, p in enumerate(points, 1):
        d2s = [sum((a - b) ** 2 for a, b in zip(p, c)) for c in centroids]
        best = d2s.index(min(d2s))  # argmin breaks ties deterministically by smallest index
        labels.append(best)
        total_wcss += d2s[best]
        print(f"  P{idx}{p} -> d2={[round(v, 2) for v in d2s]} => Assigned Cluster C{best} (+{d2s[best]:.2f})")
    print(f"Post-Assignment Total WCSS = {total_wcss:.2f}")
    return labels, total_wcss


if __name__ == "__main__":
    pts = [(1.5, 2.0), (3.0, 4.0), (4.5, 5.0), (6.0, 7.0), (2.0, 1.0)]
    cents = [(1.0, 1.0), (5.0, 7.0)]
    print("=" * 80)
    print("TOPIC 7 LAB: BATCH VORONOI ASSIGNMENT STEP VERIFICATION")
    print("=" * 80)
    assignment_step(pts, cents)
    print("=" * 80)

