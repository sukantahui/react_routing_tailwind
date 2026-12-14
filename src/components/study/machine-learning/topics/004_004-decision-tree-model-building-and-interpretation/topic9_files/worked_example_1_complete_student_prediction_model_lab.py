import numpy as np

# Worked Example 1: Complete 120-Student Prediction Model (Prep -> Fit -> Eval -> Rules -> Perm Audit)
rng = np.random.default_rng(42)
N = 120
att = rng.uniform(50, 96, N)
mock = rng.uniform(32, 94, N)
labs = rng.integers(2, 11, N).astype(float)
pin_noise = rng.uniform(700120, 700135, N)  # Deliberate Noise Canary Feature!

# True realistic Barrackpore logic + 6% label noise
y = (((att >= 74) & (mock >= 49)) | ((att >= 74) & (labs >= 7))).astype(int)
flip = rng.random(N) < 0.06
y[flip] = 1 - y[flip]

X = np.column_stack([att, mock, labs, pin_noise])
cols = ["Attendance%", "MockScore%", "LabsDone", "NoisePinCode"]

# Stratified 75/25 split (90 train, 30 test)
idx0 = np.where(y == 0)[0]; idx1 = np.where(y == 1)[0]
rng.shuffle(idx0); rng.shuffle(idx1)
n0_tr = int(0.75 * len(idx0)); n1_tr = int(0.75 * len(idx1))
tr = np.concatenate([idx0[:n0_tr], idx1[:n1_tr]])
te = np.concatenate([idx0[n0_tr:], idx1[n1_tr:]])
X_tr, y_tr, X_te, y_te = X[tr], y[tr], X[te], y[te]

def gini(arr):
    if len(arr) == 0: return 0.0
    p = np.mean(arr == 1)
    return 1.0 - p**2 - (1 - p)**2

def build(Xm, ym, d=0, max_d=3, min_leaf=5):
    p1 = float(np.mean(ym == 1))
    if len(np.unique(ym)) == 1 or len(ym) < 2*min_leaf or d >= max_d:
        return {"leaf": int(p1 >= 0.5), "n": len(ym), "p1": p1}
    pg, best = gini(ym), (0.0, None)
    for j in range(Xm.shape[1]):
        u = np.sort(np.unique(Xm[:, j]))
        for i in range(len(u) - 1):
            t = 0.5 * (u[i] + u[i+1])
            m = Xm[:, j] <= t
            if m.sum() < min_leaf or (~m).sum() < min_leaf: continue
            g = pg - (m.sum()*gini(ym[m]) + (~m).sum()*gini(ym[~m])) / len(ym)
            if g > best[0]: best = (g, (j, t, m))
    if best[1] is None or best[0] <= 0:
        return {"leaf": int(p1 >= 0.5), "n": len(ym), "p1": p1}
    j, t, m = best[1]
    return {"feat": cols[j], "j": j, "t": t,
            "l": build(Xm[m], ym[m], d+1, max_d, min_leaf),
            "r": build(Xm[~m], ym[~m], d+1, max_d, min_leaf)}

def pred(node, Xm):
    out = []
    for row in Xm:
        c = node
        while "leaf" not in c: c = c["l"] if row[c["j"]] <= c["t"] else c["r"]
        out.append(c["leaf"])
    return np.array(out)

def dump_rules(node, pad=""):
    if "leaf" in node:
        lbl = "PASS" if node["leaf"] == 1 else "FAIL"
        print(f"{pad}-> LEAF: {lbl} (n={node['n']}, P_pass={node['p1']:.2f})")
        return
    print(f"{pad}[{node['feat']} <= {node['t']:.1f}]")
    dump_rules(node["l"], pad + "  (T) ")
    dump_rules(node["r"], pad + "  (F) ")

if __name__ == "__main__":
    dt_reg = build(X_tr, y_tr, max_d=3, min_leaf=5)
    dt_ovf = build(X_tr, y_tr, max_d=10, min_leaf=1)

    p_te = pred(dt_reg, X_te)
    te_acc = float(np.mean(p_te == y_te))
    print("=" * 84)
    print("TOPIC 9 LAB: WORKED EX 1 - COMPLETE 120-STUDENT PREDICTION PIPELINE")
    print("=" * 84)
    print(f"Unconstrained (d=10, leaf=1): Train={np.mean(pred(dt_ovf, X_tr)==y_tr):.1%} | Test={np.mean(pred(dt_ovf, X_te)==y_te):.1%}")
    print(f"Tuned Model   (d=3,  leaf=5): Train={np.mean(pred(dt_reg, X_tr)==y_tr):.1%} | Test={te_acc:.1%}\n")
    print("Extracted Readable Policy Rules:")
    dump_rules(dt_reg)

    print("\nTest-Set Permutation Importance (15 repeats):")
    for j, col in enumerate(cols):
        drops = []
        for _ in range(15):
            Xp = X_te.copy(); rng.shuffle(Xp[:, j])
            drops.append(te_acc - float(np.mean(pred(dt_reg, Xp) == y_te)))
        print(f"  {col:14s}: {np.mean(drops):+.3f}")
    print("=" * 84)
