import numpy as np

# Worked Example 2: Loan Approval Decision Tree + Cost-Sensitive Reason Trace
# Features: [CIBIL, MonthlyIncome_INR, Collateral(0/1)] -> y: 1=REPAID, 0=DEFAULT
X_loan = np.array([
    [760, 62000, 0], [740, 48000, 1], [720, 42000, 0], [780, 95000, 0], # Prime + Income >= 35k -> SAFE
    [730, 22000, 0], [715, 25000, 0],                                    # Prime + Low Income -> DEFAULT RISK
    [650, 50000, 1], [670, 38000, 1], [630, 72000, 1],                   # Sub-prime + Collateral=1 -> SAFE
    [640, 45000, 0], [610, 30000, 0], [665, 28000, 0], [620, 55000, 0]   # Sub-prime + No Collateral -> DEFAULT
], dtype=float)
y_loan = np.array([1,1,1,1, 0,0, 1,1,1, 0,0,0,0])
cols = ["CIBIL", "Income_INR", "Collateral"]

def gini(y):
    if len(y) == 0: return 0.0
    p = np.mean(y == 1)
    return 1.0 - p**2 - (1 - p)**2

def build_loan_tree(X, y, depth=0, max_d=3):
    if len(np.unique(y)) == 1 or depth >= max_d:
        p1 = float(np.mean(y == 1))
        return {"leaf": int(p1 >= 0.5), "p_repay": p1, "n": len(y)}
    pg, best = gini(y), (0.0, None)
    for j in range(X.shape[1]):
        u = np.sort(np.unique(X[:, j]))
        for i in range(len(u) - 1):
            t = 0.5 * (u[i] + u[i+1])
            m = X[:, j] <= t
            wg = (m.sum()*gini(y[m]) + (~m).sum()*gini(y[~m])) / len(y)
            if (pg - wg) > best[0]:
                best = (pg - wg, (j, t, m))
    if best[1] is None:
        p1 = float(np.mean(y == 1))
        return {"leaf": int(p1 >= 0.5), "p_repay": p1, "n": len(y)}
    j, t, m = best[1]
    return {"feat": cols[j], "j": j, "t": t, "left": build_loan_tree(X[m], y[m], depth+1, max_d), "right": build_loan_tree(X[~m], y[~m], depth+1, max_d)}

def audit_applicant(node, vec, reasons=None):
    if reasons is None: reasons = []
    if "leaf" in node:
        return ("APPROVE" if node["leaf"] == 1 else "DECLINE"), node["p_repay"], reasons
    if vec[node["j"]] <= node["t"]:
        return audit_applicant(node["left"], vec, reasons + [f"{node['feat']}={vec[node['j']]:,.0f} <= {node['t']:,.1f}"])
    return audit_applicant(node["right"], vec, reasons + [f"{node['feat']}={vec[node['j']]:,.0f} > {node['t']:,.1f}"])

if __name__ == "__main__":
    print("=" * 84)
    print("TOPIC 14 LAB: WORKED EXAMPLE 2 - LOAN APPROVAL & ADVERSE REASON LOGS")
    print("=" * 84)
    dt = build_loan_tree(X_loan, y_loan)
    print(f"Learned Root Split: [{dt['feat']} <= {dt['t']:.1f}]\n")
    tests = [
        ("Applicant A (Prime High Inc)",   [750, 58000, 0]),
        ("Applicant B (Sub-prime + FD)",   [660, 42000, 1]),
        ("Applicant C (Sub-prime Unsec)",  [640, 48000, 0]),
        ("Applicant D (Prime Low Inc)",    [735, 24000, 0]),
    ]
    for label, row in tests:
        dec, prob, path = audit_applicant(dt, row)
        print(f"{label:30s} -> {dec:7s} (P_repay={prob:.2f}) | Reason: {' AND '.join(path)}")
    print("=" * 84)

