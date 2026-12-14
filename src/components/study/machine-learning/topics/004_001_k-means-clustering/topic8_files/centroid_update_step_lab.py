"""
=============================================================================
TOPIC 8: CENTROID UPDATE STEP & STEINER WCSS REDUCTION IDENTITY VERIFICATION
Module: K-Means Clustering (Slug: 004_001_k-means-clustering)
=============================================================================
"""

def wcss_for_cluster(pts, center):
    return sum((p[0] - center[0]) ** 2 + (p[1] - center[1]) ** 2 for p in pts)


if __name__ == "__main__":
    members = [(2.0, 8.0), (4.0, 6.0), (6.0, 10.0), (4.0, 8.0)]
    old_mu = (2.0, 5.0)
    new_mu = (sum(p[0] for p in members) / len(members), sum(p[1] for p in members) / len(members))

    wcss_before = wcss_for_cluster(members, old_mu)
    wcss_after = wcss_for_cluster(members, new_mu)
    shift_sq = (new_mu[0] - old_mu[0]) ** 2 + (new_mu[1] - old_mu[1]) ** 2
    exact_identity_drop = len(members) * shift_sq

    print("=" * 82)
    print("TOPIC 8 LAB: CENTROID UPDATE & EXACT |C|*||delta||^2 WCSS REDUCTION LAW")
    print("=" * 82)
    print(f"  Members (|C|={len(members)}): {members}")
    print(f"  Old Centroid = {old_mu} -> Updated Mean = {new_mu}")
    print(f"  WCSS Before Update = {wcss_before:.2f}")
    print(f"  WCSS After Update  = {wcss_after:.2f}")
    print(f"  Actual Drop        = {wcss_before - wcss_after:.2f}")
    print(f"  Steiner Identity |C|*||delta||^2 = {exact_identity_drop:.2f}  (EXACT MATCH!)")
    print("=" * 82)

