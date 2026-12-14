# Recursive Rule Extractor & Overlap/Exhaustiveness Verifier
tree = {
    "feat": "Attendance", "op_true": ">=", "t": 75,
    "true_branch": {
        "feat": "MockScore", "op_true": ">=", "t": 50,
        "true_branch": {"leaf": "PASS", "counts": (18, 1)},
        "false_branch": {
            "feat": "Labs", "op_true": ">=", "t": 6,
            "true_branch": {"leaf": "PASS", "counts": (4, 0)},
            "false_branch": {"leaf": "FAIL", "counts": (0, 6)},
        },
    },
    "false_branch": {"leaf": "FAIL", "counts": (0, 11)},
}

def extract_rules(node, clauses=None, out=None):
    if clauses is None: clauses = []
    if out is None: out = []
    if "leaf" in node:
        p, f = node["counts"]
        tot = p + f
        conf = (p if node["leaf"] == "PASS" else f) / tot
        out.append({"conds": list(clauses), "pred": node["leaf"], "n": tot, "conf": conf})
        return out
    t = node["t"]
    extract_rules(node["true_branch"], clauses + [f"{node['feat']} >= {t}"], out)
    extract_rules(node["false_branch"], clauses + [f"{node['feat']} < {t}"], out)
    return out

if __name__ == "__main__":
    print("=" * 84)
    print("TOPIC 6 LAB: COMPILING DECISION TREE INTO MUTUALLY EXCLUSIVE IF-THEN RULES")
    print("=" * 84)
    rules = extract_rules(tree)
    total_n = sum(r["n"] for r in rules)
    for idx, r in enumerate(rules, 1):
        ant = " AND ".join(r["conds"])
        print(f"Rule {idx}: IF {ant}")
        print(f"        THEN {r['pred']}  [Support={r['n']}/{total_n} ({100*r['n']/total_n:.1f}%), Confidence={r['conf']*100:.1f}%]\n")
    print("=" * 84)

