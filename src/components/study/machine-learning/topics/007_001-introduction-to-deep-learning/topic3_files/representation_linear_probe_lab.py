import numpy as np

# Topic 3 Lab: Proving Deep Layers Untangle Concentric Circles Into Linear Separability (Linear Probing h0 -> h1 -> h2!)
rng = np.random.default_rng(3030)
angles = rng.uniform(0, 2 * np.pi, 160)
r_in = rng.uniform(0.15, 0.75, 80);  r_out = rng.uniform(1.35, 2.0, 80)
X = np.vstack([
    np.column_stack([r_in * np.cos(angles[:80]), r_in * np.sin(angles[:80])]),
    np.column_stack([r_out * np.cos(angles[80:]), r_out * np.sin(angles[80:])]),
])
y = np.hstack([np.ones(80), np.zeros(80)])[:, None]
sigmoid = lambda z: 1.0 / (1.0 + np.exp(-np.clip(z, -25.0, 25.0)))

# Train compact 2 -> 16 -> 8 -> 1 Neural Representation Learner:
W1 = rng.normal(0, 0.7, (2, 16)); b1 = np.zeros((1, 16))
W2 = rng.normal(0, 0.5, (16, 8)); b2 = np.zeros((1, 8))
W3 = rng.normal(0, 0.5, (8, 1));  b3 = np.zeros((1, 1))

for _ in range(1400):
    z1 = X @ W1 + b1; h1 = np.maximum(0.0, z1)
    z2 = h1 @ W2 + b2; h2 = np.maximum(0.0, z2)
    p = sigmoid(h2 @ W3 + b3)
    d3 = (p - y) / len(X)
    d2 = (d3 @ W3.T) * (z2 > 0.0)
    d1 = (d2 @ W2.T) * (z1 > 0.0)
    W3 -= 0.35 * (h2.T @ d3); b3 -= 0.35 * np.sum(d3, 0, keepdims=True)
    W2 -= 0.35 * (h1.T @ d2); b2 -= 0.35 * np.sum(d2, 0, keepdims=True)
    W1 -= 0.35 * (X.T @ d1);  b1 -= 0.35 * np.sum(d1, 0, keepdims=True)

# Probe Pure LINEAR Logistic Classifier directly on Raw Input (h0) vs Hidden Layer 1 (h1) vs Deepest Layer (h2)!
def linear_probe(H):
    Hb = np.column_stack([np.ones(len(H)), H])
    w_p = np.zeros((Hb.shape[1], 1))
    for _ in range(400):
        pr = sigmoid(Hb @ w_p)
        w_p -= 0.5 * (Hb.T @ (pr - y) / len(H))
    return float(np.mean((sigmoid(Hb @ w_p) >= 0.5) == y))

h1_feat = np.maximum(0.0, X @ W1 + b1)
h2_feat = np.maximum(0.0, h1_feat @ W2 + b2)

acc_h0 = linear_probe(X)
acc_h1 = linear_probe(h1_feat)
acc_h2 = linear_probe(h2_feat)

assert acc_h0 < 0.65            # Linear probe fails completely on raw tangled circles!
assert acc_h2 >= 0.98           # Deep representation h2 turns circles 100% linearly separable!

print("LINEAR PROBING PROGRESSION ACROSS DEPTH (Same Convex Logistic Head!):")
print(f"  Layer 0 (Raw 2D Coordinates)     Linear Probe Acc = {acc_h0:.2%} (Tangled!)")
print(f"  Layer 1 (16-D Intermediate)      Linear Probe Acc = {acc_h1:.2%}")
print(f"  Layer 2 (8-D Deepest Embedding)  Linear Probe Acc = {acc_h2:.2%} (Untangled Linearly!) | PASS")
