"""
Topic 2: Distance Concept Lab — Euclidean L2, Manhattan L1, Chebyshev L_inf & Cosine
Computes and compares multiple similarity metrics across candidate pairs cleanly.
"""
import math

P = (1.0, 2.0, 1.0)
Q = (4.0, 6.0, 1.0)

l1 = sum(abs(a - b) for a, b in zip(P, Q))
l2 = math.sqrt(sum((a - b) ** 2 for a, b in zip(P, Q)))
l_inf = max(abs(a - b) for a, b in zip(P, Q))
l3 = sum(abs(a - b) ** 3 for a, b in zip(P, Q)) ** (1.0 / 3.0)

dot_pq = sum(a * b for a, b in zip(P, Q))
cos_sim = dot_pq / (math.sqrt(sum(a*a for a in P)) * math.sqrt(sum(b*b for b in Q)))
cos_dist = 1.0 - cos_sim

print(f"Vector P={P} | Vector Q={Q}")
print(f"  Chebyshev (L_inf): {l_inf:.4f}")
print(f"  Euclidean (L2):    {l2:.4f}")
print(f"  Minkowski (p=3):   {l3:.4f}")
print(f"  Manhattan (L1):    {l1:.4f}")
print(f"  Ordering holds L_inf <= L2 <= L1? {l_inf <= l2 <= l1}")
print(f"  Cosine Similarity={cos_sim:.4f} | Cosine Distance={cos_dist:.4f}")
