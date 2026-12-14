# Topic 5 Lab: Rule Interpreter — Tightening Bounds, Computing Support, Confidence & Lift
raw_rules = [
    {
        "path": [("Attendance", ">", 74.5), ("MockScore", ">", 49.5), ("MockScore", ">", 62.0)],
        "target": "PASS", "pos_count": 38, "neg_count": 2
    },
    {
        "path": [("Attendance", ">", 74.5), ("MockScore", "<=", 49.5), ("LabsDone", "<=", 5.5)],
        "target": "FAIL", "pos_count": 1, "neg_count": 9
    },
    {
        "path": [("Attendance", "<=", 74.5)],
        "target": "FAIL", "pos_count": 0, "neg_count": 10
    }
]

def simplify_clauses(clauses):
    bounds = {}
    for feat, op, val in clauses:
        lo, hi = bounds.get(feat, (-float("inf"), float("inf")))
        if op == ">":  lo = max(lo, val)
        if op == "<=": hi = min(hi, val)
        bounds[feat] = (lo, hi)
    out = []
    for feat, (lo, hi) in bounds.items():
        if lo > -float("inf") and hi < float("inf"):
            out.append(f"{lo} < {feat} <= {hi}")
        elif lo > -float("inf"):
            out.append(f"{feat} > {lo}")
        else:
            out.append(f"{feat} <= {hi}")
    return " AND ".join(out)

if __name__ == "__main__":
    tot_n = sum(r["pos_count"] + r["neg_count"] for r in raw_rules)
    tot_pos = sum(r["pos_count"] for r in raw_rules)
    tot_neg = sum(r["neg_count"] for r in raw_rules)
    base_pos, base_neg = tot_pos / tot_n, tot_neg / tot_n

    print("=" * 90)
    print(f"TOPIC 5 LAB: EXECUTIVE RULE INTERPRETATION (N={tot_n}, Base PASS={base_pos:.1%}, Base FAIL={base_neg:.1%})")
    print("=" * 90)
    for idx, r in enumerate(raw_rules, 1):
        n_l = r["pos_count"] + r["neg_count"]
        supp = n_l / tot_n
        hits = r["pos_count"] if r["target"] == "PASS" else r["neg_count"]
        conf = hits / n_l
        base = base_pos if r["target"] == "PASS" else base_neg
        lift = conf / base
        clean_ant = simplify_clauses(r["path"])
        print(f"Policy {idx}: IF {clean_ant}")
        print(f"          THEN {r['target']} | Support={n_l}/{tot_n} ({supp:.1%}) | Conf={hits}/{n_l} ({conf:.1%}) | Lift={lift:.2f}x\n")
    print("=" * 90)
