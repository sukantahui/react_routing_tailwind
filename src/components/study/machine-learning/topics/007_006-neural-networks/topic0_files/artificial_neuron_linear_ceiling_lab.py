import numpy as np

# Topic 0 Lab: Single Artificial Neuron Linear Power (AND/OR 100%) vs Non-Linear XOR Ceiling!
X_gate = np.array([[0., 0.], [0., 1.], [1., 0.], [1., 1.]])
y_and  = np.array([0., 0., 0., 1.])
y_or   = np.array([0., 1., 1., 1.])
y_xor  = np.array([0., 1., 1., 0.])

def sigmoid(z):
    return 1.0 / (1.0 + np.exp(-np.clip(z, -30, 30)))

def fit_single_neuron(X, y, steps=800, lr=0.8):
    w = np.zeros(X.shape[1])
    b = 0.0
    for _ in range(steps):
        p = sigmoid(X @ w + b)
        w -= lr * (X.T @ (p - y)) / len(X)
        b -= lr * float(np.mean(p - y))
    preds = (sigmoid(X @ w + b) >= 0.5).astype(float)
    return float(np.mean(preds == y)), w, b

acc_and, w_a, b_a = fit_single_neuron(X_gate, y_and)
acc_or,  _,   _   = fit_single_neuron(X_gate, y_or)
acc_xor, _,   _   = fit_single_neuron(X_gate, y_xor)

assert acc_and == 1.0 and acc_or == 1.0
assert acc_xor < 1.0  # Mathematically impossible for 1 linear hyperplane!

# Exact Constructive Proof: Combining 2 Hidden Neurons (OR + NAND -> AND) Solves XOR 100%!
z_or   = X_gate @ np.array([10., 10.]) - 5.0
z_nand = X_gate @ np.array([-10., -10.]) + 15.0
H_2    = (np.column_stack([sigmoid(z_or), sigmoid(z_nand)]) >= 0.5).astype(float)
y_hat_xor = ((H_2 @ np.array([10., 10.]) - 15.0) >= 0.0).astype(float)
assert np.array_equal(y_hat_xor, y_xor)

print(f"Single Neuron Acc: AND={acc_and*100:.0f}%, OR={acc_or*100:.0f}% | XOR={acc_xor*100:.0f}% (<100% Linear Ceiling!) | 2-Unit Hidden Composed XOR=100% | PASS")
