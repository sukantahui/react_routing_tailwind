"""
=============================================================================
TOPIC 10: WITHIN-CLUSTER VARIATION (WCSS / INERTIA, BCSS & EXPLAINED %)
Module: K-Means Clustering (Slug: 004_001_k-means-clustering)
=============================================================================
"""

import math


def wcss_audit(clusters: list[list[tuple[float, float]]]):
    all_pts = [p for c in clusters for p in c]
    n = len(all_pts)
    gx = sum(x for x, _ in all_pts) / n
    gy = sum(y for _, y in all_pts) / n
    tss = sum((x - gx) ** 2 + (y - gy) ** 2 for x, y in all_pts)

    wcss, bcss = 0.0, 0.0
    print("Per-Cluster Variation Breakdown:")
    for idx, c in enumerate(clusters):
        m = len(c)
        cx = sum(x for x, _ in c) / m
        cy = sum(y for _, y in c) / m
        sse_k = sum((x - cx) ** 2 + (y - cy) ** 2 for x, y in c)
        wcss += sse_k
        bcss += m * ((cx - gx) ** 2 + (cy - gy) ** 2)
        rms_k = math.sqrt(sse_k / m)
        print(f"  Cluster {idx} (n={m}): Centroid=({cx:.2f}, {cy:.2f}) | SSE_k={sse_k:6.2f} | RMS Radius={rms_k:.2f}")

    explained = (bcss / tss) * 100
    print(f"\nTotal TSS={tss:.2f} | WCSS={wcss:.2f} | BCSS={bcss:.2f} | Variance Explained={explained:.1f}% | Global RMS={math.sqrt(wcss/n):.2f}")


if __name__ == "__main__":
    c0 = [(1.0, 1.5), (1.5, 2.0), (2.0, 1.0), (1.2, 1.8)]
    c1 = [(5.0, 7.5), (5.5, 8.0), (6.0, 7.0), (5.2, 8.2)]
    c2 = [(8.5, 2.0), (9.0, 2.5), (8.2, 1.5), (8.8, 2.2)]
    print("=" * 84)
    print("TOPIC 10 LAB: WITHIN-CLUSTER VARIATION (SSE_k, INERTIA, BCSS & VARIANCE %)")
    print("=" * 84)
    wcss_audit([c0, c1, c2])
    print("=" * 84)

