const questions = [
  {
    "id": "perc6_faq_1_z_vs_yhat",
    "question": "Distinguish raw pre-activation `z` (`decision_function`) from discrete output `ŷ` (`predict`).",
    "answer": "`z = w·x + b` is a continuous signed real number proportional to distance; `ŷ` thresholds `z >= 0` down into discrete `{0, 1}` or `{-1, +1}`.",
    "hint": "Continuous score vs binary decision."
  },
  {
    "id": "perc6_faq_2_no_predict_proba",
    "question": "Why does `sklearn.linear_model.Perceptron` NOT expose a `.predict_proba()` method?",
    "answer": "Hard step classification minimizes mistake loss (`no smooth log-likelihood probability calibration`).",
    "hint": "No calibrated probability output natively."
  },
  {
    "id": "perc6_faq_3_ovr_10_classes",
    "question": "How does **One-vs-Rest (OvR)** classify `K = 10` classes using binary Perceptrons?",
    "answer": "Trains `10` hyperplanes independently (`each class vs remaining 9`) and predicts **`argmax_k (w_k·x + b_k)`**.",
    "hint": "Highest raw logit wins."
  },
  {
    "id": "perc6_faq_4_ovr_collision_fix",
    "question": "What problem occurs if OvR picks winners from binary `{0, 1}` predictions instead of raw scores `z_k`?",
    "answer": "Both tie `[0, 1, 1, 0]` (`multiple classes fire 1`) AND all-zero gaps `[0, 0, 0, 0]` (`no class reaches 0`) fail cleanly!",
    "hint": "Continuous `argmax` avoids ties & blind zones."
  },
  {
    "id": "perc6_faq_5_all_neg_ovr_winner",
    "question": "In OvR multiclass classification, if ALL `K` decision scores are negative (`e.g. [-1.2, -0.4, -3.5]`), which class wins?",
    "answer": "**Class with least negative score (`-0.4`)**, because `argmax` still picks the closest positive side candidate cleanly!",
    "hint": "Even negative max picks winning candidate."
  },
  {
    "id": "perc6_faq_6_divide_by_norm_compare",
    "question": "Does a larger raw score `z = +20` vs `+2` ALWAYS guarantee larger Euclidean margin across DIFFERENT models?",
    "answer": "**Only after dividing by `||w||_2`** (`signed Euclidean distance = z / ||w||_2`), because unnormalized weights can inflate `z` by arbitrary scaling!",
    "hint": "Divide by `||w||` to compare fair distances."
  },
  {
    "id": "perc6_faq_7_platt_scaling_fix",
    "question": "How can you obtain true probabilities from a trained linear Perceptron if required downstream?",
    "answer": "Wrap it in **Platt Scaling (`CalibratedClassifierCV`)** fit on held-out calibration folds, or switch directly to **Logistic Regression**.",
    "hint": "Post-hoc sigmoid calibration."
  },
  {
    "id": "perc6_faq_8_boundary_tie_0",
    "question": "What value does Perceptron output when feature vector `x` lands at `z = 0.0`?",
    "answer": "Typically `+1` (closed threshold `z >= 0`), placing boundary ties consistently into the positive class.",
    "hint": "Exact boundary convention."
  },
  {
    "id": "perc6_faq_9_bin_to_bip_vec",
    "question": "Convert vector of binary predictions `[0, 1, 1, 0]` cleanly to bipolar format.",
    "answer": "`2 * y - 1 -> [-1, +1, +1, -1]`.",
    "hint": "Standard linear rescaling."
  },
  {
    "id": "perc6_faq_10_exact_distance_check",
    "question": "If `w = [3, 4], b = 0` gives `z = +10` on point `x`, how many meters/units does `x` lie from the boundary?",
    "answer": "`10 / sqrt(3^2 + 4^2) = 10 / 5 = 2.0` spatial units.",
    "hint": "`z / ||w||` calculation."
  },
  {
    "id": "perc6_faq_11_roc_auc_bug",
    "question": "Why does feeding binary `predict()` output into `roc_auc_score` severely underestimate a Perceptron's true ranking power?",
    "answer": "Binary labels collapse every positive prediction into a single sensitivity/specificity point instead of integrating across varying thresholds on `z`!",
    "hint": "Always pass `decision_function(X)`."
  },
  {
    "id": "perc6_faq_12_no_regression_perc",
    "question": "Can a Perceptron predict continuous regression quantities like house price (`$325,000`)?",
    "answer": "**No**—Perceptron outputs binary/multiclass categories via threshold gates; continuous predictions require Linear Regression / Adaline / MLP regression heads.",
    "hint": "Classification only."
  },
  {
    "id": "perc6_faq_13_ovo_vs_ovr",
    "question": "Wait: How is `One-vs-One` (`OvO`) different from `One-vs-Rest` (`OvR`) for `K` classes?",
    "answer": "`OvO` trains **`K*(K-1)/2` pairwise Perceptrons** (`every pair A vs B`) and votes; `OvR` trains strictly **`K` hyperplanes** (`fastest for linear models`).",
    "hint": "`OvR` is standard (`O(K)`)."
  },
  {
    "id": "perc6_faq_14_imbalanced_eval",
    "question": "Suppose `ŷ = 1` on `99` out of `100` imbalanced samples (`precision=1%` when positive fraud is `1%`). Is accuracy a valid diagnostic?",
    "answer": "**No!** Use **Precision, Recall, F1, or PR-AUC** (`built from thresholded decision scores`) on imbalanced classes.",
    "hint": "Imbalanced binary evaluation caution."
  },
  {
    "id": "perc6_faq_15_uncalibrated_sigmoid_perc",
    "question": "Does applying `sigmoid(w·x + b)` to an already-trained Perceptron produce calibrated probabilities cleanly?",
    "answer": "Often poorly calibrated—if Perceptron converged with huge `||w|| = 500`, `sigmoid(z)` jumps sharply near `0` and `1` (`overconfident!`).",
    "hint": "Fit temperature/bias cleanly first."
  },
  {
    "id": "perc6_faq_16_fp_error_sign",
    "question": "In binary confusion matrix terms, what mistake does predicting `ŷ = 1` when true `y = 0` represent?",
    "answer": "A **False Positive (FP)**—triggering update error `e = 0 - 1 = -1` (`pulling boundary away from x`!).",
    "hint": "False Positive shifts plane downward."
  },
  {
    "id": "perc6_faq_17_fn_error_sign",
    "question": "And what error `e = y - ŷ` corresponds to a **False Negative (FN)** (`predicted 0, true 1`)?",
    "answer": "`e = 1 - 0 = +1` (`pulling plane & weight vector toward positive sample x`!).",
    "hint": "False Negative shifts plane upward."
  },
  {
    "id": "perc6_faq_18_near_zero_ambiguity",
    "question": "Does a Perceptron output contain spatial uncertainty (`epistemic uncertainty`) near the boundary?",
    "answer": "Discrete `ŷ` carries zero uncertainty; **small `|w·x + b| / ||w||`** indirectly flags near-boundary ambiguous cases!",
    "hint": "Near-zero normalized score = ambiguous boundary sample."
  },
  {
    "id": "perc6_faq_19_hardware_relay_out",
    "question": "In hardware mark-I terms, how was binary output physically manifested?",
    "answer": "Switch relays or warning indicator bulbs clicking ON (`+1`) vs OFF (`0`).",
    "hint": "Physical threshold relay actuator."
  },
  {
    "id": "perc6_faq_20_identical_yhat_diff_z",
    "question": "Can two Perceptrons agree 100% on ALL binary outputs `ŷ` across test data while producing wildly different raw `z` values?",
    "answer": "**Yes!** Multiplying `(w, b)` by `1,000` preserves every binary `ŷ` identically while magnifying all `z` outputs `1,000x`.",
    "hint": "Scale factor leaves binary labels identical."
  },
  {
    "id": "perc6_faq_21_threshold_shift_pr",
    "question": "Wait: What happens to Precision and Recall if we override inference threshold cleanly from `z >= 0` to `z >= +1.5`?",
    "answer": "Predictions require stronger margin evidence -> **Higher Precision, Lower Recall**.",
    "hint": "Post-training threshold tuning."
  },
  {
    "id": "perc6_faq_22_lower_thresh_recall",
    "question": "Conversely, overriding threshold to `z >= -1.5` increases which metric cleanly?",
    "answer": "**Recall** (`catches borderline positives earlier at the cost of extra False Positives`).",
    "hint": "Lower cutoff increases sensitivity."
  },
  {
    "id": "perc6_faq_23_14_of_16_separable",
    "question": "In a binary truth table, how many distinct input-output mappings exist cleanly for `2` binary features (`boolean functions`)?",
    "answer": "`2^(2^2) = 2^4 = 16` boolean functions (`14` are linearly separable by 1 Perceptron; ONLY **`2` (`XOR` and `XNOR`)** fail!).",
    "hint": "14 of 16 two-bit functions succeed!"
  },
  {
    "id": "perc6_faq_24_xor_xnor_only_fail",
    "question": "Verify those `2` failing 2-input boolean gates explicitly.",
    "answer": "**`XOR`** (`[0, 1, 1, 0]`) and **`XNOR`** (`[1, 0, 0, 1]`).",
    "hint": "Strictly the two diagonal parity functions."
  },
  {
    "id": "perc6_faq_25_perc_output_summary",
    "question": "Summarize the single best takeaway about Perceptron output in production engineering.",
    "answer": "Expose `ŷ` cleanly for discrete switching, keep normalized score `z / ||w||` for confidence & ranking, and use `OvR argmax` across multiclass logits.",
    "hint": "Score + normalized margin + OvR argmax."
  }
];

export default questions;
