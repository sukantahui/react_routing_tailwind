"""
=============================================================================
TOPIC 1: UNSUPERVISED LEARNING (VECTOR QUANTIZATION & ID LEAK GUARD)
Module: K-Means Clustering (Slug: 004_001_k-means-clustering)
=============================================================================
"""

def assign_closest(points, centroids):
    labels = []
    for p in points:
        dists = [sum((a - b) ** 2 for a, b in zip(p, c)) for c in centroids]
        labels.append(dists.index(min(dists)))
    return labels


if __name__ == "__main__":
    # Unlabeled Barrackpore learners: (MockScore, WeeklyHours) -- NO target column y!
    students_x = [
        (88, 8.0), (91, 7.5), (84, 8.5),   # Natural high-effort cluster
        (52, 2.0), (48, 1.5), (55, 2.5),   # Natural starter cluster
    ]
    # Note .fit(X) style discovers prototypes with zero labels!
    prototypes = [(87.7, 8.0), (51.7, 2.0)]
    labels = assign_closest(students_x, prototypes)
    print("=" * 78)
    print("TOPIC 1 LAB: UNSUPERVISED .FIT(X) GROUP DISCOVERY (ZERO LABELS y)")
    print("=" * 78)
    for row, cid in zip(students_x, labels):
        print(f"  Student Feature Vector={row}  -> Assigned Unlabeled Cluster #{cid}")
    print("=" * 78)

