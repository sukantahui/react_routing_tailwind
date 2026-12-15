import numpy as np

# Topic 6 Lab: Exact Parameter Count Formulas + 14-Layer Plain Vanishing vs Residual Skip Gradient Flow!
def count_architecture(widths):
    depth = len(widths) - 1
    weights = sum(widths[i] * widths[i + 1] for i in range(depth))
    biases  = sum(widths[i + 1] for i in range(depth))
    return depth, weights, biases, weights + biases

d1, w1, b1, tot1 = count_architecture([784, 256, 128, 10])
d2, w2, b2, tot2 = count_architecture([10, 20, 10, 2])
assert (d1, w1, b1, tot1) == (3, 234752, 394, 235146)
assert (d2, w2, b2, tot2) == (3, 420, 32, 452)

# 2. Verify Layer-1 Gradient Signal Strength across 14-Layer Stack (Plain Tanh vs Residual Skip!)
rng = np.random.default_rng(766)
L_depth = 14
W_list = [rng.normal(0, 0.7 / np.sqrt(16.0), (16, 16)) for _ in range(L_depth)]

def layer1_grad_norm(residual=False):
    x = rng.normal(0, 1.0, (8, 16))
    acts = [x]
    z_list = []
    h = x
    for W in W_list:
        z = h @ W
        z_list.append(z)
        h = (h + 0.3 * np.tanh(z)) if residual else np.tanh(z)
        acts.append(h)
    # Backprop arbitrary unit error grad from final layer -> layer 1!
    grad = np.ones_like(h)
    for l in range(L_depth - 1, -1, -1):
        dt = (1.0 - np.tanh(z_list[l]) ** 2)
        if residual:
            grad = grad + 0.3 * ((grad * dt) @ W_list[l].T)
        else:
            grad = (grad * dt) @ W_list[l].T
    return float(np.linalg.norm(grad))

g_plain = layer1_grad_norm(residual=False)
g_res   = layer1_grad_norm(residual=True)
assert g_plain < 0.05 and g_res > g_plain * 100.0

print(f"784-256-128-10: depth={d1}, params={tot1} | 10-20-10-2: params={tot2} | L14->L1 Grad Norm: Plain={g_plain:.2e} vs ResSkip={g_res:.2f} | PASS")
