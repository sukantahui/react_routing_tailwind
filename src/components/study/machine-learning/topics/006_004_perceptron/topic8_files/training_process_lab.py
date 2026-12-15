import numpy as np

# Topic 8 Lab: Online Shuffled Training Loop + Novikoff Bound Verification + Pocket on Noisy Overlap!
rng = np.random.default_rng(808)

# 1. Separable Dataset (Novikoff bound check in homogeneous coords X_aug = [x1, x2, 1])
C0 = rng.normal([-2.0, -2.0], 0.45, (30, 2))
C1 = rng.normal([+2.0, +2.0], 0.45, (30, 2))
X_sep = np.vstack([C0, C1])
y_sep = np.array([0]*30 + [1]*30)

def train_perceptron(X_in, y_in, eta=0.1, max_epochs=200, shuffle=True, seed=1):
    r_gen = np.random.default_rng(seed)
    w = np.zeros(X_in.shape[1]); b = 0.0
    best_w, best_b, best_err = w.copy(), b, len(X_in) + 1
    history = []
    total_updates = 0
    for _ in range(max_epochs):
        idx = r_gen.permutation(len(X_in)) if shuffle else np.arange(len(X_in))
        errs = 0
        for i in idx:
            pr = 1 if (np.dot(w, X_in[i]) + b) >= 0.0 else 0
            e = y_in[i] - pr
            if e != 0:
                w += eta * e * X_in[i]; b += eta * e
                errs += 1; total_updates += 1
        eval_preds = ((X_in @ w + b) >= 0.0).astype(int)
        end_err = int(np.sum(eval_preds != y_in))
        if end_err < best_err:
            best_w, best_b, best_err = w.copy(), b, end_err
        history.append(errs)
        if errs == 0:
            break
    return history, total_updates, best_w, best_b, best_err

hist_sep, ups_sep, w_s, b_s, err_s = train_perceptron(X_sep, y_sep, shuffle=True)
assert hist_sep[-1] == 0 and err_s == 0

# Compute empirical Novikoff bound on converged unit normal (in augmented [x, 1] space!)
X_aug = np.column_stack([X_sep, np.ones(len(X_sep))])
w_aug = np.append(w_s, b_s); w_unit = w_aug / np.linalg.norm(w_aug)
y_bip = np.where(y_sep == 1, 1.0, -1.0)
gamma = float(np.min(y_bip * (X_aug @ w_unit)))
R = float(np.max(np.linalg.norm(X_aug, axis=1)))
novikoff_cap = (R / gamma) ** 2
assert ups_sep <= novikoff_cap

# 2. Overlapping Noisy Dataset: Epoch mistakes oscillate -> Pocket keeps clean best error!
X_ov = np.vstack([rng.normal([-0.7, -0.7], 0.9, (30, 2)), rng.normal([0.7, 0.7], 0.9, (30, 2))])
hist_ov, _, _, _, best_err_ov = train_perceptron(X_ov, y_sep, max_epochs=60, shuffle=True)
assert hist_ov[-1] > 0 and best_err_ov < 20

print(f"Separable Run -> Converged in {len(hist_sep)} epochs ({ups_sep} updates <= Novikoff cap {novikoff_cap:.1f})! Errors/epoch = {hist_sep}")
print(f"Overlapping Run -> Epoch 60 errors stayed >0 ({hist_ov[-1]}), Pocket best mistakes = {best_err_ov}/{len(X_ov)} | PASS")
