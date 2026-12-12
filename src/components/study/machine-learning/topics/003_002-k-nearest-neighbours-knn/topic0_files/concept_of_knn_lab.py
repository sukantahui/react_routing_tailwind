"""
Topic 0: Concept of KNN — Proximity-Based Classification From Scratch
Measures Euclidean distances, ranks K nearest neighbors, and votes cleanly.
"""
import math

train_data = [
    ("P1", 2.0, 2.5, "Fail"),
    ("P2", 2.8, 3.8, "Fail"),
    ("P4", 4.1, 4.5, "Fail"),
    ("P6", 6.2, 6.4, "Pass"),
    ("P7", 7.4, 5.8, "Pass"),
    ("P8", 8.1, 7.6, "Pass"),
]

query = (5.4, 5.6)
k = 3

ranked = sorted(
    ((math.hypot(x1 - query[0], x2 - query[1]), pid, lbl) for pid, x1, x2, lbl in train_data),
    key=lambda row: row[0],
)

print(f"Query Point: {query} | Consulting K={k} Nearest Neighbors:\n")
top_k = ranked[:k]
for rank, (dist, pid, lbl) in enumerate(top_k, start=1):
    print(f"  Rank #{rank}: {pid} -> Class={lbl:<4} | Euclidean Dist={dist:.3f}")

votes = {}
for _, _, lbl in top_k:
    votes[lbl] = votes.get(lbl, 0) + 1
pred = max(votes.items(), key=lambda kv: kv[1])[0]
print(f"\nVote Tally: {votes} => Final Prediction: {pred}")
