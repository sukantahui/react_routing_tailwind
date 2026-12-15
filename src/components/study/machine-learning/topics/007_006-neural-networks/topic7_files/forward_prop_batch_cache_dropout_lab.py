import numpy as np

# Topic 7 Lab: Vectorized Forward Pass Equivalence, Step-0 Loss Sanity (ln K) & Inverted Dropout!
rng = np.random.default_rng(767)
relu = lambda z: np.maximum(0.0, z)

def safe_softmax(Z):
    Zs = Z - np.max(Z, axis=1, keepdims=True)
    ex = np.exp(Zs)
    return ex / np.sum(ex, axis=1, keepdims=True)

# 1. Build 3-Layer Network [16 -> 32 -> 16 -> 5] with He init & zero final small init
X = rng.normal(0, 1.0, (256, 16))
W1 = rng.normal(0, np.sqrt(2/16), (16, 32)); b1 = np.zeros(32)
W2 = rng.normal(0, np.sqrt(2/32), (32, 16)); b2 = np.zeros(16)
W3 = rng.normal(0, 0.01, (16, 5));           b3 = np.zeros(5)

# Vectorized Matrix Batch Forward Pass + Cache Recording
A1 = relu(X @ W1 + b1)
A2 = relu(A1 @ W2 + b2)
Z3 = A2 @ W3 + b3
P_batch = safe_softmax(Z3)

# Serial row-by-row loop check -> bit/float equivalence (< 1e-13)!
P_serial = []
for i in range(len(X)):
    a1 = relu(X[i] @ W1 + b1)
    a2 = relu(a1 @ W2 + b2)
    z3 = a2 @ W3 + b3
    ex = np.exp(z3 - np.max(z3))
    P_serial.append(ex / np.sum(ex))
P_serial = np.array(P_serial)
assert np.allclose(P_batch, P_serial, atol=1e-13)

# 2. Step-0 Loss Sanity Check on Balanced 5-Class Targets: Cross-Entropy MUST hover near ln(5) = 1.6094!
y_idx = np.arange(len(X)) % 5
ce_step0 = float(-np.mean(np.log(P_batch[np.arange(len(X)), y_idx] + 1e-15)))
assert abs(ce_step0 - np.log(5.0)) < 0.05

# 3. Inverted Dropout Scaling Check (p = 0.25 -> keep = 0.75 -> scale 1/0.75)
A_dense = np.ones((2000, 64)) * 2.0
mask = (rng.random(A_dense.shape) >= 0.25).astype(float)
A_train_drop = (A_dense * mask) / (1.0 - 0.25)
assert abs(float(np.mean(A_train_drop)) - float(np.mean(A_dense))) < 0.04  # Unbiased expectation!

print(f"Batch vs Serial MaxDiff={np.max(np.abs(P_batch-P_serial)):.1e} | Step0 CE={ce_step0:.4f} (~ln5={np.log(5):.4f}) | Inverted Drop Mean={np.mean(A_train_drop):.3f} (~2.0) | PASS")
