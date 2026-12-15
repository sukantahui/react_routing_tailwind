import numpy as np

# Topic 1 Lab: Quantitative Dataset Selection Audit — Effective Minority Power & Fold SE
rng = np.random.default_rng(1)

def check_dataset_power(name, n_total, n_pos, k_folds=5):
    pos_per_fold = n_pos / k_folds
    # Binomial SE approximation on Minority Recall across one validation fold
    approx_se = np.sqrt(0.75 * 0.25 / max(1.0, pos_per_fold))
    verdict = "STRONG POWER" if pos_per_fold >= 25 else "HIGH NOISE RISK (Too Few Positives!)"
    print(f"{name:28s}: N={n_total:5d}, Pos={n_pos:3d} ({n_pos/n_total:5.1%}) | Pos/Fold={pos_per_fold:5.1f} -> Approx Fold SE=±{approx_se:.1%} | {verdict}")
    return pos_per_fold, approx_se

pf_alpha, se_alpha = check_dataset_power("Alpha (50k rows, 15 pos)", 50000, 15)
pf_beta, se_beta = check_dataset_power("Beta  (4k rows, 420 pos)", 4000, 420)

assert se_alpha > 0.20 and se_beta < 0.06
print("Rule confirmed: Effective minority sample count governs CV statistical precision! PASS")

