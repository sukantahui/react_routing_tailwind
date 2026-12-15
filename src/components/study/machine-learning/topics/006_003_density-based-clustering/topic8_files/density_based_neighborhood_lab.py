import numpy as np

# Topic 8 Lab: Comparing Euclidean (L2 Circle), Manhattan (L1 Diamond), & Haversine (km!) Neighborhoods
origin = np.array([0.0, 0.0])
pts = np.array([
    [1.0, 0.0],   # On axis: L2=1.0, L1=1.0
    [0.8, 0.8],   # Diagonal: L2=1.131 (inside eps=1.25!), L1=1.600 (OUTSIDE eps=1.25 diamond!)
    [0.5, 0.5],   # Close diagonal: L2=0.707, L1=1.000 (inside BOTH!)
])

eps = 1.25
d_l2 = np.sqrt(np.sum((pts - origin) ** 2, axis=1))
d_l1 = np.sum(np.abs(pts - origin), axis=1)

in_l2 = (d_l2 <= eps).tolist()
in_l1 = (d_l1 <= eps).tolist()

# Check exact L1 >= L2 inequality everywhere + Haversine Kolkata -> Barrackpore GPS check!
assert np.all(d_l1 >= d_l2 - 1e-12)
assert in_l2 == [True, True, True] and in_l1 == [True, False, True]

# Haversine great-circle distance formula (km)
def haversine_km(lat1, lon1, lat2, lon2):
    r1, l1, r2, l2 = np.radians([lat1, lon1, lat2, lon2])
    dl, dphi = l2 - l1, r2 - r1
    a = np.sin(dphi / 2)**2 + np.cos(r1) * np.cos(r2) * np.sin(dl / 2)**2
    return float(2.0 * 6371.0088 * np.arcsin(np.sqrt(a)))

dist_kol_bk = haversine_km(22.5726, 88.3639, 22.7674, 88.3883)  # Kolkata Esplanade -> Barrackpore (~21-22 km!)
assert 18.0 < dist_kol_bk < 26.0
eps_rad_25km = 25.0 / 6371.0088

print(f"Origin vs Points @ eps={eps}: L2 Circle Capture={in_l2} vs L1 Diamond Capture={in_l1}")
print(f"Haversine GPS Test (Kolkata <-> Barrackpore): Distance = {dist_kol_bk:.2f} km (inside eps=25km / {eps_rad_25km:.5f} rad!) | PASS")

