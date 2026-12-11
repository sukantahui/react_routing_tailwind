"""
TOPIC 15: WORKED EXAMPLE 2 — HOUSE PRICES EDA (KOLKATA/BARRACKPORE)
Author: Sukanta Hui | Coder & AccoTax | Barrackpore, WB
"""
import math

PROPERTIES = [
    {"loc": "Barrackpore", "area": 950,  "price_l": 40.0},
    {"loc": "Ichapur",     "area": 1050, "price_l": 45.0},
    {"loc": "Shyamnagar",  "area": 1220, "price_l": 54.0},
    {"loc": "Jadavpur",    "area": 1480, "price_l": 88.0},
    {"loc": "Salt Lake",   "area": 1820, "price_l": 132.0},
    {"loc": "Ballygunge",  "area": 3600, "price_l": 395.0},  # Luxury right-tail villa
]

def stats(vals):
    n = len(vals)
    mu = sum(vals) / n
    s = sorted(vals)
    med = s[n//2] if n % 2 else (s[n//2 - 1] + s[n//2]) / 2.0
    std = math.sqrt(sum((x - mu) ** 2 for x in vals) / (n - 1))
    skew = (sum((x - mu) ** 3 for x in vals) / n) / (std ** 3)
    return mu, med, skew

if __name__ == "__main__":
    raw_p = [p["price_l"] for p in PROPERTIES]
    log_p = [math.log1p(x) for x in raw_p]
    mu_r, med_r, sk_r = stats(raw_p)
    mu_l, med_l, sk_l = stats(log_p)
    print(f"Raw ₹ Lakhs -> Mean=₹{mu_r:.2f}L | Median=₹{med_r:.2f}L | Skew={sk_r:+.2f}")
    print(f"log1p(Price)-> Mean={mu_l:.2f}  | Median={med_l:.2f}  | Skew={sk_l:+.2f} (Normalized!)")
    for p in PROPERTIES:
        rate = (p["price_l"] * 100000) / p["area"]
        print(f"  {p['loc']:12s}: Area={p['area']:4d} sqft | ₹{p['price_l']:5.1f}L | ₹{rate:7.0f}/sqft")
