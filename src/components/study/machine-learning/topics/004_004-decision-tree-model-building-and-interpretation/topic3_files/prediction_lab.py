import numpy as np

# Topic 3 Lab: Tree Inference Engine (predict, predict_proba, Custom Threshold tau & Decision Path!)
tree = {
    "id": 0, "feat": "CIBIL", "j": 0, "t": 695.0,
    "l": {
        "id": 1, "feat": "Collateral", "j": 2, "t": 0.5,
        "l": {"id": 2, "leaf": 0, "counts": [18, 2]},   # High default risk: P(Approve)=0.10
        "r": {"id": 3, "leaf": 1, "counts": [4, 14]},   # Secured Rescue: P(Approve)=0.778
    },
    "r": {
        "id": 4, "feat": "Income_INR", "j": 1, "t": 34000.0,
        "l": {"id": 5, "leaf": 0, "counts": [11, 4]},   # Low Income risk: P(Approve)=0.267
        "r": {"id": 6, "leaf": 1, "counts": [2, 28]},   # Prime safe: P(Approve)=0.933
    }
}

def infer_one(node, row):
    path = []
    cur = node
    while "leaf" not in cur:
        go_left = row[cur["j"]] <= cur["t"]
        op = "<=" if go_left else ">"
        path.append(f"Node#{cur['id']}({cur['feat']} {op} {cur['t']:,.1f})")
        cur = cur["l"] if go_left else cur["r"]
    n0, n1 = cur["counts"]
    p1 = n1 / (n0 + n1)
    return cur["id"], p1, path

if __name__ == "__main__":
    # Inspect inference on 3 unseen applicants across default tau=0.50 vs conservative bank tau=0.80!
    apps = [
        ("Arjun (Prime High)",   [760, 62000, 0]),
        ("Tuhina (Secured FD)",  [650, 40000, 1]),
        ("Rohan (Prime LowInc)", [730, 26000, 0]),
    ]
    print("=" * 88)
    print("TOPIC 3 LAB: PREDICT(), PREDICT_PROBA(), APPLY() & COST-ADJUSTED CUTOFF tau")
    print("=" * 88)
    for name, vec in apps:
        leaf_id, p_app, trace = infer_one(tree, vec)
        pred_50 = "APPROVE" if p_app >= 0.50 else "DECLINE"
        pred_80 = "APPROVE" if p_app >= 0.80 else "DECLINE"
        print(f"{name:22s} | Leaf={leaf_id} | P(Repay)={p_app:.3f} | tau=0.50:{pred_50:7s} | tau=0.80:{pred_80:7s}")
        print(f"   Path: {' -> '.join(trace)}")
    print("=" * 88)
