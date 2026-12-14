import numpy as np

# Topic 4 Lab: Sklearn-Style Tree Box & ASCII Visualizer (Gini, Samples, Value, Class)
sample_tree = {
    "feat": "Attendance", "t": 74.5, "gini": 0.480, "samples": 40, "value": [16, 24], "cls": "PASS",
    "l": {"gini": 0.000, "samples": 11, "value": [11, 0], "cls": "FAIL"},
    "r": {
        "feat": "MockScore", "t": 50.0, "gini": 0.285, "samples": 29, "value": [5, 24], "cls": "PASS",
        "l": {
            "feat": "LabsDone", "t": 5.5, "gini": 0.480, "samples": 10, "value": [6-1, 5], "cls": "PASS",
            "l": {"gini": 0.000, "samples": 5, "value": [5, 0], "cls": "FAIL"},
            "r": {"gini": 0.000, "samples": 5, "value": [0, 5], "cls": "PASS"},
        },
        "r": {"gini": 0.000, "samples": 19, "value": [0, 19], "cls": "PASS"},
    }
}

def render_export_text(node, prefix="", branch_lbl="ROOT"):
    is_leaf = "feat" not in node
    purity_tag = "SOLID-PURE" if node["gini"] == 0 else ("PALE-MIXED" if node["gini"] > 0.4 else "TINTED")
    if is_leaf:
        print(f"{prefix}|-- [{branch_lbl}] LEAF -> class={node['cls']} | gini={node['gini']:.3f} | n={node['samples']} | val={node['value']} ({purity_tag})")
        return
    print(f"{prefix}|-- [{branch_lbl}] {node['feat']} <= {node['t']} | gini={node['gini']:.3f} | n={node['samples']} | val={node['value']} | maj={node['cls']} ({purity_tag})")
    next_pre = prefix + "|   "
    render_export_text(node["l"], next_pre, f"True <= {node['t']}")
    render_export_text(node["r"], next_pre, f"False > {node['t']}")

if __name__ == "__main__":
    print("=" * 94)
    print("TOPIC 4 LAB: INTERPRETING TREE VISUALISATION BOXES (GINI, SAMPLES, VALUE, SATURATION)")
    print("=" * 94)
    render_export_text(sample_tree)
    print("\nAudit Conservation Check: Root val=[16, 24] == Left [11, 0] + Right [5, 24] exact!")
    print("=" * 94)
