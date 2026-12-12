"""
Worked Example 1: Multiclass Fruit Classification (Apple, Orange, Mango)
Demonstrates Unscaled Failure vs Min-Max Scaled KNN cleanly on Query (138g, 8.8).
"""
import math

fruits = [
    ("F1", 150, 7.0, "Apple"),
    ("F2", 170, 7.5, "Apple"),
    ("F3", 130, 4.0, "Orange"),
    ("F4", 140, 3.5, "Orange"),
    ("F5", 120, 8.5, "Mango"),
    ("F6", 125, 9.0, "Mango"),
]
query = (138, 8.8)  # Clearly sweet like a Mango, medium weight near Orange!

min_w, max_w = min(r[1] for r in fruits), max(r[1] for r in fruits)
min_s, max_s = min(r[2] for r in fruits), max(r[2] for r in fruits)
scale = lambda w, s: ((w - min_w) / (max_w - min_w), (s - min_s) / (max_s - min_s))

raw_top = sorted((math.hypot(w - query[0], s - query[1]), fid, lbl) for fid, w, s, lbl in fruits)[:3]
qw, qs = scale(*query)
scl_top = sorted((math.hypot(scale(w, s)[0] - qw, scale(w, s)[1] - qs), fid, lbl) for fid, w, s, lbl in fruits)[:3]

print(f"Sweet Query Fruit: {query}")
print("UNSCALED K=3  :", [(fid, lbl, round(d, 2)) for d, fid, lbl in raw_top], "-> Picks Orange FIRST!")
print("SCALED   K=3  :", [(fid, lbl, round(d, 3)) for d, fid, lbl in scl_top], "-> Correctly clusters Mango!")
