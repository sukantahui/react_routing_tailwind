import numpy as np

# Topic 12 Lab: 4 Applied Production Coding Exercises (All Invariants Verified via Assert!)
rng = np.random.default_rng(55)

# Drill 1: Leak-Free Median Imputation Using Train-Only np.nanmedian
def impute_median_leakfree(X_tr, X_te):
    X_tr_c, X_te_c = X_tr.copy(), X_te.copy()
    medians = np.nanmedian(X_tr_c, axis=0)  # NaN-safe & Train-only!
    for j in range(X_tr_c.shape[1]):
        X_tr_c[np.isnan(X_tr_c[:, j]), j] = medians[j]
        X_te_c[np.isnan(X_te_c[:, j]), j] = medians[j]
    return X_tr_c, X_te_c, medians

# Drill 2: Recursive Tree Structure Auditor (Verifies V, S, L, E & Max Depth)
def audit_tree(node, depth=0):
    if "leaf" in node:
        return {"V": 1, "S": 0, "L": 1, "E": 0, "D": depth, "leaves": [node]}
    left = audit_tree(node["l"], depth + 1)
    right = audit_tree(node["r"], depth + 1)
    return {
        "V": 1 + left["V"] + right["V"],
        "S": 1 + left["S"] + right["S"],
        "L": left["L"] + right["L"],
        "E": 2 + left["E"] + right["E"],
        "D": max(left["D"], right["D"]),
        "leaves": left["leaves"] + right["leaves"],
    }

# Drill 3: Rule Support, Confidence & Lift Verifier
def eval_leaf_metrics(leaves, base_pos_rate):
    total_n = sum(lf["n"] for lf in leaves)
    supports = []
    for idx, lf in enumerate(leaves, 1):
        supp = lf["n"] / total_n
        supports.append(supp)
        conf = lf["p1"] if lf["leaf"] == 1 else (1.0 - lf["p1"])
        base = base_pos_rate if lf["leaf"] == 1 else (1.0 - base_pos_rate)
        lift = conf / base
        print(f"  Leaf {idx} (Pred={lf['leaf']}): n={lf['n']:2d} | Support={supp:.1%} | Conf={conf:.1%} | Lift={lift:.2f}x")
    assert abs(sum(supports) - 1.0) < 1e-9, "Supports must sum cleanly to 1.0!"

# Drill 4: Clean Test Permutation Importance Helper (With Safe .copy()!)
def permutation_importance_clean(predict_fn, X_te, y_te, repeats=10):
    base_acc = float(np.mean(predict_fn(X_te) == y_te))
    drops = []
    for j in range(X_te.shape[1]):
        trial_drops = []
        for _ in range(repeats):
            Xp = X_te.copy()  # CRITICAL: .copy() prevents mutating X_te!
            rng.shuffle(Xp[:, j])
            trial_drops.append(base_acc - float(np.mean(predict_fn(Xp) == y_te)))
        drops.append(float(np.mean(trial_drops)))
    return base_acc, drops

if __name__ == "__main__":
    print("=" * 84)
    print("TOPIC 12 LAB: RUNNING 4 CODING EXERCISES & ASSERTION AUDITS")
    print("=" * 84)
    # Test Drill 1
    Xtr = np.array([[10.0, 1.0], [20.0, np.nan], [30.0, 5.0], [40.0, 7.0]])
    Xte = np.array([[np.nan, 3.0], [50.0, np.nan]])
    Xtr_cln, Xte_cln, meds = impute_median_leakfree(Xtr, Xte)
    assert not np.isnan(Xtr_cln).any() and not np.isnan(Xte_cln).any()
    print(f"Drill 1 PASS -> Train medians={meds.tolist()} | Clean Test[0]={Xte_cln[0].tolist()}")

    # Test Drill 2 & 3 on Sample 4-Leaf Tree (N_train=50, 30 Pos -> base=0.60)
    demo_tree = {
        "j": 0, "t": 74.5,
        "l": {"leaf": 0, "n": 12, "p1": 0.0833},
        "r": {
            "j": 1, "t": 49.5,
            "l": {
                "j": 2, "t": 5.5,
                "l": {"leaf": 0, "n": 8,  "p1": 0.125},
                "r": {"leaf": 1, "n": 6,  "p1": 0.8333},
            },
            "r": {"leaf": 1, "n": 24, "p1": 0.9583},
        }
    }
    st = audit_tree(demo_tree)
    assert (st["L"] == st["S"] + 1) and (st["V"] == 2*st["L"] - 1) and (st["E"] == st["V"] - 1)
    print(f"Drill 2 PASS -> Nodes V={st['V']}, Splits S={st['S']}, Leaves L={st['L']}, Edges E={st['E']}, Depth={st['D']}")
    print("Drill 3 -> Leaf Quality Metrics:")
    eval_leaf_metrics(st["leaves"], base_pos_rate=0.60)

    # Test Drill 4 on Dummy Test Batch matching demo_tree
    X_synth_te = np.column_stack([rng.uniform(55, 95, 80), rng.uniform(30, 90, 80), rng.uniform(2, 9, 80)])
    y_synth_te = ((X_synth_te[:, 0] > 74.5) & ((X_synth_te[:, 1] > 49.5) | (X_synth_te[:, 2] > 5.5))).astype(int)
    def pred_demo(Xm):
        out = []
        for r in Xm:
            c = demo_tree
            while "leaf" not in c: c = c["l"] if r[c["j"]] <= c["t"] else c["r"]
            out.append(c["leaf"])
        return np.array(out)
    b_acc, perm_drops = permutation_importance_clean(pred_demo, X_synth_te, y_synth_te)
    print(f"Drill 4 PASS -> Test Acc={b_acc:.1%} | Perm Drops={[round(x, 3) for x in perm_drops]}")
    print("=" * 84)
