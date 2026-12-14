import numpy as np

pts = np.array([2, 4, 10, 12, 3, 20, 30, 11, 25], dtype=float)
m1, m2 = 2.0, 4.0
prev_assign = None

print(f"Dataset (sorted): {sorted(pts.astype(int).tolist())}")
print(f"Initial Centroids: m1={m1}, m2={m2}\n")

for it in range(1, 15):
    mid = (m1 + m2) / 2.0
    # Tie <= goes to C1 matching standard smallest-index tie breaking
    c1 = np.sort(pts[np.abs(pts - m1) <= np.abs(pts - m2)])
    c2 = np.sort(pts[np.abs(pts - m1) >  np.abs(pts - m2)])
    assign = (tuple(c1.tolist()), tuple(c2.tolist()))

    wcss = float(np.sum((c1 - m1)**2) + np.sum((c2 - m2)**2))
    print(f"Iter {it}: mid={mid:.3f} | C1={c1.astype(int).tolist()} | C2={c2.astype(int).tolist()}")

    if assign == prev_assign:
        new_wcss = float(np.sum((c1 - c1.mean())**2) + np.sum((c2 - c2.mean())**2))
        print(f"\nCONVERGED at Iter {it}! Final means: m1={m1:.2f}, m2={m2:.2f}, Exact WCSS={new_wcss:.1f}")
        break

    m1, m2 = float(c1.mean()), float(c2.mean())
    prev_assign = assign
    print(f"        -> Updated means: m1={m1:.2f}, m2={m2:.2f}")

