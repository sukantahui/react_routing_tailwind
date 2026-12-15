/**
 * Topic 11: Result interpretation
 * 25 Mini Project Viva, Defense & Interview Questions
 * Author: Sukanta Hui | Coder & AccoTax | Barrackpore
 */

export const questions = [
  {
    "id": 1,
    "question": "Why is Held-Out Validation Permutation superior to Random Forest `feature_importances_` (`Gini MDI`)?",
    "shortAnswer": "Gini MDI reflects training purity splits favoring high-cardinality noisy IDs, whereas Permutation checks true held-out validation loss.",
    "explanation": "Gini MDI reflects training purity splits favoring high-cardinality noisy IDs, whereas Permutation checks true held-out validation loss.",
    "hint": "Always verify importance out-of-fold.",
    "level": "Basic",
    "codeExample": "# Topic 11: Result interpretation\n# Key Takeaway Check\nrule_check = \"val_perm_importance\""
  },
  {
    "id": 2,
    "question": "How should correlated twin variables (`Monthly & Annual Pay`) be handled in Permutation checks?",
    "shortAnswer": "Permute correlated group pairs together (`Group Permutation`) so neither twin hides the other's signal.",
    "explanation": "Permute correlated group pairs together (`Group Permutation`) so neither twin hides the other's signal.",
    "hint": "Cluster collinear groups before shuffling.",
    "level": "Basic",
    "codeExample": "# Topic 11: Result interpretation\n# Key Takeaway Check\nrule_check = \"group_perm_importance\""
  },
  {
    "id": 3,
    "question": "What separates Local Explanation from Global Explanation?",
    "shortAnswer": "Global summarizes overall dataset reliance (`Permutation`), whereas Local decomposes why Customer #42 received prediction `0.78` (`SHAP / w*z`).",
    "explanation": "Global summarizes overall dataset reliance (`Permutation`), whereas Local decomposes why Customer #42 received prediction `0.78` (`SHAP / w*z`).",
    "hint": "Use both cleanly in reports.",
    "level": "Basic",
    "codeExample": "# Topic 11: Result interpretation\n# Key Takeaway Check\nrule_check = \"global_vs_local\""
  },
  {
    "id": 4,
    "question": "Why is `'SHAP weight +1.2 -> Tell customers to change feature X'` often dangerously wrong?",
    "shortAnswer": "Observational weights capture correlational symptoms (`e.g. emergency visits correlate with severity`), never guaranteed causal action effects!",
    "explanation": "Observational weights capture correlational symptoms (`e.g. emergency visits correlate with severity`), never guaranteed causal action effects!",
    "hint": "Verify causal direction experimentally.",
    "level": "Basic",
    "codeExample": "# Topic 11: Result interpretation\n# Key Takeaway Check\nrule_check = \"corr_is_not_cause\""
  },
  {
    "id": 5,
    "question": "What does Error Taxonomy contribute beyond scalar F1/MAE metrics?",
    "shortAnswer": "Categorizing Top-20 worst errors reveals concrete missing data sources, unit typos, & edge pockets fueling real v2 jumps.",
    "explanation": "Categorizing Top-20 worst errors reveals concrete missing data sources, unit typos, & edge pockets fueling real v2 jumps.",
    "hint": "Inspect actual worst rows directly.",
    "level": "Basic",
    "codeExample": "# Topic 11: Result interpretation\n# Key Takeaway Check\nrule_check = \"error_taxonomy\""
  },
  {
    "id": 6,
    "question": "How do ICE curves expose hidden subgroup patterns invisible inside PDP averages?",
    "shortAnswer": "Plots individual response trajectories (`showing opposite positive vs negative trends canceling cleanly to a flat average line`).",
    "explanation": "Plots individual response trajectories (`showing opposite positive vs negative trends canceling cleanly to a flat average line`).",
    "hint": "Always overlay ICE samples on PDP.",
    "level": "Basic",
    "codeExample": "# Topic 11: Result interpretation\n# Key Takeaway Check\nrule_check = \"ice_vs_pdp\""
  },
  {
    "id": 7,
    "question": "Why verify Sign Polarity of coefficients cleanly (`w_dti > 0`, `w_attendance < 0`) during interpretation?",
    "shortAnswer": "Reversed domain signs warn instantaneously of silent collinear flips or target/treatment leakage.",
    "explanation": "Reversed domain signs warn instantaneously of silent collinear flips or target/treatment leakage.",
    "hint": "Sanity audit learned directions.",
    "level": "Basic",
    "codeExample": "# Topic 11: Result interpretation\n# Key Takeaway Check\nrule_check = \"domain_sign_sanity\""
  },
  {
    "id": 8,
    "question": "When does `'Native Glass-Box'` beat post-hoc LIME/KernelSHAP approximations?",
    "shortAnswer": "Whenever regularized Logistic/Ridge/Depth-3 Trees tie ensembles inside `1 SE`—exact math weights show zero explanation fidelity error!",
    "explanation": "Whenever regularized Logistic/Ridge/Depth-3 Trees tie ensembles inside `1 SE`—exact math weights show zero explanation fidelity error!",
    "hint": "Choose transparent native math when tied.",
    "level": "Basic",
    "codeExample": "# Topic 11: Result interpretation\n# Key Takeaway Check\nrule_check = \"glassbox_fidelity\""
  },
  {
    "id": 9,
    "question": "What makes Actionable Recourse practically useful vs empty math counterfactuals?",
    "shortAnswer": "Constrains suggestions solely to mutable levers (`Reduce card balance`, NEVER `'Be born 8 years earlier'`).",
    "explanation": "Constrains suggestions solely to mutable levers (`Reduce card balance`, NEVER `'Be born 8 years earlier'`).",
    "hint": "Constrain mutable columns cleanly.",
    "level": "Intermediate",
    "codeExample": "# Topic 11: Result interpretation\n# Key Takeaway Check\nrule_check = \"mutable_recourse\""
  },
  {
    "id": 10,
    "question": "How do Residual vs Fitted scatterplots diagnose missing non-linearity or skew?",
    "shortAnswer": "Curved U-bends expose missing quadratic/tree terms; trumpet-shaped spread warrants `log1p(y)` transforms.",
    "explanation": "Curved U-bends expose missing quadratic/tree terms; trumpet-shaped spread warrants `log1p(y)` transforms.",
    "hint": "Inspect residuals visually.",
    "level": "Intermediate",
    "codeExample": "# Topic 11: Result interpretation\n# Key Takeaway Check\nrule_check = \"residual_vs_fitted\""
  },
  {
    "id": 11,
    "question": "What checks validate a post-hoc surrogate explainer (`e.g. fitting a shallow tree to explain GBDT`)?",
    "shortAnswer": "Report **Surrogate Fidelity `R²`** (`if < 0.85`, don't claim simplified tree mirrors the ensemble faithfully!).",
    "explanation": "Report **Surrogate Fidelity `R²`** (`if < 0.85`, don't claim simplified tree mirrors the ensemble faithfully!).",
    "hint": "Always state surrogate R² fidelity.",
    "level": "Intermediate",
    "codeExample": "# Topic 11: Result interpretation\n# Key Takeaway Check\nrule_check = \"surrogate_r2\""
  },
  {
    "id": 12,
    "question": "Why inspect BOTH **False Positives** and **False Negatives** separately in error interpretation?",
    "shortAnswer": "FPs often highlight borderline noisy overlap (`tune cutoff/step-up`), while FNs expose blind spots missing entire sub-triggers!",
    "explanation": "FPs often highlight borderline noisy overlap (`tune cutoff/step-up`), while FNs expose blind spots missing entire sub-triggers!",
    "hint": "Dissect FPs vs FNs individually.",
    "level": "Intermediate",
    "codeExample": "# Topic 11: Result interpretation\n# Key Takeaway Check\nrule_check = \"fp_vs_fn_audit\""
  },
  {
    "id": 13,
    "question": "How does `Waterfall / Force Chart` communicate local SHAP cleanly?",
    "shortAnswer": "Starts from base population average, stepping green/red driver bars sequentially straight to final prediction.",
    "explanation": "Starts from base population average, stepping green/red driver bars sequentially straight to final prediction.",
    "hint": "Intuitive per-case visual breakdown.",
    "level": "Intermediate",
    "codeExample": "# Topic 11: Result interpretation\n# Key Takeaway Check\nrule_check = \"shap_waterfall\""
  },
  {
    "id": 14,
    "question": "What warning signals `'Spurious Shortcut Learning'` during interpretation?",
    "shortAnswer": "Top features prove to be timestamp formatting artifacts, hospital IDs, or pixel watermarks unrelated to core task meaning.",
    "explanation": "Top features prove to be timestamp formatting artifacts, hospital IDs, or pixel watermarks unrelated to core task meaning.",
    "hint": "Scrub metadata leaks immediately.",
    "level": "Intermediate",
    "codeExample": "# Topic 11: Result interpretation\n# Key Takeaway Check\nrule_check = \"shortcut_audit\""
  },
  {
    "id": 15,
    "question": "Why standardize features BEFORE comparing linear coefficient magnitudes `|w_j|`?",
    "shortAnswer": "Raw units (`Rupees vs Binary Flags`) shrink large-unit weights 10,000x artificially (`compare |w_j * std_j|`!).",
    "explanation": "Raw units (`Rupees vs Binary Flags`) shrink large-unit weights 10,000x artificially (`compare |w_j * std_j|`!).",
    "hint": "Compare standardized effect sizes.",
    "level": "Intermediate",
    "codeExample": "# Topic 11: Result interpretation\n# Key Takeaway Check\nrule_check = \"std_coefs\""
  },
  {
    "id": 16,
    "question": "How can **ALE (`Accumulated Local Effects`)** fix PDP distortion on tightly correlated columns?",
    "shortAnswer": "Integrates small conditional differences over realistic neighboring points instead of creating fake combinations (`Area=200sqft, Rooms=8`).",
    "explanation": "Integrates small conditional differences over realistic neighboring points instead of creating fake combinations (`Area=200sqft, Rooms=8`).",
    "hint": "Use ALE for correlated inputs.",
    "level": "Intermediate",
    "codeExample": "# Topic 11: Result interpretation\n# Key Takeaway Check\nrule_check = \"ale_plot\""
  },
  {
    "id": 17,
    "question": "What happens when a single anomalous category (`'Unverified Special Tier'`) drives huge weights?",
    "shortAnswer": "Inspect sample count `n` behind that tier (`likely small-sample variance spike needing smoothing / min_frequency!`).",
    "explanation": "Inspect sample count `n` behind that tier (`likely small-sample variance spike needing smoothing / min_frequency!`).",
    "hint": "Check frequency alongside magnitude.",
    "level": "Intermediate",
    "codeExample": "# Topic 11: Result interpretation\n# Key Takeaway Check\nrule_check = \"check_rare_cat_n\""
  },
  {
    "id": 18,
    "question": "Why inspect Top-10 High-Confidence WRONG predictions (`P = 0.96 yet True = 0`) specifically?",
    "shortAnswer": "Confident misses expose corrupted ground-truth labels (`human mis-clicks`) or extreme out-of-distribution edge payloads cleanly!",
    "explanation": "Confident misses expose corrupted ground-truth labels (`human mis-clicks`) or extreme out-of-distribution edge payloads cleanly!",
    "hint": "High-confidence miss check.",
    "level": "Advanced",
    "codeExample": "# Topic 11: Result interpretation\n# Key Takeaway Check\nrule_check = \"top_loss_audit\""
  },
  {
    "id": 19,
    "question": "How does **Subgroup Calibration Interpretation** complement Subgroup AUC?",
    "shortAnswer": "Shows whether minority cohorts suffer systemic probability offset (`10% under-scored everywhere`) fixable via calibration.",
    "explanation": "Shows whether minority cohorts suffer systemic probability offset (`10% under-scored everywhere`) fixable via calibration.",
    "hint": "Plot per-slice reliability.",
    "level": "Advanced",
    "codeExample": "# Topic 11: Result interpretation\n# Key Takeaway Check\nrule_check = \"subgroup_calibration\""
  },
  {
    "id": 20,
    "question": "Why share Error Taxonomy insights directly with upstream Data Engineering & Product teams?",
    "shortAnswer": "Fixes upstream missing field bugs, broken form validations, and UX pain points directly at source (`bigger impact than model tweaks!`).",
    "explanation": "Fixes upstream missing field bugs, broken form validations, and UX pain points directly at source (`bigger impact than model tweaks!`).",
    "hint": "Partner upstream cleanly.",
    "level": "Advanced",
    "codeExample": "# Topic 11: Result interpretation\n# Key Takeaway Check\nrule_check = \"fix_upstream_source\""
  },
  {
    "id": 21,
    "question": "Can unsupervised cluster interpretation use **Boxplots / Radar Medians in Raw Units**?",
    "shortAnswer": "Yes—raw days/rupees distributions across clusters immediately validate clear separation visually.",
    "explanation": "Yes—raw days/rupees distributions across clusters immediately validate clear separation visually.",
    "hint": "Compare raw feature spreads across clusters.",
    "level": "Advanced",
    "codeExample": "# Topic 11: Result interpretation\n# Key Takeaway Check\nrule_check = \"cluster_raw_boxplots\""
  },
  {
    "id": 22,
    "question": "Why log shifting **Top-5 Feature Importances over Time** in production?",
    "shortAnswer": "Abrupt drop in top driver's permutation contribution alerts silently broken upstream ETL pipes cleanly.",
    "explanation": "Abrupt drop in top driver's permutation contribution alerts silently broken upstream ETL pipes cleanly.",
    "hint": "Track live driver stability.",
    "level": "Advanced",
    "codeExample": "# Topic 11: Result interpretation\n# Key Takeaway Check\nrule_check = \"importance_drift\""
  },
  {
    "id": 23,
    "question": "How should uncertain borderline cases (`P ≈ tau*`) be framed verbally to decision makers?",
    "shortAnswer": "Explicitly highlight conflicting positive/negative pulls (`e.g. Strong Income -0.9 vs High Debt +1.0 -> Low Confidence Margin -> Human Review`).",
    "explanation": "Explicitly highlight conflicting positive/negative pulls (`e.g. Strong Income -0.9 vs High Debt +1.0 -> Low Confidence Margin -> Human Review`).",
    "hint": "Embrace balanced ambiguity.",
    "level": "Advanced",
    "codeExample": "# Topic 11: Result interpretation\n# Key Takeaway Check\nrule_check = \"conflicting_drivers\""
  },
  {
    "id": 24,
    "question": "What single rule governs honest Result Interpretation in viva?",
    "shortAnswer": "Separate clearly: **What model relies on** (`fact`), **Why it helps/fails** (`taxonomy`), vs **What requires controlled testing** (`causality`).",
    "explanation": "Separate clearly: **What model relies on** (`fact`), **Why it helps/fails** (`taxonomy`), vs **What requires controlled testing** (`causality`).",
    "hint": "Precise scientific claims.",
    "level": "Advanced",
    "codeExample": "# Topic 11: Result interpretation\n# Key Takeaway Check\nrule_check = \"claims_precision\""
  },
  {
    "id": 25,
    "question": "Summarize Stage 12 Result Interpretation cleanly:",
    "shortAnswer": "Val Permutation (grouped) -> Exact Local Drivers -> Correlational Caution -> Top-20 Qualitative Error Taxonomy.",
    "explanation": "Val Permutation (grouped) -> Exact Local Drivers -> Correlational Caution -> Top-20 Qualitative Error Taxonomy.",
    "hint": "Understand before trusting.",
    "level": "Advanced",
    "codeExample": "# Topic 11: Result interpretation\n# Key Takeaway Check\nrule_check = \"perm_local_taxonomy\""
  }
];

export default questions;
