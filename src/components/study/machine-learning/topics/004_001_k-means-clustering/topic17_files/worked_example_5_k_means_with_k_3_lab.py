import numpy as np

labels_pts = ["A", "B", "C", "D", "E", "F"]
X = np.array([[1,1], [2,2], [4,4], [5,5], [8,2], [9,1]], dtype=float)

# Initial seeds: A(1,1), C(4,4), E(8,2)
centroids = np.array([[1,1], [4,4], [8,2]], dtype=float)
prev_assign = None

for it in range(1, 10):
    # Compute full N x K squared Euclidean matrix
    d2 = np.sum((X[:, None, :] - centroids[None, :, :]) ** 2, axis=2)
    assign = np.argmin(d2, axis=1)
    wcss = float(np.sum(np.min(d2, axis=1)))

    print(f"=== Iteration {it} (Centroids: {[tuple(c.tolist()) for c in centroids]}) ===")
    for i, nm in enumerate(labels_pts):
        print(f"  {nm}{tuple(X[i].astype(int).tolist())} -> d2={np.round(d2[i], 2).tolist()} -> C{assign[i]+1}")
    print(f"  WCSS against current centroids = {wcss:.2f}")

    if prev_assign is not None and np.array_equal(assign, prev_assign):
        print(f"\nCONVERGED at Iteration {it}! Final WCSS = {wcss:.2f}")
        break

    centroids = np.array([X[assign == k].mean(axis=0) for k in range(3)])
    prev_assign = assign.copy()

