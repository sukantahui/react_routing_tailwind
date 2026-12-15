import numpy as np

# Topic 19 Lab (Worked Example 3): End-to-End RFM Scaling Ablation, K=2..5 Sweep & Reverse Persona Cards
rng = np.random.default_rng(193)
# 4 crisp true segments (70 customers each = 280 total)
rec = np.concatenate([rng.uniform(3, 18, 70), rng.uniform(20, 50, 70), rng.uniform(100, 175, 70), rng.uniform(140, 310, 70)])
frq = np.concatenate([rng.integers(12, 28, 70), rng.integers(5, 11, 70), rng.integers(6, 13, 70), rng.integers(1, 3, 70)]).astype(float)
mon = np.concatenate([rng.uniform(30000, 95000, 70), rng.uniform(7000, 19000, 70), rng.uniform(22000, 55000, 70), rng.uniform(450, 2400, 70)])

def run_km(Z, k, seed=0):
    r = np.random.default_rng(seed)
    c = Z[r.choice(len(Z), size=k, replace=False)].copy()
    lbl = np.zeros(len(Z), dtype=int)
    for _ in range(40):
        d2 = np.sum((Z[:, None, :] - c[None, :, :]) ** 2, axis=2)
        lbl = np.argmin(d2, axis=1)
        for j in range(k):
            if np.any(lbl == j):
                c[j] = Z[lbl == j].mean(0)
    wcss = float(sum(np.sum((Z[lbl == j] - c[j]) ** 2) for j in range(k)))
    # Exact Silhouette
    dm = np.sqrt(np.sum((Z[:, None, :] - Z[None, :, :]) ** 2, axis=2))
    sils = []
    for i in range(len(Z)):
        same = lbl == lbl[i]
        a = float(np.mean(dm[i, same & (np.arange(len(Z)) != i)])) if np.sum(same) > 1 else 0.0
        b = min(float(np.mean(dm[i, lbl == j])) for j in range(k) if j != lbl[i] and np.any(lbl == j))
        sils.append((b - a) / max(a, b, 1e-9))
    return lbl, wcss, float(np.mean(sils))

# Compare Raw Unscaled vs Log1p + StandardScaler
Z_raw = np.column_stack([rec, frq, mon])
X_log = np.column_stack([rec, np.log1p(frq), np.log1p(mon)])
Z_scaled = (X_log - X_log.mean(0)) / X_log.std(0)

_, _, sil_raw = run_km(Z_raw, 4, seed=4)
print(f"Raw Unscaled K=4 Silhouette = {sil_raw:.3f} (Distorted by Monetary Scale!)")
print("Log1p + StandardScaler K-Sweep:")
best_lbl = None
for k in [2, 3, 4, 5]:
    lbl, wcss, sil = run_km(Z_scaled, k, seed=4)
    print(f"  K={k}: WCSS={wcss:6.1f}, Silhouette={sil:.3f}")
    if k == 4:
        best_lbl = lbl

# Reverse-Profile K=4 Medians cleanly in Days, Orders & Rupees
print("Reverse-Profiled Actionable Personas (K=4):")
for c in range(4):
    m = best_lbl == c
    mr, mf, mm = np.median(rec[m]), np.median(frq[m]), np.median(mon[m])
    tag = "Champions" if (mr < 25 and mf >= 10) else "At-Risk VIP" if (mr > 80 and mm > 15000) else "Dormant Low" if mr > 110 else "Steady Loyal"
    print(f"  Cluster {c} [{tag:12s}] (n={m.sum():2d}): Med Rec={mr:5.1f}d | Med Freq={mf:4.1f} | Med Spend=Rs {mm:,.0f}")
assert sil > 0.35
print("PASS")

