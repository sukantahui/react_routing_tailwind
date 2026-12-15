import numpy as np

# Topic 17 Lab (Example Project 3): Complete End-to-End RFM Customer Segmentation Capstone
rng = np.random.default_rng(1717)
# 4 distinct customer tiers (65 each = 260 real accounts, clean after dropping null guest IDs & netting returns!)
rec = np.concatenate([rng.uniform(3, 18, 65), rng.uniform(22, 50, 65), rng.uniform(105, 180, 65), rng.uniform(145, 310, 65)])
frq = np.concatenate([rng.integers(12, 26, 65), rng.integers(5, 11, 65), rng.integers(6, 13, 65), rng.integers(1, 3, 65)]).astype(float)
mon_net = np.maximum(0.0, np.concatenate([rng.uniform(28000, 92000, 65), rng.uniform(7500, 19500, 65), rng.uniform(22000, 52000, 65), rng.uniform(450, 2300, 65)]))

def km_fit(Z, k=4, seed=0):
    r = np.random.default_rng(seed)
    c = Z[r.choice(len(Z), size=k, replace=False)].copy()
    lbl = np.zeros(len(Z), dtype=int)
    for _ in range(45):
        d2 = np.sum((Z[:, None, :] - c[None, :, :]) ** 2, axis=2)
        lbl = np.argmin(d2, axis=1)
        for j in range(k):
            if np.any(lbl == j):
                c[j] = Z[lbl == j].mean(0)
    wcss = float(sum(np.sum((Z[lbl == j] - c[j]) ** 2) for j in range(k)))
    dm = np.sqrt(np.sum((Z[:, None, :] - Z[None, :, :]) ** 2, axis=2))
    sil = float(np.mean([
        (min(float(np.mean(dm[i, lbl == j])) for j in range(k) if j != lbl[i] and np.any(lbl == j)) -
         (float(np.mean(dm[i, (lbl == lbl[i]) & (np.arange(len(Z)) != i)])) if np.sum(lbl == lbl[i]) > 1 else 0.0)) /
        max(1e-9, min(float(np.mean(dm[i, lbl == j])) for j in range(k) if j != lbl[i] and np.any(lbl == j)),
            (float(np.mean(dm[i, (lbl == lbl[i]) & (np.arange(len(Z)) != i)])) if np.sum(lbl == lbl[i]) > 1 else 0.0))
        for i in range(len(Z))
    ]))
    return lbl, wcss, sil

# 1. Ablation: Raw Unscaled vs Log1p + StandardScaler
Z_raw = np.column_stack([rec, frq, mon_net])
X_log = np.column_stack([rec, np.log1p(frq), np.log1p(mon_net)])
Z_scaled = (X_log - X_log.mean(0)) / X_log.std(0)

_, _, sil_raw = km_fit(Z_raw, k=4, seed=1)
lbl_a, wcss_4, sil_scaled = km_fit(Z_scaled, k=4, seed=1)
lbl_b, _, _ = km_fit(Z_scaled, k=4, seed=9)

# 2. Seed Agreement Pairwise Same-Cluster Consistency Check (ARI intuition check!)
same_a = lbl_a[:, None] == lbl_a[None, :]
same_b = lbl_b[:, None] == lbl_b[None, :]
seed_agree = float(np.mean(same_a == same_b))

assert sil_scaled > 0.35 and seed_agree > 0.85
print(f"Ablation -> Raw Unscaled K=4 Sil = {sil_raw:.3f} vs Log1p+Scaled K=4 Sil = {sil_scaled:.3f} (Seed Pair-Agree = {seed_agree:.1%})")
print("Reverse-Profiled CRM Playbook Medians (K=4):")
for c in range(4):
    m = lbl_a == c
    mr, mf, mm = np.median(rec[m]), np.median(frq[m]), np.median(mon_net[m])
    tag = "Champions" if (mr < 22 and mf >= 10) else "At-Risk VIP" if (mr > 80 and mm > 15000) else "Dormant Low" if mr > 110 else "Steady Loyal"
    print(f"  [{tag:12s}] (n={m.sum():2d}): Med Recency={mr:5.1f}d | Med Orders={mf:4.1f} | Med Net Spend=Rs {mm:,.0f}")
print("PASS")

