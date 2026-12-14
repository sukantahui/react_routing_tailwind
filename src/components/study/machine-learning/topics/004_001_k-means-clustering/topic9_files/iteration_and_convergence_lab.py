"""
=============================================================================
TOPIC 9: ITERATION & CONVERGENCE (MULTI-RESTART LOCAL OPTIMA AUDIT)
Module: K-Means Clustering (Slug: 004_001_k-means-clustering)
=============================================================================
"""

def trace_convergence(points, init_seeds, tag):
    cents = [list(c) for c in init_seeds]
    labels = [-1] * len(points)
    prev_wcss = float("inf")
    print(f"--- {tag} ---")
    for it in range(15):
        new_lbls = []
        wcss_assign = 0.0
        for p in points:
            d2s = [(p[0] - c[0]) ** 2 + (p[1] - c[1]) ** 2 for c in cents]
            b = d2s.index(min(d2s))
            new_lbls.append(b)
            wcss_assign += d2s[b]
        assert wcss_assign <= prev_wcss + 1e-9, "Invariant broken!"
        prev_wcss = wcss_assign
        if new_lbls == labels:
            print(f"  Converged at Iter {it} -> Final WCSS = {wcss_assign:.3f}\n")
            return wcss_assign
        labels = new_lbls
        for k in range(len(cents)):
            m = [p for p, l in zip(points, labels) if l == k]
            if m:
                cents[k] = [sum(x[0] for x in m) / len(m), sum(x[1] for x in m) / len(m)]
        wcss_upd = sum((p[0] - cents[l][0]) ** 2 + (p[1] - cents[l][1]) ** 2 for p, l in zip(points, labels))
        assert wcss_upd <= wcss_assign + 1e-9
        prev_wcss = wcss_upd
        print(f"  Iter {it}: WCSS(assign)={wcss_assign:.3f} -> WCSS(update)={wcss_upd:.3f}")
    return prev_wcss


if __name__ == "__main__":
    # Three crisp groups: near (1,1), (1,9), (9,1)
    pts = [(1, 1), (1.4, 1.2), (1.2, 1.5), (1, 9), (1.3, 8.7), (1.5, 9.2), (9, 1), (9.4, 1.3), (8.8, 1.2)]
    print("=" * 80)
    print("TOPIC 9 LAB: CONVERGENCE MONOTONIC DESCENT & LOCAL MINIMUM VS GLOBAL RUN")
    print("=" * 80)
    w_good = trace_convergence(pts, [(1, 1), (1, 9), (9, 1)], "Run A: Well-Spread Init")
    w_bad  = trace_convergence(pts, [(1, 1), (1.4, 1.2), (5, 5)], "Run B: Poor Local-Trap Init")
    print(f"Best Run Selected (min WCSS): {min(w_good, w_bad):.3f} vs Local Trap: {max(w_good, w_bad):.3f}")
    print("=" * 80)

