import numpy as np

# Topic 6 Lab: Proving Group-Overlap Split Leakage vs Honest Group-Isolated Validation!
rng = np.random.default_rng(606)
n_students = 80
visits_per = 5
student_ids = np.repeat(np.arange(n_students), visits_per)
# Each student has a hidden personal baseline ability + weak true feature x!
personal_offset = np.repeat(rng.normal(0, 2.5, n_students), visits_per)
x_feat = rng.normal(0, 1, n_students * visits_per)
# Memorizing Student ID vs true x_feat cleanly!
y_score = 0.8 * x_feat + personal_offset + rng.normal(0, 0.3, len(x_feat))

# Model memorizes average target per Student_ID when seen in train, else falls back cleanly to linear x slope!
def eval_split(group_isolated=False):
    n_tot = len(x_feat)
    if not group_isolated:
        # BROKEN Random Row Split: same students sit inside BOTH Train and Test!
        perm = rng.permutation(n_tot)
        tr_idx, te_idx = perm[:300], perm[300:]
    else:
        # HONEST Group Split: zero Student_ID overlap!
        tr_students = set(range(60))
        tr_idx = np.array([i for i in range(n_tot) if student_ids[i] in tr_students])
        te_idx = np.array([i for i in range(n_tot) if student_ids[i] not in tr_students])

    overlap = len(set(student_ids[tr_idx]) & set(student_ids[te_idx]))
    # Lookup table + slope predictor (simulates tree memorizing ID-correlated clues!)
    id_means = {sid: float(np.mean(y_score[tr_idx][student_ids[tr_idx] == sid])) for sid in set(student_ids[tr_idx])}
    preds = np.array([id_means.get(student_ids[i], 0.8 * x_feat[i]) for i in te_idx])
    rmse = float(np.sqrt(np.mean((y_score[te_idx] - preds) ** 2)))
    return overlap, rmse

ov_bad, rmse_bad = eval_split(group_isolated=False)
ov_ok, rmse_ok = eval_split(group_isolated=True)

assert ov_bad > 0 and ov_ok == 0 and rmse_bad < rmse_ok - 0.8
print(f"BROKEN Random Split: Overlapping Students={ov_bad:2d}/80 -> Fake Memorized RMSE = {rmse_bad:.2f}!")
print(f"HONEST Group Split : Overlapping Students={ov_ok:2d}/80 -> Honest Unseen RMSE   = {rmse_ok:.2f} | PASS")

