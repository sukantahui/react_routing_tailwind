import numpy as np

# Representing a clean Decision Tree node structure & tracing sample inference
tree = {
    "feature": "Attendance",
    "threshold": 75,
    "true_branch": {
        "feature": "MockScore",
        "threshold": 50,
        "true_branch": {"leaf": "PASS", "confidence": 0.95},
        "false_branch": {
            "feature": "Labs",
            "threshold": 6,
            "true_branch": {"leaf": "PASS", "confidence": 0.80},
            "false_branch": {"leaf": "FAIL", "confidence": 0.90},
        },
    },
    "false_branch": {"leaf": "FAIL", "confidence": 1.00},
}

def predict_sample(node, record, path=None):
    if path is None:
        path = []
    if "leaf" in node:
        return node["leaf"], node["confidence"], path
    val = record[node["feature"]]
    go_true = val >= node["threshold"]
    branch_tag = f"{node['feature']}={val} >= {node['threshold']} -> {'YES' if go_true else 'NO'}"
    path.append(branch_tag)
    nxt = node["true_branch"] if go_true else node["false_branch"]
    return predict_sample(nxt, record, path)

if __name__ == "__main__":
    print("=" * 78)
    print("TOPIC 0 LAB: DECISION TREE ROUTING & TRANSPARENT PATH TRACE")
    print("=" * 78)
    samples = [
        ("Sachin", {"Attendance": 86, "MockScore": 74, "Labs": 8}),
        ("Debangshu", {"Attendance": 78, "MockScore": 44, "Labs": 7}),
        ("Rohan", {"Attendance": 62, "MockScore": 82, "Labs": 9}),
    ]
    for name, rec in samples:
        pred, conf, trace = predict_sample(tree, rec)
        print(f"\nStudent: {name} -> Pred: {pred} (Conf={conf:.2f})")
        for step in trace:
            print(f"   |- {step}")
    print("=" * 78)

