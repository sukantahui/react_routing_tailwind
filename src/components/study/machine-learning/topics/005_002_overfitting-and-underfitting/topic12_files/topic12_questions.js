export const questions = [
  {
    "id": "ou-t12-q1",
    "question": "In Worked Example 1, what 4 pieces of diagnostic evidence immediately proved `Tree v1` was overfitting?",
    "shortAnswer": "1) `Train=100%` vs `Test<<Train`; 2) Giant leaf fragmentation (`tiny rows/leaf`); 3) False high Train MDI credit going to `NoisyID`; 4) `<= 0` test Permutation drop confirming `NoisyID` splits hurt unseen predictions!",
    "explanation": "Multi-signal forensics leaves zero doubt.",
    "hint": "Gap, leaf support, MDI vs Perm.",
    "level": "Basic",
    "codeExample": "# Worked Example 1: Detecting Tree Overfitting"
  },
  {
    "id": "ou-t12-q2",
    "question": "Why did checking `180 / n_leaves` immediately expose `Tree v1` (`< 5 rows/leaf`) without even glancing at `X_test`?",
    "shortAnswer": "Creating ~40–60 terminal leaves from merely 180 noisy rows mathematically requires fragmenting noisy samples into 1–4 point micro-pockets (`obvious structural overfit!`).",
    "explanation": "Structure audit catches bloat even prior to validation checks!",
    "hint": "Inspect leaf density on Train.",
    "level": "Basic",
    "codeExample": "# Worked Example 1: Detecting Tree Overfitting"
  },
  {
    "id": "ou-t12-q3",
    "question": "How did `Permutation Importance` unmask `NoisyID` cleanly despite `NoisyID` scoring large Train MDI?",
    "shortAnswer": "Permuting `NoisyID` on unseen evaluation rows caused **zero/negative** drop (`proving its 30+ continuous cuts memorized train noise exclusively!`).",
    "explanation": "Standard diagnostic pair for tree feature audits.",
    "hint": "High MDI + zero Perm = noise!",
    "level": "Basic",
    "codeExample": "# Worked Example 1: Detecting Tree Overfitting"
  },
  {
    "id": "ou-t12-q4",
    "question": "Why should `NoisyID` be removed even AFTER setting `max_depth=3, min_samples_leaf=10`?",
    "shortAnswer": "With small sample counts or lucky splits, continuous noise columns can still accidentally win shallow splits and displace weaker genuine attributes!",
    "explanation": "Strip confirmed dead columns permanently.",
    "hint": "Clean noise out before shallow fitting.",
    "level": "Basic",
    "codeExample": "# Worked Example 1: Detecting Tree Overfitting"
  },
  {
    "id": "ou-t12-q5",
    "question": "In Step 2 of `Topic 12 Lab`, why did dropping `NoisyID` AND setting `max_depth=3, min_leaf=10` lift unseen Test accuracy sharply?",
    "shortAnswer": "Eliminated noisy micro-leaves (`lifting avg leaf support cleanly above 20–30 rows`) while forcing every split onto genuine `CIBIL` & `Income` thresholds!",
    "explanation": "Dual noise removal + capacity cap.",
    "hint": "Clean features + sturdy leaves.",
    "level": "Basic",
    "codeExample": "# Worked Example 1: Detecting Tree Overfitting"
  },
  {
    "id": "ou-t12-q6",
    "question": "Wait: if you noticed `Test Accuracy` dropped slightly when adding a constraint like `max_depth=1`, what would that signify?",
    "shortAnswer": "Overshot past the sweet spot cleanly into **Underfitting (`depth=1` stump missed `CIBIL AND Income` rule)**! Step gently back to `depth=2..4` on CV.",
    "explanation": "Don't prune blindly into underfitting.",
    "hint": "Depth 1 breaks AND conditions.",
    "level": "Basic",
    "codeExample": "# Worked Example 1: Detecting Tree Overfitting"
  },
  {
    "id": "ou-t12-q7",
    "question": "Could `Tree v1` (`min_leaf=1`) still misclassify brand-new customers with `NoisyID` shuffled cleanly?",
    "shortAnswer": "Yes—in real life `NoisyID` correlates zero with creditworthiness, so every unseen row hitting a `NoisyID <= 4820` leaf flips guesses almost blindly!",
    "explanation": "Demonstrates direct real-world harm of ID overfitting.",
    "hint": "Random cuts = coin toss predictions.",
    "level": "Basic",
    "codeExample": "# Worked Example 1: Detecting Tree Overfitting"
  },
  {
    "id": "ou-t12-q8",
    "question": "What visual clutter on `plot_tree(v1)` immediately gives away overfitting in 2 seconds?",
    "shortAnswer": "A wide dense tangle of tiny bottom leaf boxes labeled `gini = 0.0, samples = 1` or `samples = 2`!",
    "explanation": "Healthy trees show crisp `samples = 18..45` boxes.",
    "hint": "`samples = 1` leaves everywhere.",
    "level": "Basic",
    "codeExample": "# Worked Example 1: Detecting Tree Overfitting"
  },
  {
    "id": "ou-t12-q9",
    "question": "How should hyperparameter selection (`depth in [2..6]`, `min_leaf in [5..20]`) run during the repair step cleanly without peeking at `X_test`?",
    "shortAnswer": "Run `GridSearchCV` using `StratifiedKFold(5)` strictly on `X_train_pool`, then evaluate `v2` strictly once on locked `X_test`!",
    "explanation": "Maintain strict outer test seal even during bug remediation.",
    "hint": "Repair via CV, verify once on Test.",
    "level": "Intermediate",
    "codeExample": "# Worked Example 1: Detecting Tree Overfitting"
  },
  {
    "id": "ou-t12-q10",
    "question": "What if even AFTER fixing `v2` cleanly (`88% Tr / 86% Te`), you notice `Test` sits strictly at ~`88%` rather than `100%`?",
    "shortAnswer": "Remember the synthetic data explicitly injected `9%` random label-flip errors (`Bayes ceiling ~91%`)—getting within ~2–3% of Bayes optimal cleanly proves near-optimal generalization!",
    "explanation": "Respect irreducible label noise.",
    "hint": "9% flips cap ceiling near 91%.",
    "level": "Intermediate",
    "codeExample": "# Worked Example 1: Detecting Tree Overfitting"
  },
  {
    "id": "ou-t12-q11",
    "question": "How does `cost_complexity_pruning_path` give another way to detect and repair `Tree v1`?",
    "shortAnswer": "Plots total impurity & leaf count vs `ccp_alpha`, immediately spotting the sharp elbow where trimming ~50 noisy bottom twigs leaves validation accuracy untouched or higher!",
    "explanation": "Principled bottom-up pruning diagnostic.",
    "hint": "Alpha elbow trims noisy twigs.",
    "level": "Intermediate",
    "codeExample": "# Worked Example 1: Detecting Tree Overfitting"
  },
  {
    "id": "ou-t12-q12",
    "question": "Why didn't replacing `criterion='gini'` with `'entropy'` fix `Tree v1` overfitting (`both hit ~100% Train / ~68% Test`)?",
    "shortAnswer": "Both Gini and Entropy drive unconstrained trees (`max_depth=None, min_leaf=1`) down to pure 1-row leaves—only complexity constraints cure depth variance!",
    "explanation": "Criterion selection rarely changes overfitting behavior.",
    "hint": "Entropy still memorizes at depth=None.",
    "level": "Intermediate",
    "codeExample": "# Worked Example 1: Detecting Tree Overfitting"
  },
  {
    "id": "ou-t12-q13",
    "question": "Suppose in production you must monitor weekly whether a newly retrained Decision Tree silently reverted to overfitting. Which 2 numbers should an automated alert track?",
    "shortAnswer": "Alert if `(Train_Acc - CV_Val_Acc) > 8%` OR `(N_train / dt.get_n_leaves()) < 8`!",
    "explanation": "Simple, rock-solid automated CI guards.",
    "hint": "Monitor gap AND leaf density.",
    "level": "Intermediate",
    "codeExample": "# Worked Example 1: Detecting Tree Overfitting"
  },
  {
    "id": "ou-t12-q14",
    "question": "Can `OneHotEncoder` without `min_frequency` replicate `NoisyID` overfitting inside categorical features?",
    "shortAnswer": "**YES!** A free-text `Remarks` or `PostalCode` column creates hundreds of `1–2` sample rare dummy flags that trees treat identically to `NoisyID`!",
    "explanation": "Group rare categories via `OneHotEncoder(min_frequency=10)`.",
    "hint": "Rare dummies mimic IDs.",
    "level": "Intermediate",
    "codeExample": "# Worked Example 1: Detecting Tree Overfitting"
  },
  {
    "id": "ou-t12-q15",
    "question": "Why check **Log-Loss (`Brier Score`)** before & after fixing `Tree v1 -> v2`?",
    "shortAnswer": "`v1`'s 100% overconfident wrong predictions inflate Log-Loss severely, whereas `v2`'s well-supported leaves drop unseen Log-Loss dramatically!",
    "explanation": "Probability calibration improves hugely after pruning.",
    "hint": "Pruning slashes Brier/Log-Loss.",
    "level": "Intermediate",
    "codeExample": "# Worked Example 1: Detecting Tree Overfitting"
  },
  {
    "id": "ou-t12-q16",
    "question": "During audit of `v1`, if `RandomID` had been missing from `X_tr` cleanly (`only CIBIL & Income`), would `max_depth=None, min_leaf=1` STILL overfit?",
    "shortAnswer": "**Yes!** Even on strictly 2 genuine numeric features (`CIBIL & Income`), `9%` noisy flips cause `min_leaf=1` to carve zig-zag pockets inside the 2D grid around flipped points!",
    "explanation": "Clean features still need structural depth/leaf regularization whenever label noise exists.",
    "hint": "Noise flips still cause overfit.",
    "level": "Intermediate",
    "codeExample": "# Worked Example 1: Detecting Tree Overfitting"
  },
  {
    "id": "ou-t12-q17",
    "question": "When repairing `v1 -> v2`, why did `N_train / n_leaves` jump nearly `10x` upward (`3.1 -> ~30`)?",
    "shortAnswer": "Trimming depth `11 -> 3` and enforcing `min_leaf=10` collapsed 50 noisy micro-twigs down into ~6 broad data-backed decision paths.",
    "explanation": "Reflects clean rule consolidation.",
    "hint": "Consolidates 58 twigs into 6 rules.",
    "level": "Intermediate",
    "codeExample": "# Worked Example 1: Detecting Tree Overfitting"
  },
  {
    "id": "ou-t12-q18",
    "question": "Could `Bagging` (`RandomForest(n_estimators=100)`) keep `NoisyID` harmless without dropping it? Should you still drop `NoisyID`?",
    "shortAnswer": "Bagging softens `NoisyID` somewhat via `max_features='sqrt'`, yet **always drop confirmed dead noise columns anyway**—faster training, higher accuracy, and cleaner feature audit!",
    "explanation": "Don't lean on bagging to sweep trash under the rug.",
    "hint": "Always prune garbage features.",
    "level": "Intermediate",
    "codeExample": "# Worked Example 1: Detecting Tree Overfitting"
  },
  {
    "id": "ou-t12-q19",
    "question": "If a single repaired `v2` rule reads `IF CIBIL > 694.5 AND Income > 41950 THEN Approve`, notice how closely it recovered ground truth cleanly?",
    "shortAnswer": "Yes! True underlying generator rule was `(CIBIL >= 695) & (Income >= 42000)`—the pruned tree discovered exact real-world business thresholds right through 9% noise and `NoisyID` clutter!",
    "explanation": "Shows power of disciplined tree regularization.",
    "hint": "Recovers true signal thresholds cleanly!",
    "level": "Advanced",
    "codeExample": "# Worked Example 1: Detecting Tree Overfitting"
  },
  {
    "id": "ou-t12-q20",
    "question": "Spot which statement is FALSE regarding `Tree v1 -> v2` repair:",
    "shortAnswer": "False claim: *'Setting `min_samples_leaf=10` raises Training Accuracy above `v1`'s 100%.'* (Constraint lowers noisy Train accuracy cleanly from `100%` -> `~89%` while **raising** Test accuracy!)",
    "explanation": "Healthy regularization sacrifices noise memorization in-sample.",
    "hint": "Train drops slightly, Test jumps!",
    "level": "Advanced",
    "codeExample": "# Worked Example 1: Detecting Tree Overfitting"
  },
  {
    "id": "ou-t12-q21",
    "question": "How many validation checks confirm zero overfit recurrence after pruning?",
    "shortAnswer": "Compare `5-Fold CV Mean ± Std` against `Train Acc` AND confirm `N_train / n_leaves >= 10` + final single `X_test` parity.",
    "explanation": "Complete verification checklist.",
    "hint": "CV + gap + leaf density + Test.",
    "level": "Advanced",
    "codeExample": "# Worked Example 1: Detecting Tree Overfitting"
  },
  {
    "id": "ou-t12-q22",
    "question": "If `X_tr` grows from `180` -> `1,800` rows later on the exact same domain, could `max_depth=4, min_leaf=20` improve slightly beyond `depth=3`?",
    "shortAnswer": "Possibly yes—to cleanly refine subtle curved sub-boundaries (`like CIBIL >= 760 override`) supported comfortably by `1,800` examples (`check CV!`)",
    "explanation": "Re-tune depth cleanly whenever sample scale changes 10x.",
    "hint": "Re-tune with larger N.",
    "level": "Advanced",
    "codeExample": "# Worked Example 1: Detecting Tree Overfitting"
  },
  {
    "id": "ou-t12-q23",
    "question": "What error triggers if you evaluate `permutation_importance` strictly on **`X_train`** instead of `X_val/X_test` during `v1` detection?",
    "shortAnswer": "On overfitted `v1`, shuffling `NoisyID` on `X_train` **breaks memorized training routes** (`falsely scoring NoisyID as huge positive importance!`!)—always run permutation on held-out `X_val`!",
    "explanation": "Critical distinction caught cleanly by our lab!",
    "hint": "Permute strictly on held-out Val!",
    "level": "Advanced",
    "codeExample": "# Worked Example 1: Detecting Tree Overfitting"
  },
  {
    "id": "ou-t12-q24",
    "question": "Why check `random_state` stability across 2–3 seeds when confirming `v2` tree stability?",
    "shortAnswer": "Well-regularized `v2` picks virtually identical top thresholds (`CIBIL ~ 695, Income ~ 42k`) across seeds, whereas overfit `v1` mutates wildly per seed!",
    "explanation": "Low structural variance across seeds proves true stability.",
    "hint": "Stable thresholds across seeds.",
    "level": "Advanced",
    "codeExample": "# Worked Example 1: Detecting Tree Overfitting"
  },
  {
    "id": "ou-t12-q25",
    "question": "Core lesson of Worked Example 1?",
    "shortAnswer": "Don't panic over `100% Train / 67% Test`—measure leaf density (`3.1 rows/leaf`), unmask distractors (`Val Permutation`), constrain `(depth, min_leaf)` via CV, and reclaim unseen Test accuracy cleanly!",
    "explanation": "Repeatable tree diagnostic mastery.",
    "hint": "Audit leaves + Perm -> Clean & Constrain.",
    "level": "Advanced",
    "codeExample": "# Worked Example 1: Detecting Tree Overfitting"
  }
];
