"""
Topic 5: Nearest-Neighbour Voting — Uniform vs Safe Distance-Weighted (1/d) Tie-Breaker
Demonstrates exact even-K tie deadlock and safe d==0 guard cleanly.
"""
neighbors = [
    (0.40, "Approved"),
    (0.60, "Approved"),
    (2.10, "Rejected"),
    (2.50, "Rejected"),
]

def vote_uniform(nbrs):
    counts = {}
    for _, lbl in nbrs:
        counts[lbl] = counts.get(lbl, 0) + 1
    return counts

def vote_distance(nbrs, eps=1e-9):
    exact = [lbl for d, lbl in nbrs if d == 0.0]
    if exact:
        counts = {}
        for lbl in exact:
            counts[lbl] = counts.get(lbl, 0.0) + 1.0
        return counts
    scores = {}
    for d, lbl in nbrs:
        scores[lbl] = scores.get(lbl, 0.0) + 1.0 / (d + eps)
    return scores

u = vote_uniform(neighbors)
dw = vote_distance(neighbors)
tot = sum(dw.values())
print("K=4 Neighbors:", neighbors)
print("Uniform Vote Counts :", u, "-> TIE (2 vs 2 deadlock!)")
print("Distance Weighted   :", {k: round(v, 3) for k, v in dw.items()})
print("Weighted Probabilities:", {k: f"{v/tot*100:.1f}%" for k, v in dw.items()}, "-> Clean Winner!")
