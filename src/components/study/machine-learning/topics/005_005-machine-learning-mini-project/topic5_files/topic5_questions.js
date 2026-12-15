/**
 * Topic 5: Feature selection
 * 25 Mini Project Viva, Defense & Interview Questions
 * Author: Sukanta Hui | Coder & AccoTax | Barrackpore
 */

export const questions = [
  {
    "id": 1,
    "question": "Why is global `SelectKBest` before Cross-Validation one of the worst ML bugs?",
    "shortAnswer": "Uses held-out validation targets to rank top columns, fabricating high fake CV scores even on pure Gaussian noise!",
    "explanation": "Uses held-out validation targets to rank top columns, fabricating high fake CV scores even on pure Gaussian noise!",
    "hint": "Always place selectors inside CV Pipeline.",
    "level": "Basic",
    "codeExample": "# Topic 5: Feature selection\n# Key Takeaway Check\nrule_check = \"Pipeline(SelectKBest, Model)\""
  },
  {
    "id": 2,
    "question": "Contrast Filter, Wrapper, and Embedded feature selection.",
    "shortAnswer": "Filter screens fast statistics (`MI/variance`); Embedded selects during fit (`Lasso L1/Trees`); Wrapper searches CV scores (`RFE/Perm`).",
    "explanation": "Filter screens fast statistics (`MI/variance`); Embedded selects during fit (`Lasso L1/Trees`); Wrapper searches CV scores (`RFE/Perm`).",
    "hint": "Combine domain -> filter -> embedded -> perm.",
    "level": "Basic",
    "codeExample": "# Topic 5: Feature selection\n# Key Takeaway Check\nrule_check = \"filter_embed_wrap\""
  },
  {
    "id": 3,
    "question": "Why standardize inputs (`Z-score`) prior to Lasso L1 selection?",
    "shortAnswer": "Without uniform variance, L1 unfairly zeroes huge-unit slope terms while keeping tiny-unit slopes arbitrarily.",
    "explanation": "Without uniform variance, L1 unfairly zeroes huge-unit slope terms while keeping tiny-unit slopes arbitrarily.",
    "hint": "StandardScaler strictly before Lasso.",
    "level": "Basic",
    "codeExample": "# Topic 5: Feature selection\n# Key Takeaway Check\nrule_check = \"Pipeline(Scale, Lasso)\""
  },
  {
    "id": 4,
    "question": "When do univariate `f_classif` / `chi2` filters drop crucial signals accidentally?",
    "shortAnswer": "Whenever strong predictors interact cleanly as pairs (`X1 * X2` XOR) or U-curves with near-zero linear slope.",
    "explanation": "Whenever strong predictors interact cleanly as pairs (`X1 * X2` XOR) or U-curves with near-zero linear slope.",
    "hint": "Check Tree / MI or domain interaction terms.",
    "level": "Basic",
    "codeExample": "# Topic 5: Feature selection\n# Key Takeaway Check\nrule_check = \"univariate_misses_xor\""
  },
  {
    "id": 5,
    "question": "Why does Pruning redundant twin features (`Annual vs Monthly Pay`) help Logistic Regression?",
    "shortAnswer": "Stabilizes coefficient signs (`reduces multicollinearity variance`) without hurting predictive AUC cleanly.",
    "explanation": "Stabilizes coefficient signs (`reduces multicollinearity variance`) without hurting predictive AUC cleanly.",
    "hint": "Drop exact/near twins (`|r| > 0.92`).",
    "level": "Basic",
    "codeExample": "# Topic 5: Feature selection\n# Key Takeaway Check\nrule_check = \"prune_collinear_twins\""
  },
  {
    "id": 6,
    "question": "How does `1-SE` Parsimony apply to shrinking feature sets?",
    "shortAnswer": "Pick the cleanest compact 8-feature pipeline whenever its CV sits within 1 SE of the messy 40-feature set.",
    "explanation": "Pick the cleanest compact 8-feature pipeline whenever its CV sits within 1 SE of the messy 40-feature set.",
    "hint": "Smaller contracts break less in prod.",
    "level": "Basic",
    "codeExample": "# Topic 5: Feature selection\n# Key Takeaway Check\nrule_check = \"cv_k >= cv_all - se\""
  },
  {
    "id": 7,
    "question": "What does Validation Permutation Drop `<= 0` indicate cleanly?",
    "shortAnswer": "Shuffling that column caused zero/positive validation improvement—proving dead weight noise ready for pruning.",
    "explanation": "Shuffling that column caused zero/positive validation improvement—proving dead weight noise ready for pruning.",
    "hint": "Prune `perm_drop <= 0` safely.",
    "level": "Basic",
    "codeExample": "# Topic 5: Feature selection\n# Key Takeaway Check\nrule_check = \"perm_drop <= 0\""
  },
  {
    "id": 8,
    "question": "Why do `Decision Trees` & `Random Forests` handle monotonic scale transforms naturally during selection?",
    "shortAnswer": "Single-axis threshold splits care strictly about ordering (`age < 30`), invariant to monotone scalings—yet Lasso still demands scaling!",
    "explanation": "Single-axis threshold splits care strictly about ordering (`age < 30`), invariant to monotone scalings—yet Lasso still demands scaling!",
    "hint": "Match scaling rule to model family.",
    "level": "Basic",
    "codeExample": "# Topic 5: Feature selection\n# Key Takeaway Check\nrule_check = \"trees_rank_invariant\""
  },
  {
    "id": 9,
    "question": "What danger hides inside `RFECV` (`Recursive Feature Elimination`) over wide small samples (`p=400, N=120`)?",
    "shortAnswer": "Greedy wrapper loops (`400 models`) still carry slight selection variance over tight N—verify finally on Sealed Holdout!",
    "explanation": "Greedy wrapper loops (`400 models`) still carry slight selection variance over tight N—verify finally on Sealed Holdout!",
    "hint": "Verify final pruned set on sealed test.",
    "level": "Intermediate",
    "codeExample": "# Topic 5: Feature selection\n# Key Takeaway Check\nrule_check = \"holdout_verify_rfecv\""
  },
  {
    "id": 10,
    "question": "How does `VarianceThreshold` work cleanly inside Pipelines?",
    "shortAnswer": "Removes zero-variance (`constant`) or 99.9%-constant columns automatically on each training fold (`avoid zero-std crashes`).",
    "explanation": "Removes zero-variance (`constant`) or 99.9%-constant columns automatically on each training fold (`avoid zero-std crashes`).",
    "hint": "Fast constant-column scrub.",
    "level": "Intermediate",
    "codeExample": "# Topic 5: Feature selection\n# Key Takeaway Check\nrule_check = \"VarianceThreshold(0.0)\""
  },
  {
    "id": 11,
    "question": "Why keep **Domain Causal/Compliance Pruning** ahead of mathematical selection?",
    "shortAnswer": "Algorithms love correlated proxy ZIP/PIN variables unless humans explicitly veto forbidden/unlawful columns first!",
    "explanation": "Algorithms love correlated proxy ZIP/PIN variables unless humans explicitly veto forbidden/unlawful columns first!",
    "hint": "Domain ethics vetoes proxies first.",
    "level": "Intermediate",
    "codeExample": "# Topic 5: Feature selection\n# Key Takeaway Check\nrule_check = \"ethical_veto_first\""
  },
  {
    "id": 12,
    "question": "When does **PCA dimensionality reduction** hurt explainability vs feature selection?",
    "shortAnswer": "PCA blends all 20 columns into linear principal mixes (`PC1, PC2`), erasing plain single-feature Reason Codes (`use Selection for explainable reports!`).",
    "explanation": "PCA blends all 20 columns into linear principal mixes (`PC1, PC2`), erasing plain single-feature Reason Codes (`use Selection for explainable reports!`).",
    "hint": "Use Selection when auditability matters.",
    "level": "Intermediate",
    "codeExample": "# Topic 5: Feature selection\n# Key Takeaway Check\nrule_check = \"selection_keeps_names\""
  },
  {
    "id": 13,
    "question": "How should high-cardinality One-Hot columns (`400 cities -> 400 OHE cols`) be filtered cleanly?",
    "shortAnswer": "Group rare `<1%` buckets first via `min_frequency` or replace with Pipeline Out-of-Fold Target Encoding before linear selection.",
    "explanation": "Group rare `<1%` buckets first via `min_frequency` or replace with Pipeline Out-of-Fold Target Encoding before linear selection.",
    "hint": "Prevent 400-column sparse blowup.",
    "level": "Intermediate",
    "codeExample": "# Topic 5: Feature selection\n# Key Takeaway Check\nrule_check = \"min_frequency_ohe\""
  },
  {
    "id": 14,
    "question": "Why test `'Zero-Feature Dummy'` alongside `'All Features'` & `'Selected k Features'`?",
    "shortAnswer": "Quantifies exact value added cleanly per complexity tier inside comparison leaderboards.",
    "explanation": "Quantifies exact value added cleanly per complexity tier inside comparison leaderboards.",
    "hint": "Three-tier complexity baseline.",
    "level": "Intermediate",
    "codeExample": "# Topic 5: Feature selection\n# Key Takeaway Check\nrule_check = \"dummy_vs_selected_vs_all\""
  },
  {
    "id": 15,
    "question": "How does Lasso behave vs Ridge cleanly when two inputs (`X1 ≈ X2`) correlate identically?",
    "shortAnswer": "Ridge shrinks both smoothly toward 50/50 weights; Lasso arbitrarily zeroes one and keeps the other (`high instability unless ElasticNet!`).",
    "explanation": "Ridge shrinks both smoothly toward 50/50 weights; Lasso arbitrarily zeroes one and keeps the other (`high instability unless ElasticNet!`).",
    "hint": "ElasticNet blends L1 sparsity + L2 grouping.",
    "level": "Intermediate",
    "codeExample": "# Topic 5: Feature selection\n# Key Takeaway Check\nrule_check = \"ElasticNet(l1+l2)\""
  },
  {
    "id": 16,
    "question": "Why check `sign consistency` of top selected features across the 5 CV folds?",
    "shortAnswer": "Features flipping positive -> negative across folds reflect noisy instability rather than durable domain drivers.",
    "explanation": "Features flipping positive -> negative across folds reflect noisy instability rather than durable domain drivers.",
    "hint": "Inspect fold weight std.",
    "level": "Intermediate",
    "codeExample": "# Topic 5: Feature selection\n# Key Takeaway Check\nrule_check = \"fold_coef_stability\""
  },
  {
    "id": 17,
    "question": "Can unsupervised feature selection (`dropping low variance / high correlation`) safely precede splitting cleanly if y isn't used?",
    "shortAnswer": "Even unsupervised statistics (`mean, std, corr`) technically touch sample distributions slightly—safest engineering wraps ALL steps inside CV Pipelines!",
    "explanation": "Even unsupervised statistics (`mean, std, corr`) technically touch sample distributions slightly—safest engineering wraps ALL steps inside CV Pipelines!",
    "hint": "Keep 100% stats inside Pipelines.",
    "level": "Intermediate",
    "codeExample": "# Topic 5: Feature selection\n# Key Takeaway Check\nrule_check = \"all_stats_in_pipe\""
  },
  {
    "id": 18,
    "question": "Why audit missing-indicator flags (`missed_lab = 1`) during Feature Selection so L1 doesn't drop sparse indicators blindly?",
    "shortAnswer": "Verify boolean flags against Mutual Info & Recall@K cleanly when tuning alpha.",
    "explanation": "Verify boolean flags against Mutual Info & Recall@K cleanly when tuning alpha.",
    "hint": "Monitor sparse flag impact.",
    "level": "Advanced",
    "codeExample": "# Topic 5: Feature selection\n# Key Takeaway Check\nrule_check = \"check_missing_flags\""
  },
  {
    "id": 19,
    "question": "How do real-time latency constraints drive Feature Selection?",
    "shortAnswer": "Eliminating expensive multi-table joins (`10 slow columns -> 4 fast local columns`) slashes API p99 milliseconds dramatically!",
    "explanation": "Eliminating expensive multi-table joins (`10 slow columns -> 4 fast local columns`) slashes API p99 milliseconds dramatically!",
    "hint": "Feature cost != just accuracy!",
    "level": "Advanced",
    "codeExample": "# Topic 5: Feature selection\n# Key Takeaway Check\nrule_check = \"latency_cost_of_features\""
  },
  {
    "id": 20,
    "question": "What breaks Feature Selection if Training columns contain Post-Cutoff Leaks?",
    "shortAnswer": "Selectors cheerfully crown the leaked column #1 and discard every legitimate early predictor (`cleaning leaks MUST happen before Selection!`).",
    "explanation": "Selectors cheerfully crown the leaked column #1 and discard every legitimate early predictor (`cleaning leaks MUST happen before Selection!`).",
    "hint": "Scrub future leaks BEFORE selection!",
    "level": "Advanced",
    "codeExample": "# Topic 5: Feature selection\n# Key Takeaway Check\nrule_check = \"drop_leaks_first\""
  },
  {
    "id": 21,
    "question": "Why inspect Mutual Information (`mutual_info_classif`) alongside Pearson `r`?",
    "shortAnswer": "Captures arbitrary non-linear & U-shaped predictive dependency cleanly inside Train filters.",
    "explanation": "Captures arbitrary non-linear & U-shaped predictive dependency cleanly inside Train filters.",
    "hint": "Univariate non-linear filter.",
    "level": "Advanced",
    "codeExample": "# Topic 5: Feature selection\n# Key Takeaway Check\nrule_check = \"mutual_info\""
  },
  {
    "id": 22,
    "question": "What happens if L1 `C` (`inverse regularization`) is set vastly too tiny (`C = 0.0001`)?",
    "shortAnswer": "Shrinks ALL weights cleanly to zero—collapsing into Underfitted Constant Majority Predictor!",
    "explanation": "Shrinks ALL weights cleanly to zero—collapsing into Underfitted Constant Majority Predictor!",
    "hint": "Tune L1 strength over Validation CV.",
    "level": "Advanced",
    "codeExample": "# Topic 5: Feature selection\n# Key Takeaway Check\nrule_check = \"tune_C_l1\""
  },
  {
    "id": 23,
    "question": "How should feature selection results be documented in your Project Report?",
    "shortAnswer": "Table comparing `'All Features (p=28)'` vs `'Selected Core (p=8)'`: Train/CV score, Std, API latency, & exact kept features.",
    "explanation": "Table comparing `'All Features (p=28)'` vs `'Selected Core (p=8)'`: Train/CV score, Std, API latency, & exact kept features.",
    "hint": "Shows principled complexity control.",
    "level": "Advanced",
    "codeExample": "# Topic 5: Feature selection\n# Key Takeaway Check\nrule_check = \"report_pruning_table\""
  },
  {
    "id": 24,
    "question": "Why keep derived ratios (`DTI = EMI / Income`) even when raw numerators & denominators exist individually?",
    "shortAnswer": "Linear models and Axis-Aligned Trees struggle expressing slanted division ratios (`a / b`) directly without explicit domain ratio engineering!",
    "explanation": "Linear models and Axis-Aligned Trees struggle expressing slanted division ratios (`a / b`) directly without explicit domain ratio engineering!",
    "hint": "Explicit domain ratios simplify splits.",
    "level": "Advanced",
    "codeExample": "# Topic 5: Feature selection\n# Key Takeaway Check\nrule_check = \"dti_ratio_feature\""
  },
  {
    "id": 25,
    "question": "Summarize Stage 6 Feature Selection cleanly:",
    "shortAnswer": "Drop Leaks & Ethics Proxies -> Wrap Filter/L1/Perm inside CV Pipelines -> Certify compact 1-SE subset.",
    "explanation": "Drop Leaks & Ethics Proxies -> Wrap Filter/L1/Perm inside CV Pipelines -> Certify compact 1-SE subset.",
    "hint": "Never select on full X before CV.",
    "level": "Advanced",
    "codeExample": "# Topic 5: Feature selection\n# Key Takeaway Check\nrule_check = \"inside_cv_1se\""
  }
];

export default questions;
