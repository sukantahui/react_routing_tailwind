import numpy as np

# Topic 4 Lab: 5-Layer Deep MLP Race (Sigmoid Stall vs ReLU >96%) + Smooth 2nd Derivative Check!
rng = np.random.default_rng(774)
N = 280
ang = rng.uniform(0, 2*np.pi, N)
r0 = rng.uniform(0.0, 0.52, N // 2)
r1 = rng.uniform(0.96, 1.45, N // 2)
X = np.vstack([
    np.column_stack([r0 * np.cos(ang[:N//2]), r0 * np.sin(ang[:N//2])]),
    np.column_stack([r1 * np.cos(ang[N//2:]), r1 * np.sin(ang[N//2:])])
])
y = np.hstack([np.zeros(N // 2), np.ones(N // 2)])

sig = lambda z: 1.0 / (1.0 + np.exp(-np.clip(z, -30, 30)))

def run_5layer_mlp(hidden_act="relu", steps=600, lr=0.15):
    r = np.random.default_rng(77)
    widths = [2, 24, 24, 24, 24, 1]
    W, b = [], []
    for i in range(len(widths) - 1):
        scale = np.sqrt(2.0 / widths[i]) if (hidden_act == "relu" and i < 4) else np.sqrt(1.0 / widths[i])
        W.append(r.normal(0, scale, (widths[i], widths[i + 1])))
        b.append(np.zeros(widths[i + 1]))

    layer1_grad_initial = None
    for step in range(steps):
        A_list, Z_list = [X], []
        for i in range(4):
            Z = A_list[-1] @ W[i] + b[i]
            Z_list.append(Z)
            A = np.maximum(0.0, Z) if hidden_act == "relu" else sig(Z)
            A_list.append(A)
        P = sig((A_list[-1] @ W[4] + b[4]).ravel())

        dZ = (P - y)[:, None] / N
        dW4 = A_list[-1].T @ dZ; db4 = dZ.sum(0)
        dA = dZ @ W[4].T
        dW_all, db_all = [dW4], [db4]
        for i in range(3, -1, -1):
            if hidden_act == "relu":
                dZ = dA * (Z_list[i] > 0)
            else:
                A_cur = A_list[i + 1]
                dZ = dA * (A_cur * (1.0 - A_cur))
            dW_i = A_list[i].T @ dZ
            db_i = dZ.sum(0)
            dW_all.append(dW_i); db_all.append(db_i)
            dA = dZ @ W[i].T

        dW_all.reverse(); db_all.reverse()
        if step == 0:
            layer1_grad_initial = float(np.linalg.norm(dW_all[0]))
        for i in range(5):
            W[i] -= lr * dW_all[i]
            b[i] -= lr * db_all[i]

    A = X
    for i in range(4):
        Z = A @ W[i] + b[i]
        A = np.maximum(0.0, Z) if hidden_act == "relu" else sig(Z)
    preds = (sig((A @ W[4] + b[4]).ravel()) >= 0.5)
    return float(np.mean(preds == y)), layer1_grad_initial

acc_sig,  g1_sig  = run_5layer_mlp("sigmoid")
acc_relu, g1_relu = run_5layer_mlp("relu")
assert acc_relu >= 0.95 and acc_sig < 0.70
assert g1_relu > g1_sig * 10.0

# 2. Second-Derivative PINN Check at z=0.8: ReLU'' == 0 vs Tanh'' != 0 & SiLU'' != 0!
eps = 1e-4
d2 = lambda fn, z: (fn(z + eps) - 2.0 * fn(z) + fn(z - eps)) / (eps ** 2)
assert abs(d2(lambda z: max(0.0, z), 0.8)) < 1e-10
assert abs(d2(np.tanh, 0.8)) > 0.25 and abs(d2(lambda z: z * sig(z), 0.8)) > 0.10

print(f"5-Layer Rings Acc: Sigmoid={acc_sig*100:.1f}% (g1={g1_sig:.1e}) vs ReLU={acc_relu*100:.1f}% (g1={g1_relu:.3f}) | Tanh''!=0 PASS")
