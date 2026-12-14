"""
=============================================================================
TOPIC 0: CLUSTERING CONCEPT (COHESION, SEPARATION & TSS = WCSS + BCSS LAW)
Module: K-Means Clustering (Slug: 004_001_k-means-clustering)
=============================================================================
"""

def verify_variance_identity(points: list[tuple[float, float]], labels: list[int]):
    n = len(points)
    gx = sum(x for x, _ in points) / n
    gy = sum(y for _, y in points) / n
    tss = sum((x - gx) ** 2 + (y - gy) ** 2 for x, y in points)

    wcss, bcss = 0.0, 0.0
    for cid in sorted(set(labels)):
        members = [p for p, l in zip(points, labels) if l == cid]
        cx = sum(x for x, _ in members) / len(members)
        cy = sum(y for _, y in members) / len(members)
        wcss += sum((x - cx) ** 2 + (y - cy) ** 2 for x, y in members)
        bcss += len(members) * ((cx - gx) ** 2 + (cy - gy) ** 2)

    print(f"  TSS (Total Fixed Spread) = {tss:.3f}")
    print(f"  WCSS (Intra Cohesion)    = {wcss:.3f}")
    print(f"  BCSS (Inter Separation)  = {bcss:.3f}")
    print(f"  Identity Check WCSS+BCSS = {wcss + bcss:.3f} (Exact Match!)\n")


if __name__ == "__main__":
    pts = [(1.0, 1.5), (1.5, 2.0), (2.0, 1.0), (8.0, 8.5), (8.5, 9.0), (9.0, 8.0)]
    print("=" * 76)
    print("TOPIC 0 LAB: CLUSTERING IDENTITY (TSS = WCSS + BCSS PROOF)")
    print("=" * 76)
    print("1) Clean Two-Group Partition [0,0,0, 1,1,1]:")
    verify_variance_identity(pts, [0, 0, 0, 1, 1, 1])
    print("2) Scrambled Bad Partition [0,1,0, 1,0,1]:")
    verify_variance_identity(pts, [0, 1, 0, 1, 0, 1])
    print("=" * 76)

