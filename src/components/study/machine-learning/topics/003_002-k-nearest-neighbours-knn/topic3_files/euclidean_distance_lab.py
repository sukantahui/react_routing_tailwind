"""
Topic 3: Euclidean Distance — Exact Derivation, Speedup Shortcut & Trap Check
Compares full Euclidean vs fast squared sorting and highlights duplicate-sum bug.
"""
import math

P = (1.0, 2.0, 4.0)
candidates = [
    ("C1", (4.0, 6.0, 4.0)),   # delta=(3,4,0) -> d=5.0
    ("C2", (2.0, 2.0, 6.0)),   # delta=(1,0,2) -> d=sqrt(5)=2.236
    ("C3", (1.0, 5.0, 8.0)),   # delta=(0,3,4) -> d=5.0
]

print(f"Query P={P}\n")
ranked_exact = sorted(((math.hypot(*(a - b for a, b in zip(P, c))), cid) for cid, c in candidates))
ranked_sq    = sorted(((sum((a - b) ** 2 for a, b in zip(P, c)), cid) for cid, c in candidates))

print("Exact Euclidean Sort  :", [(cid, round(d, 3)) for d, cid in ranked_exact])
print("Fast Squared d^2 Sort :", [(cid, round(d2, 3)) for d2, cid in ranked_sq])
print("Rank order matches identically without sqrt()?", [x[1] for x in ranked_exact] == [x[1] for x in ranked_sq])
