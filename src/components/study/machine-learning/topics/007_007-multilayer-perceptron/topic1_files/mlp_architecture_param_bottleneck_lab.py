import numpy as np

# Topic 1 Lab: Param/FLOP Budgets, 4x Transformer FFN Accounting, & Hidden Rank-2 Bottleneck Proof!
rng = np.random.default_rng(771)

def audit_mlp(widths):
    weights = sum(widths[i] * widths[i + 1] for i in range(len(widths) - 1))
    biases  = sum(widths[i + 1] for i in range(len(widths) - 1))
    return len(widths) - 1, weights, biases, weights + biases, 2 * weights

# 1. Exact Param & FLOP audits
d_m, w_m, b_m, tot_m, flops_m = audit_mlp([100, 256, 256, 10])
assert (d_m, tot_m, flops_m) == (3, 94218, 2 * 93696)
_, w_ffn, _, _, _ = audit_mlp([768, 3072, 768])
assert w_ffn == 8 * (768 ** 2) == 4718592

# 2. Prove Hidden Rank-2 Bottleneck Hurts 6-Class Separation vs Clean Funnel (both trained cleanly!)
N, D_in, K = 360, 12, 6
centers = rng.normal(0, 2.2, (K, D_in))
y_cls = np.arange(N) % K
X = centers[y_cls] + rng.normal(0, 0.45, (N, D_in))
Y_oh = np.eye(K)[y_cls]

def softmax(Z):
    Zs = Z - np.max(Z, axis=1, keepdims=True)
    ex = np.exp(Zs)
    return ex / np.sum(ex, axis=1, keepdims=True)

def train_3layer(mid_width):
    r = np.random.default_rng(42)
    W1 = r.normal(0, np.sqrt(2/D_in), (D_in, 24)); b1 = np.zeros(24)
    W2 = r.normal(0, np.sqrt(2/24), (24, mid_width)); b2 = np.zeros(mid_width)
    W3 = r.normal(0, np.sqrt(1/mid_width), (mid_width, K)); b3 = np.zeros(K)
    for _ in range(500):
        Z1 = X @ W1 + b1; A1 = np.maximum(0, Z1)
        Z2 = A1 @ W2 + b2; A2 = np.maximum(0, Z2)
        P  = softmax(A2 @ W3 + b3)
        dZ3 = (P - Y_oh) / N
        dW3 = A2.T @ dZ3; db3 = dZ3.sum(0)
        dZ2 = (dZ3 @ W3.T) * (Z2 > 0)
        dW2 = A1.T @ dZ2; db2 = dZ2.sum(0)
        dZ1 = (dZ2 @ W2.T) * (Z1 > 0)
        dW1 = X.T @ dZ1; db1 = dZ1.sum(0)
        W3 -= 0.4 * dW3; b3 -= 0.4 * db3
        W2 -= 0.4 * dW2; b2 -= 0.4 * db2
        W1 -= 0.4 * dW1; b1 -= 0.4 * db1
    A2f = np.maximum(0, np.maximum(0, X @ W1 + b1) @ W2 + b2)
    return float(np.mean(np.argmax(A2f @ W3 + b3, axis=1) == y_cls))

acc_choke  = train_3layer(2)   # Rank-2 Choke Point!
acc_funnel = train_3layer(16)  # Clean Pyramid Funnel!
assert acc_funnel >= 0.98 and acc_choke < acc_funnel - 0.10

print(f"[100,256,256,10] Params={tot_m} | 768-FFN Weights={w_ffn} | 6-Class Acc: Mid=2 Choke ({acc_choke*100:.1f}%) vs Clean Funnel=16 ({acc_funnel*100:.1f}%) | PASS")
