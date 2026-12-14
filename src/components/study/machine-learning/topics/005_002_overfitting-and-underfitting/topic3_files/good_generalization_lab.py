import numpy as np

# Topic 3 Lab: Approaching the Theoretical Bayes Optimal Limit Without Crossing Into Overfit Noise
rng = np.random.default_rng(303)
N = 600
x = rng.uniform(-1.5, 1.5, size=N)
# Probabilistic ground truth (irreducible randomness exists!)
p_true = 1.0 / (1.0 + np.exp(-(2.4 * x - 1.3 * (x ** 2) + 0.5)))
y = (rng.random(N) < p_true).astype(int)

# Oracle Bayes Classifier error rate (impossible for ANY model on x alone to beat long-term!)
bayes_preds = (p_true >= 0.5).astype(int)
bayes_acc = float(np.mean(bayes_preds == y)) * 100

tr_i, te_i = np.arange(350), np.arange(350, 600)

def poly_logreg(deg, lam=0.05, steps=450, lr=0.25):
    def make_phi(v):
        return np.column_stack([np.ones(len(v))] + [v ** p for p in range(1, deg + 1)])
    Phi_tr, Phi_te = make_phi(x[tr_i]), make_phi(x[te_i])
    w = np.zeros(Phi_tr.shape[1])
    for _ in range(steps):
        p = 1.0 / (1.0 + np.exp(-np.clip(Phi_tr @ w, -20, 20)))
        g = (Phi_tr.T @ (p - y[tr_i])) / len(tr_i)
        g[1:] += lam * w[1:]
        w -= lr * g
    p_te = 1.0 / (1.0 + np.exp(-np.clip(Phi_te @ w, -20, 20)))
    tr_acc = float(np.mean(((Phi_tr @ w) >= 0) == y[tr_i])) * 100
    te_acc = float(np.mean((p_te >= 0.5) == y[te_i])) * 100
    brier  = float(np.mean((p_te - y[te_i]) ** 2))
    return tr_acc, te_acc, brier

if __name__ == "__main__":
    print("=" * 84)
    print(f"TOPIC 3 LAB: PURSUING GOOD GENERALIZATION NEAR BAYES ORACLE CEILING ({bayes_acc:.1f}%)")
    print("=" * 84)
    for name, deg, lam in [("Rigid Linear (Underfit)", 1, 0.01), ("Quadratic Balanced (Sweet Spot)", 2, 0.05), ("Wild Deg 8 Unreg (Overfit)", 8, 0.0)]:
        tr_a, te_a, br = poly_logreg(deg, lam)
        print(f"{name:32s} | Train: {tr_a:5.1f}% | Test: {te_a:5.1f}% | Test Brier Loss: {br:.4f}")
    print("=" * 84)
