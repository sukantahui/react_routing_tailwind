import numpy as np

def gini(counts):
    counts = np.asarray(counts, dtype=float)
    n = counts.sum()
    return float(1.0 - np.sum((counts / n) ** 2))

def entropy(counts):
    counts = np.asarray(counts, dtype=float)
    p = counts / counts.sum()
    p = p[p > 0]
    return float(-np.sum(p * np.log2(p)))

if __name__ == "__main__":
    print("=" * 82)
    print("TOPIC 16 LAB: 4 SOLVED NUMERICAL & STRUCTURAL PRACTICE DRILLS")
    print("=" * 82)

    # Drill 1: [9+, 3-] -> Left [7+, 1-], Right [2+, 2-]
    gp = gini([9, 3])
    gl, gr = gini([7, 1]), gini([2, 2])
    gw = (8/12)*gl + (4/12)*gr
    print(f"Drill 1 (Gini Split)  : Parent={gp:.4f}, Left={gl:.5f}, Right={gr:.4f}")
    print(f"                        Weighted={gw:.4f} => Exact Gini Gain = +{(gp - gw):.4f}")
    print(f"                        Entropy([9,3]) = {entropy([9,3]):.4f} bits")

    # Drill 2: 3-Class [4, 4, 4]
    print(f"\nDrill 2 (3-Class Max) : Gini={gini([4,4,4]):.4f} (2/3), Entropy={entropy([4,4,4]):.4f} bits (log2 3)")

    # Drill 3: Graph Identity Audit (1 Root + 10 Internal = 11 Split Nodes)
    splits = 1 + 10
    leaves = splits + 1
    nodes = splits + leaves
    edges = nodes - 1
    min_d = int(np.ceil(np.log2(leaves)))
    print(f"\nDrill 3 (Graph Law)   : Splits={splits} => Leaves={leaves}, Nodes={nodes}, Edges={edges}, MinDepth={min_d}")

    # Drill 4: Weakest-Link ccp_alpha (R(t)=0.20, Subtree 3 leaves R(T)=0.05)
    alpha_eff = (0.20 - 0.05) / (3 - 1)
    print(f"\nDrill 4 (Pruning α)   : R(t)=0.20, R(T_t)=0.05 across 3 leaves => alpha_eff = {alpha_eff:.4f}")
    print("=" * 82)

