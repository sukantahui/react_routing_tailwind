import numpy as np

# Topic 8 Lab: Worked Example 1 - Exact 2-2-2 ReLU -> Softmax MLP Forward Pass & CE Audit!
W1_row = np.array([[1.0, 0.5],
                   [-1.0, 1.0]])
b1 = np.array([0.0, 0.5])
W2_row = np.array([[1.0, -0.5],
                   [2.0,  1.0]])
b2 = np.array([0.0, 1.0])

relu = lambda z: np.maximum(0.0, z)
def softmax_1d(z):
    zs = z - np.max(z)
    ex = np.exp(zs)
    return ex / np.sum(ex)

# 1. Sample 1: x = [1.0, -1.0], true y = 0
x1 = np.array([1.0, -1.0])
z1 = x1 @ W1_row + b1
a1 = relu(z1)
z2 = a1 @ W2_row + b2
p1 = softmax_1d(z2)
ce1 = float(-np.log(p1[0]))
grad_z2 = p1 - np.array([1.0, 0.0])

assert np.allclose(z1, [2.0, 0.0], atol=1e-12)
assert np.allclose(a1, [2.0, 0.0], atol=1e-12)
assert np.allclose(z2, [2.0, 0.0], atol=1e-12)
assert np.allclose(p1, [0.88079708, 0.11920292], atol=1e-6)
assert np.isclose(ce1, 0.12692801, atol=1e-6)
assert abs(float(np.sum(grad_z2))) < 1e-12  # Conservation law!

# 2. Prove 2-Class Softmax([2, 0]) == [sigma(2.0), 1 - sigma(2.0)]!
sig2 = 1.0 / (1.0 + np.exp(-2.0))
assert np.isclose(p1[0], sig2, atol=1e-12)

# 3. Hint Check: x_neg = [-1.0, +1.0] -> z1=[-2, 1], a1=[0, 1], z2=[2.0, 2.0] -> exact [0.50, 0.50] tie!
x2 = np.array([-1.0, 1.0])
a1_2 = relu(x2 @ W1_row + b1)
z2_2 = a1_2 @ W2_row + b2
p2   = softmax_1d(z2_2)
assert np.allclose(a1_2, [0.0, 1.0], atol=1e-12)
assert np.allclose(z2_2, [2.0, 2.0], atol=1e-12)
assert np.allclose(p2, [0.5, 0.5], atol=1e-12)

print(f"x=[1,-1]: z1={z1} -> a1={a1} -> z2={z2} -> p={np.round(p1,4)}, CE={ce1:.4f} | x=[-1,1]: z2={z2_2} -> p={p2} | PASS")
