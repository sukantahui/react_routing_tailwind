"""
Topic 8: Curse of Dimensionality & Query Operations Demonstration
Quantifies hypercube neighborhood edge collapse (f^(1/d)) and O(N*d) query ops.
"""
import math
import random

print("CURSE OF DIMENSIONALITY: Edge length l = f^(1/d) needed to capture 10% volume:")
for d in [1, 2, 5, 10, 20, 50]:
    edge = 0.10 ** (1.0 / d)
    print(f"  Dimensions d={d:>2} -> Must span {edge*100:>5.1f}% of EVERY axis!")

# Verify Distance Contrast Collapse on Uniform [0,1]^d vectors
random.seed(42)
print("\nPAIRWISE DISTANCE CONTRAST COLLAPSE (d_max - d_min) / d_min:")
for d in [2, 10, 50, 200]:
    pts = [[random.random() for _ in range(d)] for _ in range(80)]
    q = [0.5] * d
    dists = [math.sqrt(sum((x - qi) ** 2 for x, qi in zip(p, q))) for p in pts]
    d_min, d_max = min(dists), max(dists)
    contrast = (d_max - d_min) / d_min
    print(f"  d={d:>3} -> min={d_min:.3f}, max={d_max:.3f}, Contrast Ratio={contrast:.3f} (Collapses -> 0!)")
