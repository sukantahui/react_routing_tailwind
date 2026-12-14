import numpy as np

# Worked Example 2: Loan Approval Model (Numeric INR + One-Hot Emp + LTI Ratio + Cutoff tau + Reasons)
rng = np.random.default_rng(77)
N = 140
cibil = rng.integers(560, 830, N).astype(float)
income_mo = rng.integers(18000, 110000, N).astype(float)
emp_salaried = rng.integers(0, 2, N).astype(float)   # One-Hot clean binary 1=Salaried, 0=SelfEmployed
colat = rng.integers(0, 2, N).astype(float)
loan_amt = rng.integers(50000, 1800000, N).astype(float)
lti = loan_amt / (12.0 * income_mo)                  # Engineered Leverage Ratio!

# Realistic domain target with mild noise
y = (
    ((cibil >= 695) & (lti <= 1.35) & (income_mo >= 30000)) |
    ((cibil < 695) & (colat == 1) & (lti <= 1.15))
).astype(int)
noise = rng.random(N) < 0.07
y[noise] = 1 - y[noise]

X = np.column_stack([cibil, income_mo, lti, colat, emp_salaried])
cols = ["CIBIL", "Income_INR", "Loan_Income_Ratio", "Collateral", "Emp_Salaried"]

# Stratified split: 100 Train / 40 Test
i0, i1 = np.where(y == 0)[0], np.where(y == 1)[0]
rng.shuffle(i0); rng.shuffle(i1)
tr = np.concatenate([i0[:int(0.71*len(i0))], i1[:int(0.71*len(i1))]])
te = np.concatenate([i0[int(0.71*len(i0)):], i1[int(0.71*len(i1)):]])
X_tr, y_tr, X_te, y_te = X[tr], y[tr], X[te], y[te]

def gini(arr):
    if len(arr) == 0: return 0.0
    p = np.mean(arr == 1)
    return 1.0 - p**2 - (1 - p)**2

def build(Xm, ym, d=0, max_d=4, min_leaf=6):
    p1 = float(np.mean(ym == 1))
    if len(np.unique(ym)) == 1 or len(ym) < 2*min_leaf or d >= max_d:
        return {"leaf": int(p1 >= 0.5), "p_repay": p1, "n": len(ym)}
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
        return {"leaf": int(p1 >= 0.5), "p_repay": p1, "n": len(ym)}
    j, t, m = best[1]
    return {"feat": cols[j], "j": j, "t": t,
            "l": build(Xm[m], ym[m], d+1, max_d, min_leaf),
            "r": build(Xm[~m], ym[~m], d+1, max_d, min_leaf)}

def trace(node, row):
    reasons, c = [], node
    while "leaf" not in c:
        go_l = row[c["j"]] <= c["t"]
        op = "<=" if go_l else ">"
        reasons.append(f"{c['feat']}={row[c['j']]:,.2f} {op} {c['t']:,.2f}")
        c = c["l"] if go_l else c["r"]
    return c["p_repay"], reasons

if __name__ == "__main__":
    dt = build(X_tr, y_tr, max_d=4, min_leaf=6)
    probs = np.array([trace(dt, r)[0] for r in X_te])
    print("=" * 88)
    print("TOPIC 10 LAB: WORKED EX 2 - BANK LOAN UNDERWRITING (RATIO + CUTOFF + ADVERSE AUDIT)")
    print("=" * 88)
    for tau in [0.50, 0.70]:
        preds = (probs >= tau).astype(int)
        app_mask = preds == 1
        prec = float(np.mean(y_te[app_mask] == 1)) if app_mask.any() else 0.0
        print(f"Cutoff tau={tau:.2f} -> Approved={app_mask.sum():2d}/{len(y_te)} | Safe-Approval Precision={prec:.1%} | Acc={np.mean(preds==y_te):.1%}")

    # Sample Adverse Notice on risky high-leverage borrower: CIBIL=750, Inc=75k, Loan=20L (LTI=2.22!)
    risky = np.array([750, 75000, 2000000/(12*75000), 0, 1], dtype=float)
    p_r, path_r = trace(dt, risky)
    print(f"\nHigh-Leverage Check [CIBIL=750, Inc=75k, Loan=20L -> LTI={risky[2]:.2f}]: P_repay={p_r:.2f}")
    print(f"  Adverse Trace: {' AND '.join(path_r)}")
    print("=" * 88)
