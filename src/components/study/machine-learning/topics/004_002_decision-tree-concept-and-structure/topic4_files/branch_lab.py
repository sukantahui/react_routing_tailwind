import numpy as np

# Demonstrating Branch Flow Conservation, Edge Count Identity (E = V - 1) & No-Gap Complement Rules
def count_tree_stats(node):
    if "leaf" in node:
        return {"nodes": 1, "edges": 0, "leaves": 1, "splits": 0}
    left = count_tree_stats(node["true_branch"])
    right = count_tree_stats(node["false_branch"])
    return {
        "nodes": 1 + left["nodes"] + right["nodes"],
        "edges": 2 + left["edges"] + right["edges"],
        "leaves": left["leaves"] + right["leaves"],
        "splits": 1 + left["splits"] + right["splits"],
    }

sample_tree = {
    "feat": "Attendance", "t": 75,
    "true_branch": {
        "feat": "MockScore", "t": 50,
        "true_branch": {"leaf": "PASS"},
        "false_branch": {
            "feat": "Labs", "t": 6,
            "true_branch": {"leaf": "PASS"},
            "false_branch": {"leaf": "FAIL"},
        },
    },
    "false_branch": {"leaf": "FAIL"},
}

if __name__ == "__main__":
    print("=" * 78)
    print("TOPIC 4 LAB: BRANCH FLOW CONSERVATION & GRAPH EDGE LAWS")
    print("=" * 78)
    st = count_tree_stats(sample_tree)
    print(f"Nodes V={st['nodes']} | Edges E={st['edges']} (Verify E == V - 1: {st['edges'] == st['nodes'] - 1})")
    print(f"Splits={st['splits']} | Leaves={st['leaves']} (Verify Leaves == Splits + 1: {st['leaves'] == st['splits'] + 1})")

    # Test flow conservation across 40 records at Root threshold Att >= 75
    att = np.concatenate([np.linspace(45, 74, 11), np.linspace(75, 98, 29)])
    go_true = att >= 75.0
    go_false = att < 75.0
    print(f"\nFlow Conservation at Root (N={len(att)}): True={go_true.sum()}, False={go_false.sum()}, Overlap={(go_true & go_false).sum()}")
    print("=" * 78)

