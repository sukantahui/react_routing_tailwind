"""
=============================================================================
TOPIC 4: CENTROID CONCEPT (MEAN OPTIMALITY PROOF, VIRTUAL POINT & INVERSE SCALE)
Module: K-Means Clustering (Slug: 004_001_k-means-clustering)
=============================================================================
"""

def compute_centroid(cluster_pts):
    n = len(cluster_pts)
    d = len(cluster_pts[0])
    return [sum(p[j] for p in cluster_pts) / n for j in range(d)]


def sse_around_candidate(pts, center):
    return sum(sum((p[j] - center[j]) ** 2 for j in range(len(p))) for p in pts)


if __name__ == "__main__":
    # Cluster of 3 real points -- notice arithmetic mean (4.0, 4.0) is NOT in cluster!
    cluster = [(2.0, 4.0), (4.0, 6.0), (6.0, 2.0)]
    mu = compute_centroid(cluster)
    print("=" * 80)
    print("TOPIC 4 LAB: CENTROID OPTIMALITY PROOF & VIRTUAL PROTOTYPE")
    print("=" * 80)
    print(f"Cluster Members: {cluster}")
    print(f"Computed Virtual Centroid: {tuple(mu)} (Not an existing point!)\n")
    print("Checking Sum of Squared Errors (SSE) around Mean vs Any Perturbation:")
    for cand in [tuple(mu), (4.0, 6.0), (3.5, 4.0), (4.5, 4.2)]:
        tag = " <-- UNIQUE MINIMUM!" if cand == tuple(mu) else ""
        print(f"  Candidate Center {cand} -> SSE = {sse_around_candidate(cluster, cand):.3f}{tag}")
    print("=" * 80)

