"""
Topic 1: Instance-Based (Lazy) vs Eager Timing & Memory Footprint Lab
Measures fit vs query cost directly in pure Python as N grows.
"""
import math
import time
import random

random.seed(42)

def build_dataset(n, dims=4):
    return [([random.uniform(-3, 3) for _ in range(dims)], i % 2) for i in range(n)]

queries = [([random.uniform(-3, 3) for _ in range(4)]) for _ in range(200)]

for N in [200, 1000, 5000]:
    t0 = time.perf_counter()
    memory_store = build_dataset(N, dims=4)  # Lazy fit = simply store!
    fit_ms = (time.perf_counter() - t0) * 1000

    t1 = time.perf_counter()
    for q in queries:
        # Brute scan all N stored instances per single query
        dists = sorted(((sum((xi - qi) ** 2 for xi, qi in zip(x, q)), y) for x, y in memory_store), key=lambda z: z[0])
        _ = dists[:5]
    pred_ms = (time.perf_counter() - t1) * 1000
    print(f"N={N:<5} | Lazy Store Size={N*4:>6} floats | Query Batch(200)={pred_ms:6.2f} ms (Scales linearly O(N)!)")
