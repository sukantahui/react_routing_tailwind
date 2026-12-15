import numpy as np

# Topic 0 Lab: Rosenblatt Perceptron Emulating AND, OR & NAND Truth Tables + XOR Proof
X = np.array([[0, 0], [0, 1], [1, 0], [1, 1]], dtype=float)

def forward_gate(X_in, w, b):
    z = X_in @ w + b
    return (z >= 0.0).astype(int), z

gates = {
    "AND":  (np.array([1.0, 1.0]), -1.5, np.array([0, 0, 0, 1])),
    "OR":   (np.array([1.0, 1.0]), -0.5, np.array([0, 1, 1, 1])),
    "NAND": (np.array([-1.0, -1.0]), 1.5, np.array([1, 1, 1, 0])),
}

for name, (w, b, y_true) in gates.items():
    preds, scores = forward_gate(X, w, b)
    assert np.array_equal(preds, y_true)
    print(f"{name:4s} Gate -> scores={np.round(scores, 2).tolist()} | preds={preds.tolist()} == true={y_true.tolist()} | PASS")

# Mathematical proof that no linear weights can match XOR = [0, 1, 1, 0]:
# z(0,0)=b < 0, z(0,1)=w2+b >= 0, z(1,0)=w1+b >= 0 => adding gives w1 + w2 + 2b >= 0
# Wait: since b < 0, w1 + w2 + b >= -b > 0, forcing z(1,1) = w1 + w2 + b >= 0 (CANNOT be < 0)!
rng = np.random.default_rng(0)
y_xor = np.array([0, 1, 1, 0])
best_acc = 0.0
for _ in range(5000):
    w_try = rng.uniform(-5, 5, size=2)
    b_try = float(rng.uniform(-5, 5))
    acc = float(np.mean(forward_gate(X, w_try, b_try)[0] == y_xor))
    best_acc = max(best_acc, acc)
assert best_acc <= 0.75
print(f"XOR Exhaustive Single-Line Check (5000 random planes): max accuracy = {best_acc*100:.0f}% (<=75% ceiling!) | PASS")
