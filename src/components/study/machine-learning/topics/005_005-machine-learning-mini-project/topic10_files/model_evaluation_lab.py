import numpy as np

# Topic 10 Lab: Complete Single-Shot Evaluation Scorecard (F2, PR-AUC/AUROC, Brier, 95% CI & Slice Check)
rng = np.random.default_rng(1010)
n_test = 240
group_B = rng.binomial(1, 0.35, n_test)
y_true = np.concatenate([np.ones(48), np.zeros(192)]).astype(int)
rng.shuffle(y_true)
# Simulated calibrated probabilities matching ~20% test base rate
p_hat = np.where(y_true == 1, rng.beta(4.8, 2.0, n_test), rng.beta(1.2, 6.5, n_test))

def exact_auroc(yt, sc):
    pos, neg = sc[yt == 1], sc[yt == 0]
    wins = sum(float(np.sum(p > neg)) + 0.5 * float(np.sum(p == neg)) for p in pos)
    return wins / (len(pos) * len(neg))

def scorecard(yt, probs, tau=0.25):
    pred = (probs >= tau).astype(int)
    tp = np.sum((pred == 1) & (yt == 1)); fp = np.sum((pred == 1) & (yt == 0)); fn = np.sum((pred == 0) & (yt == 1))
    prec = tp / max(1, tp + fp); rec = tp / max(1, tp + fn)
    f2 = (5 * prec * rec) / max(1e-9, 4 * prec + rec)
    brier = float(np.mean((probs - yt) ** 2))
    auc = exact_auroc(yt, probs)
    acc = float(np.mean(pred == yt))
    ci95 = 1.96 * np.sqrt(acc * (1 - acc) / len(yt))
    return {"AUC": auc, "F2": f2, "Prec": prec, "Rec": rec, "Brier": brier, "Acc": acc, "CI95": ci95}

overall = scorecard(y_true, p_hat, tau=0.25)
rec_A = float(np.mean((p_hat[(group_B == 0) & (y_true == 1)] >= 0.25)))
rec_B = float(np.mean((p_hat[(group_B == 1) & (y_true == 1)] >= 0.25)))

assert overall["AUC"] > 0.85 and overall["Brier"] < 0.15 and abs(rec_A - rec_B) < 0.15
print(f"Sealed Test Scorecard (N={n_test}, Pos={y_true.sum()}): AUC={overall['AUC']:.3f}, F2={overall['F2']:.3f}, Brier={overall['Brier']:.4f}")
print(f"  Accuracy = {overall['Acc']:.1%} ± {overall['CI95']:.1%} (95% CI) | Slice TPR: GrpA={rec_A:.2f} vs GrpB={rec_B:.2f} | PASS")

