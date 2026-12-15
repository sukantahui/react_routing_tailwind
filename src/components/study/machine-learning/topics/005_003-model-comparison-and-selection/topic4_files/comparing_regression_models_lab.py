import numpy as np

# Topic 4 Lab: Comparing Ridge vs Poly-Ridge vs Regression Tree (Accuracy, Outliers & Extrapolation Trap!)
rng = np.random.default_rng(444)
N = 250
# Smooth curved salary/price relationship across x in [0, 10] (with test slice testing BOTH interior AND extrapolation [10..13]!)
x_tr = rng.uniform(0, 10, size=180)
y_tr = 12.0 + 3.5 * x_tr + 0.65 * (x_tr ** 2) + rng.normal(0, 3.0, size=180)

x_te_in  = rng.uniform(0.5, 9.5, size=50)
y_te_in  = 12.0 + 3.5 * x_te_in  + 0.65 * (x_te_in ** 2)  + rng.normal(0, 3.0, size=50)
x_te_ext = rng.uniform(10.5, 13.0, size=40)  # Beyond max training range x=10!
y_te_ext = 12.0 + 3.5 * x_te_ext + 0.65 * (x_te_ext ** 2) + rng.normal(0, 3.0, size=40)

def fit_poly_ridge(x, y, deg, lam=1.0):
    A = np.column_stack([np.ones(len(x))] + [x ** p for p in range(1, deg + 1)])
    R = np.eye(deg + 1) * lam; R[0, 0] = 0.0
    w = np.linalg.solve(A.T @ A + R, A.T @ y)
    return lambda xq: np.column_stack([np.ones(len(xq))] + [xq ** p for p in range(1, deg + 1)]) @ w

def fit_reg_tree(x, y, d=0, max_d=4, min_leaf=8):
    if d >= max_d or len(y) < 2 * min_leaf:
        return {"leaf": float(np.mean(y))}
    u = np.sort(np.unique(x))
    best = (1e18, None)
    for i in range(len(u) - 1):
        t = 0.5 * (u[i] + u[i+1]); m = x <= t
        if m.sum() < min_leaf or (~m).sum() < min_leaf: continue
        sse = float(np.sum((y[m] - y[m].mean())**2) + np.sum((y[~m] - y[~m].mean())**2))
        if sse < best[0]: best = (sse, (t, m))
    if best[1] is None: return {"leaf": float(np.mean(y))}
    t, m = best[1]
    return {"t": t, "l": fit_reg_tree(x[m], y[m], d+1, max_d, min_leaf), "r": fit_reg_tree(x[~m], y[~m], d+1, max_d, min_leaf)}

def pred_tree(node, xq):
    out = []
    for v in xq:
        c = node
        while "leaf" not in c: c = c["l"] if v <= c["t"] else c["r"]
        out.append(c["leaf"])
    return np.array(out)

def rmse_mae(yt, yp):
    return float(np.sqrt(np.mean((yt - yp) ** 2))), float(np.mean(np.abs(yt - yp)))

if __name__ == "__main__":
    p_dummy = lambda xq: np.full_like(xq, float(np.mean(y_tr)))
    p_lin   = fit_poly_ridge(x_tr, y_tr, deg=1, lam=0.1)
    p_poly2 = fit_poly_ridge(x_tr, y_tr, deg=2, lam=0.1)
    tree4   = fit_reg_tree(x_tr, y_tr, max_d=4, min_leaf=8)
    p_tree  = lambda xq: pred_tree(tree4, xq)

    print("=" * 88)
    print("TOPIC 4 LAB: REGRESSION BENCHMARK — INTERIOR ACCURACY vs EXTRAPOLATION [10.5..13.0]")
    print("=" * 88)
    for name, fn in [("0) Dummy Mean Baseline", p_dummy), ("1) Linear Ridge (Deg 1)", p_lin), ("2) Quadratic Ridge (Deg 2)", p_poly2), ("3) Reg Tree (max_depth=4)", p_tree)]:
        r_in, m_in   = rmse_mae(y_te_in,  fn(x_te_in))
        r_ex, m_ex   = rmse_mae(y_te_ext, fn(x_te_ext))
        print(f"{name:27s} | Interior RMSE: {r_in:5.2f} (MAE {m_in:4.2f}) | Extrap RMSE: {r_ex:6.2f} (MAE {m_ex:5.2f})")
    print("-" * 88)
    print("Notice: Reg Tree handles Interior nicely (~4.8), yet CLAMPS FLAT on Extrapolation (>40 error) vs Deg 2!")
    print("=" * 88)
