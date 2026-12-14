"""
=============================================================================
TOPIC 12: CLUSTER INTERPRETATION (UNSCALING, RELATIVE LIFT & PERSONA MAPPING)
Module: K-Means Clustering (Slug: 004_001_k-means-clustering)
=============================================================================
"""

def interpret_clusters(cluster_profiles: dict[int, dict[str, float]]):
    total_n = sum(v["n"] for v in cluster_profiles.values())
    g_spend = sum(v["n"] * v["spend"] for v in cluster_profiles.values()) / total_n
    g_visits = sum(v["n"] * v["visits"] for v in cluster_profiles.values()) / total_n

    print(f"Global Averages (N={total_n}): Spend=Rs.{g_spend:,.0f}, Visits={g_visits:.2f}/mo\n")
    for cid, stats in cluster_profiles.items():
        s_lift = stats["spend"] / g_spend
        v_lift = stats["visits"] / g_visits
        share = (stats["n"] / total_n) * 100
        if s_lift >= 1.25 and v_lift >= 1.5:
            persona = "Core VIP Champions"
        elif s_lift >= 1.5 and v_lift < 0.8:
            persona = "Big-Ticket Rare Buyers"
        else:
            persona = "Budget Occasional"
        print(f"  Cluster {cid} ({share:4.1f}%, n={stats['n']:3d}) -> Spend=Rs.{stats['spend']:6,.0f} ({s_lift:.2f}x) | Visits={stats['visits']:4.1f} ({v_lift:.2f}x) => [{persona}]")


if __name__ == "__main__":
    print("=" * 88)
    print("TOPIC 12 LAB: UNSCALED PROFILE LIFT & DYNAMIC PERSONA ASSIGNMENT")
    print("=" * 88)
    interpret_clusters({
        0: {"n": 450, "spend": 1800,  "visits": 2.0},
        1: {"n": 300, "spend": 14500, "visits": 11.0},
        2: {"n": 250, "spend": 21000, "visits": 1.5},
    })
    print("=" * 88)

