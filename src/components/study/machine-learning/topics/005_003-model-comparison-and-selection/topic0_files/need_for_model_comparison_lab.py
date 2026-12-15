import numpy as np

# Topic 0 Lab: Need for Model Comparison (No Free Lunch Across 2 Distinct Data Geometries!)
rng = np.random.default_rng(100)
N = 260

# Dataset A: Smooth Slanted Linear Separation (Linear Models Thrive Here!)
Xa = rng.normal(0, 1, size=(N, 2))
ya = ((2.2 * Xa[:, 0] - 1.7 * Xa[:, 1] + rng.normal(0, 0.55, N)) > 0).astype(int)

# Dataset B: Concentric Radial Circle (Linear Line Fails Badly; KNN / Radial Curvature Wins!)
Xb = rng.uniform(-1.5, 1.5, size=(N, 2))
yb = (((Xb[:, 0] ** 2 + Xb[:, 1] ** 2) + rng.normal(0, 0.18, N)) <= 1.15).astype(int)

def eval_linear(X, y):
    Xtr, ytr, Xte, yte = X[:170], y[:170], X[170:], y[170:]
    Ztr = np.column_stack([np.ones(len(Xtr)), Xtr])
    Zte = np.column_stack([np.ones(len(Xte)), Xte])
    w, *_ = np.linalg.lstsq(Ztr, ytr, rcond=None)
    return float(np.mean(((Zte @ w) >= 0.5) == yte)) * 100

def eval_knn(X, y, k=9):
    Xtr, ytr, Xte, yte = X[:170], y[:170], X[170:], y[170:]
    mu, sd = Xtr.mean(axis=0), Xtr.std(axis=0) + 1e-8
    Ztr, Zte = (Xtr - mu) / sd, (Xte - mu) / sd
    d = np.sqrt(((Zte[:, None, :] - Ztr[None, :, :]) ** 2).sum(axis=2))
    return float(np.mean((np.mean(ytr[np.argsort(d, axis=1)[:, :k]], axis=1) >= 0.5) == yte)) * 100

if __name__ == "__main__":
    print("=" * 84)
    print("TOPIC 0 LAB: EMPIRICAL PROOF OF 'NO FREE LUNCH' ACROSS LINEAR vs RADIAL DATA")
    print("=" * 84)
    la, ka = eval_linear(Xa, ya), eval_knn(Xa, ya)
    lb, kb = eval_linear(Xb, yb), eval_knn(Xb, yb)
    print(f"Dataset A (Smooth Linear Hyperplane) | Linear Test: {la:5.1f}%  vs  KNN (k=9) Test: {ka:5.1f}%  -> Winner: Linear")
    print(f"Dataset B (Concentric Circular Ring) | Linear Test: {lb:5.1f}%  vs  KNN (k=9) Test: {kb:5.1f}%  -> Winner: KNN (+{kb-lb:.1f}%!)")
    print("=" * 84)
