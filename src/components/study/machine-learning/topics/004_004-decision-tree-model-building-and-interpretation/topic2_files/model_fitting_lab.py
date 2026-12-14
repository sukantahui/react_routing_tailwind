import numpy as np

# Topic 2 Lab: Inspecting Decision Tree Model Fitting, Sample Weighting & Post-Fit Artifacts
class CustomDecisionTree:
    def __init__(self, max_depth=3, min_samples_leaf=2, balanced=False):
        self.max_depth = max_depth
        self.min_samples_leaf = min_samples_leaf
        self.balanced = balanced
        self.tree_ = None
        self.classes_ = None
        self.node_count_ = 0

    def _weighted_gini(self, y, w):
        tot = np.sum(w)
        if tot == 0: return 0.0
        p1 = np.sum(w[y == 1]) / tot
        return 1.0 - p1**2 - (1.0 - p1)**2

    def _build(self, X, y, w, d=0):
        self.node_count_ += 1
        w_pos = float(np.sum(w[y == 1]))
        w_tot = float(np.sum(w))
        if len(np.unique(y)) == 1 or d >= self.max_depth or len(y) < 2 * self.min_samples_leaf:
            return {"leaf": int(w_pos / w_tot >= 0.5), "prob1": round(w_pos / w_tot, 3), "n": len(y)}
        pg, best = self._weighted_gini(y, w), (0.0, None)
        for j in range(X.shape[1]):
            u = np.sort(np.unique(X[:, j]))
            for i in range(len(u) - 1):
                t = 0.5 * (u[i] + u[i+1])
                m = X[:, j] <= t
                if m.sum() < self.min_samples_leaf or (~m).sum() < self.min_samples_leaf:
                    continue
                wg = (w[m].sum()*self._weighted_gini(y[m], w[m]) + w[~m].sum()*self._weighted_gini(y[~m], w[~m])) / w_tot
                if (pg - wg) > best[0]: best = (pg - wg, (j, t, m))
        if best[1] is None:
            return {"leaf": int(w_pos / w_tot >= 0.5), "prob1": round(w_pos / w_tot, 3), "n": len(y)}
        j, t, m = best[1]
        return {"j": j, "t": t, "l": self._build(X[m], y[m], w[m], d+1), "r": self._build(X[~m], y[~m], w[~m], d+1)}

    def fit(self, X, y):
        X, y = np.asarray(X, dtype=float), np.asarray(y, dtype=int)
        if X.ndim != 2: raise ValueError("X must be 2D!")
        self.classes_ = np.unique(y)
        w = np.ones(len(y), dtype=float)
        if self.balanced:
            for c in self.classes_:
                w[y == c] = len(y) / (len(self.classes_) * np.sum(y == c))
        self.node_count_ = 0
        self.tree_ = self._build(X, y, w, 0)
        return self

if __name__ == "__main__":
    # Imbalanced dataset: 12 Neg (0) vs 3 Pos (1) -> weight ratio = 4x on class 1!
    X = np.array([[20],[25],[30],[35],[40],[45],[50],[55],[60],[65],[70],[72], [75],[82],[90]], dtype=float)
    y = np.array([0]*12 + [1]*3)
    dt_norm = CustomDecisionTree(max_depth=2, min_samples_leaf=2, balanced=False).fit(X, y)
    dt_bal  = CustomDecisionTree(max_depth=2, min_samples_leaf=2, balanced=True).fit(X, y)
    print("=" * 80)
    print("TOPIC 2 LAB: .fit() HYPERPARAMETERS, POST-FIT ARTIFACTS & BALANCED WEIGHTS")
    print("=" * 80)
    print(f"Normal Fit    -> classes_={dt_norm.classes_.tolist()} | nodes={dt_norm.node_count_} | root_thresh={dt_norm.tree_['t']}")
    print(f"Balanced Fit  -> classes_={dt_bal.classes_.tolist()} | nodes={dt_bal.node_count_} | root_thresh={dt_bal.tree_['t']}")
    print("=" * 80)
