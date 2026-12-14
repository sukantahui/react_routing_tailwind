"""
=============================================================================
TOPIC 11: ELBOW METHOD (WCSS DROP, DISCRETE CURVATURE BEND & SILHOUETTE PAIR)
Module: K-Means Clustering (Slug: 004_001_k-means-clustering)
=============================================================================
"""

def analyze_elbow_table(wcss_by_k: dict[int, float]):
    ks = sorted(wcss_by_k.keys())
    print(f"  {'K':<3} | {'WCSS':>8} | {'VarExpl%':>8} | {'Drop d1(K)':>11} | {'Bend d2(K)':>11}")
    print("  " + "-" * 54)
    w1 = wcss_by_k[1]
    best_bend_k, best_bend_val = None, -1.0
    for i, k in enumerate(ks):
        w = wcss_by_k[k]
        expl = (1.0 - w / w1) * 100.0
        d1 = (wcss_by_k[k - 1] - w) if k - 1 in wcss_by_k else None
        d_next = (w - wcss_by_k[k + 1]) if k + 1 in wcss_by_k else None
        bend = (d1 - d_next) if (d1 is not None and d_next is not None) else None
        if bend is not None and bend > best_bend_val:
            best_bend_val = bend
            best_bend_k = k
        d1_str = f"-{d1:7.1f}" if d1 is not None else "    ---"
        b_str = f"{bend:+8.1f}" if bend is not None else "     ---"
        print(f"  {k:<3} | {w:8.1f} | {expl:7.1f}% | {d1_str:>11} | {b_str:>11}")
    print(f"\nDetected Strongest Curvature Elbow Corner: K* = {best_bend_k} (Bend = +{best_bend_val:.1f})!")


if __name__ == "__main__":
    print("=" * 80)
    print("TOPIC 11 LAB: ELBOW CURVATURE DETECTION VIA MARGINAL DROP & 2ND DIFFERENCE")
    print("=" * 80)
    analyze_elbow_table({1: 268.4, 2: 112.6, 3: 18.4, 4: 14.1, 5: 10.8, 6: 8.2})
    print("=" * 80)

