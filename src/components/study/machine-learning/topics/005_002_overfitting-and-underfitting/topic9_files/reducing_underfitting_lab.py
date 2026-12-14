import numpy as np

# Topic 9 Lab: Systematically Curing Underfitting (Domain Ratio + Easing Penalty + Nonlinear Basis)
rng = np.random.default_rng(909)
N = 300
weight = rng.uniform(45, 110, size=N)
height = rng.uniform(1.50, 1.95, size=N)
# Realistic multiplicative domain rule: Obese Risk if BMI = W / H^2 >= 27.5
true_bmi = weight / (height ** 2)
y = ((true_bmi + rng.normal(0, 0.7, N)) >= 27.5).astype(int)

tr_i, te_i = np.arange(200), np.arange(200, 300)

def stump_best_acc(x_1d, y_all, tr, te):
    u = np.sort(np.unique(x_1d[tr]))
    best_t, best_tr = None, -1.0
    for i in range(len(u) - 1):
        t = 0.5 * (u[i] + u[i+1])
        for sign in [1, -1]:
            p = (x_1d[tr] >= t).astype(int) if sign == 1 else (x_1d[tr] < t).astype(int)
            acc = float(np.mean(p == y_all[tr]))
            if acc > best_tr: best_tr, best_t = acc, (t, sign)
    t, sign = best_t
    p_te = (x_1d[te] >= t).astype(int) if sign == 1 else (x_1d[te] < t).astype(int)
    return best_tr * 100, float(np.mean(p_te == y_all[te])) * 100

def fit_logreg_scaled(X_mat, lam=0.01, steps=500):
    Xtr, Xte = X_mat[tr_i], X_mat[te_i]
    mu, sd = Xtr.mean(axis=0), Xtr.std(axis=0) + 1e-8
    Ztr = np.column_stack([np.ones(len(Xtr)), (Xtr - mu) / sd])
    Zte = np.column_stack([np.ones(len(Xte)), (Xte - mu) / sd])
    w = np.zeros(Ztr.shape[1])
    for _ in range(steps):
        p = 1.0 / (1.0 + np.exp(-np.clip(Ztr @ w, -20, 20)))
        g = (Ztr.T @ (p - y[tr_i])) / len(tr_i)
        g[1:] += lam * w[1:]
        w -= 0.25 * g
    return float(np.mean(((Ztr @ w) >= 0) == y[tr_i])) * 100, float(np.mean(((Zte @ w) >= 0) == y[te_i])) * 100

if __name__ == "__main__":
    print("=" * 84)
    print("TOPIC 9 LAB: CURING UNDERFITTING — STUMP vs ENGINEERED DOMAIN RATIO & EASED PENALTY")
    print("=" * 84)
    s_tr, s_te = stump_best_acc(weight, y, tr_i, te_i)
    r_tr, r_te = fit_logreg_scaled(np.column_stack([weight, height]), lam=50.0) # Crushed by penalty!
    e_tr, e_te = fit_logreg_scaled(np.column_stack([weight, height, true_bmi]), lam=0.05) # Ratio + clean lam!
    b_tr, b_te = stump_best_acc(true_bmi, y, tr_i, te_i)
    print(f"1) Single Weight Stump (Weak Signal!)        | Train: {s_tr:5.1f}% | Test: {s_te:5.1f}% -> HIGH BIAS!")
    print(f"2) Raw Features + Crushing lam=50.0          | Train: {r_tr:5.1f}% | Test: {r_te:5.1f}% -> OVER-PENALIZED!")
    print(f"3) Engineered BMI Stump (Domain Ratio Only!) | Train: {b_tr:5.1f}% | Test: {b_te:5.1f}% -> CURED IN 1 CUT!")
    print(f"4) Full Features + BMI + Tuned lam=0.05      | Train: {e_tr:5.1f}% | Test: {e_te:5.1f}% -> SOLVED!")
    print("=" * 84)
