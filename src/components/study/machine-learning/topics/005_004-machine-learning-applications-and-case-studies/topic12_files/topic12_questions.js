/**
 * Topic 12: Interpreting model results
 * 25 Domain Viva, Exam & Interview Questions
 * Author: Sukanta Hui | Coder & AccoTax | Barrackpore
 */

export const questions = [
  {
    "id": 1,
    "question": "Why does Validation Permutation Importance beat Training Gini MDI?",
    "shortAnswer": "Train MDI favors noisy high-cardinality splits memorizing training samples; Validation Permutation proves real predictive drop!",
    "explanation": "Train MDI favors noisy high-cardinality splits memorizing training samples; Validation Permutation proves real predictive drop!",
    "hint": "Always evaluate on held-out folds.",
    "level": "Basic",
    "codeExample": "# Topic 12: Interpreting model results\n# Key Takeaway Check\nrule_check = \"val_perm_drop\""
  },
  {
    "id": 2,
    "question": "What does Local Feature Attribution (`SHAP / Linear w*z`) show?",
    "shortAnswer": "Additive contribution pushing a specific row's score above or below the dataset average baseline.",
    "explanation": "Additive contribution pushing a specific row's score above or below the dataset average baseline.",
    "hint": "Explains individual user decisions.",
    "level": "Basic",
    "codeExample": "# Topic 12: Interpreting model results\n# Key Takeaway Check\nrule_check = \"base + sum(phi_j)\""
  },
  {
    "id": 3,
    "question": "Why isn't high SHAP weight proof of real-world Causality?",
    "shortAnswer": "Observational proxies correlate passively (`e.g. sunscreen sales correlate with heatwaves without causing temperature`).",
    "explanation": "Observational proxies correlate passively (`e.g. sunscreen sales correlate with heatwaves without causing temperature`).",
    "hint": "Validate interventions experimentally.",
    "level": "Basic",
    "codeExample": "# Topic 12: Interpreting model results\n# Key Takeaway Check\nrule_check = \"corr != cause\""
  },
  {
    "id": 4,
    "question": "How do correlated twin features (`Monthly_Pay` & `Annual_Pay`) confuse Permutation Importance?",
    "shortAnswer": "Shuffling only one allows the other twin to supply redundant signal cleanly, halving both drops!",
    "explanation": "Shuffling only one allows the other twin to supply redundant signal cleanly, halving both drops!",
    "hint": "Group collinear pairs or drop duplicates.",
    "level": "Basic",
    "codeExample": "# Topic 12: Interpreting model results\n# Key Takeaway Check\nrule_check = \"drop_redundant_twins\""
  },
  {
    "id": 5,
    "question": "What do ICE (`Individual Conditional Expectation`) curves catch that PDP hides?",
    "shortAnswer": "Opposite subgroup behaviors (`+gain on Desktop, -drop on Mobile`) that cancel cleanly to a flat global average!",
    "explanation": "Opposite subgroup behaviors (`+gain on Desktop, -drop on Mobile`) that cancel cleanly to a flat global average!",
    "hint": "Plot ICE lines over PDP.",
    "level": "Basic",
    "codeExample": "# Topic 12: Interpreting model results\n# Key Takeaway Check\nrule_check = \"ice_heterogeneity\""
  },
  {
    "id": 6,
    "question": "Why inspect the Top-20 worst OOF validation errors?",
    "shortAnswer": "Reveals unit typos, label flips, truncated nulls, or hidden anomalies invisible in aggregate RMSE!",
    "explanation": "Reveals unit typos, label flips, truncated nulls, or hidden anomalies invisible in aggregate RMSE!",
    "hint": "Fastest debugging ROI.",
    "level": "Basic",
    "codeExample": "# Topic 12: Interpreting model results\n# Key Takeaway Check\nrule_check = \"sort_abs_oof_errors\""
  },
  {
    "id": 7,
    "question": "What is Partial Dependence Plot (`PDP`) extrapolation hazard?",
    "shortAnswer": "Correlated inputs (`e.g. Age=5, Income=₹1Cr`) evaluate synthetic impossible combinations unless using ALE plots.",
    "explanation": "Correlated inputs (`e.g. Age=5, Income=₹1Cr`) evaluate synthetic impossible combinations unless using ALE plots.",
    "hint": "Check feature correlations.",
    "level": "Basic",
    "codeExample": "# Topic 12: Interpreting model results\n# Key Takeaway Check\nrule_check = \"ale_or_ice\""
  },
  {
    "id": 8,
    "question": "What makes Glass-Box models (`Logistic / GAM / Shallow Tree`) uniquely trustworthy?",
    "shortAnswer": "Exact internal mathematical equation matches displayed explanation with 100% fidelity (`zero surrogate gap`).",
    "explanation": "Exact internal mathematical equation matches displayed explanation with 100% fidelity (`zero surrogate gap`).",
    "hint": "Use whenever within 1-SE CV.",
    "level": "Basic",
    "codeExample": "# Topic 12: Interpreting model results\n# Key Takeaway Check\nrule_check = \"exact_glassbox\""
  },
  {
    "id": 9,
    "question": "How do Calibration (`Reliability`) Diagrams interpret probabilistic outputs?",
    "shortAnswer": "Compare predicted probability bins (`0.2, 0.4, 0.6`) against empirical positive rates.",
    "explanation": "Compare predicted probability bins (`0.2, 0.4, 0.6`) against empirical positive rates.",
    "hint": "Uncovers systematic over/under-confidence.",
    "level": "Intermediate",
    "codeExample": "# Topic 12: Interpreting model results\n# Key Takeaway Check\nrule_check = \"calibration_curve\""
  },
  {
    "id": 10,
    "question": "Why audit Subgroup Slice Metrics (`age, region, tier`) even if global AUC = 0.90?",
    "shortAnswer": "90% global AUC across balanced urban users can hide 52% random guessing on thin rural groups!",
    "explanation": "90% global AUC across balanced urban users can hide 52% random guessing on thin rural groups!",
    "hint": "Monitor minority cohort accuracy.",
    "level": "Intermediate",
    "codeExample": "# Topic 12: Interpreting model results\n# Key Takeaway Check\nrule_check = \"slice_eval\""
  },
  {
    "id": 11,
    "question": "Why shouldn't unscaled linear coefficients `w_j` be compared directly as `'importance'`?",
    "shortAnswer": "`w_income` (`per INR`) sits orders of magnitude tiny vs `w_rooms` (`per unit`) unless X was standardized!",
    "explanation": "`w_income` (`per INR`) sits orders of magnitude tiny vs `w_rooms` (`per unit`) unless X was standardized!",
    "hint": "Multiply `|w_j * std_j|` or standardize first.",
    "level": "Intermediate",
    "codeExample": "# Topic 12: Interpreting model results\n# Key Takeaway Check\nrule_check = \"std_beta = w * std\""
  },
  {
    "id": 12,
    "question": "What is LIME vs KernelSHAP intuition?",
    "shortAnswer": "LIME fits a small weighted local linear model near x_i; SHAP computes principled coalition game-theoretic averages (`consistent additivity`).",
    "explanation": "LIME fits a small weighted local linear model near x_i; SHAP computes principled coalition game-theoretic averages (`consistent additivity`).",
    "hint": "SHAP guarantees additive efficiency.",
    "level": "Intermediate",
    "codeExample": "# Topic 12: Interpreting model results\n# Key Takeaway Check\nrule_check = \"phi_additivity\""
  },
  {
    "id": 13,
    "question": "Why inspect Signs of learned weights before deploying?",
    "shortAnswer": "Flipped paradoxical signs (`negative income lowering credit default?` wait check positive/negative signs!) diagnose collinearity or leakage!",
    "explanation": "Flipped paradoxical signs (`negative income lowering credit default?` wait check positive/negative signs!) diagnose collinearity or leakage!",
    "hint": "Run domain sign sanity checks.",
    "level": "Intermediate",
    "codeExample": "# Topic 12: Interpreting model results\n# Key Takeaway Check\nrule_check = \"sign_audit\""
  },
  {
    "id": 14,
    "question": "How does `TreeSHAP` run vastly faster than naive permutation SHAP?",
    "shortAnswer": "Exploits internal binary tree routing geometry in polynomial time `O(T * L * D^2)` without enumerating `2^M` subsets.",
    "explanation": "Exploits internal binary tree routing geometry in polynomial time `O(T * L * D^2)` without enumerating `2^M` subsets.",
    "hint": "Exact fast tree attributions.",
    "level": "Intermediate",
    "codeExample": "# Topic 12: Interpreting model results\n# Key Takeaway Check\nrule_check = \"TreeExplainer\""
  },
  {
    "id": 15,
    "question": "Why check feature stability (`Bootstrap Coefficient Std`) alongside magnitude?",
    "shortAnswer": "Wildly swinging positive/negative slopes across folds signal extreme collinearity instability.",
    "explanation": "Wildly swinging positive/negative slopes across folds signal extreme collinearity instability.",
    "hint": "Add Ridge L2 or prune redundancy.",
    "level": "Intermediate",
    "codeExample": "# Topic 12: Interpreting model results\n# Key Takeaway Check\nrule_check = \"coef_cv_std\""
  },
  {
    "id": 16,
    "question": "What does Residual vs Fitted scatter plot reveal in regression?",
    "shortAnswer": "Curved U-patterns reveal missing non-linearity; fan widening (`heteroscedasticity`) invites `log1p(y)`.",
    "explanation": "Curved U-patterns reveal missing non-linearity; fan widening (`heteroscedasticity`) invites `log1p(y)`.",
    "hint": "Diagnose model under-specification visually.",
    "level": "Intermediate",
    "codeExample": "# Topic 12: Interpreting model results\n# Key Takeaway Check\nrule_check = \"residual_diagnostics\""
  },
  {
    "id": 17,
    "question": "How do confusion matrix asymmetries explain classification tradeoffs visually?",
    "shortAnswer": "Separates False Positive alarm errors cleanly from costly False Negative misses per threshold.",
    "explanation": "Separates False Positive alarm errors cleanly from costly False Negative misses per threshold.",
    "hint": "Aligns cutoff with stakeholder cost.",
    "level": "Intermediate",
    "codeExample": "# Topic 12: Interpreting model results\n# Key Takeaway Check\nrule_check = \"conf_matrix_tau\""
  },
  {
    "id": 18,
    "question": "What breaks Surrogate Explanation Models (`Deep NN explained by shallow tree`)?",
    "shortAnswer": "Surrogate achieves `R² = 0.65` vs black box—missing critical edge cases cleanly (`explanation infidelity`).",
    "explanation": "Surrogate achieves `R² = 0.65` vs black box—missing critical edge cases cleanly (`explanation infidelity`).",
    "hint": "Verify surrogate fidelity R².",
    "level": "Advanced",
    "codeExample": "# Topic 12: Interpreting model results\n# Key Takeaway Check\nrule_check = \"fidelity_r2\""
  },
  {
    "id": 19,
    "question": "Why verify whether top permutation features shift dangerously over recent months?",
    "shortAnswer": "Sudden drop in top feature importance warns upstream schema broke or user habits shifted!",
    "explanation": "Sudden drop in top feature importance warns upstream schema broke or user habits shifted!",
    "hint": "Monitor feature-attribution drift.",
    "level": "Advanced",
    "codeExample": "# Topic 12: Interpreting model results\n# Key Takeaway Check\nrule_check = \"shap_drift\""
  },
  {
    "id": 20,
    "question": "How can Counterfactual Explanations (`What flips Reject -> Approve?`) empower users?",
    "shortAnswer": "Actionable recourse: `'Lowering utilization from 85% to 45% or adding ₹5k income flips risk cleanly.'`",
    "explanation": "Actionable recourse: `'Lowering utilization from 85% to 45% or adding ₹5k income flips risk cleanly.'`",
    "hint": "Human-centric actionable recourse.",
    "level": "Advanced",
    "codeExample": "# Topic 12: Interpreting model results\n# Key Takeaway Check\nrule_check = \"min_delta_flip\""
  },
  {
    "id": 21,
    "question": "Why guard counterfactual recourse against impossible advice (`'Become 10 years younger'`)?",
    "shortAnswer": "Restrict actionable counterfactual search strictly to mutable domain columns (`debt, utilization`).",
    "explanation": "Restrict actionable counterfactual search strictly to mutable domain columns (`debt, utilization`).",
    "hint": "Constraint immutable features.",
    "level": "Advanced",
    "codeExample": "# Topic 12: Interpreting model results\n# Key Takeaway Check\nrule_check = \"mutable_only_recourse\""
  },
  {
    "id": 22,
    "question": "What happens when permutation importance outputs negative drops (`-0.01`)?",
    "shortAnswer": "Noise feature accidentally hurt test prediction slightly—confirming zero true usefulness cleanly!",
    "explanation": "Noise feature accidentally hurt test prediction slightly—confirming zero true usefulness cleanly!",
    "hint": "Candidate for safe pruning.",
    "level": "Advanced",
    "codeExample": "# Topic 12: Interpreting model results\n# Key Takeaway Check\nrule_check = \"drop_negative_perm\""
  },
  {
    "id": 23,
    "question": "Why show confidence/prediction intervals alongside single point estimates?",
    "shortAnswer": "Communicates model epistemic uncertainty cleanly on sparse/unusual customer profiles.",
    "explanation": "Communicates model epistemic uncertainty cleanly on sparse/unusual customer profiles.",
    "hint": "Interval awareness prevents blind trust.",
    "level": "Advanced",
    "codeExample": "# Topic 12: Interpreting model results\n# Key Takeaway Check\nrule_check = \"pred ± 1.96*se\""
  },
  {
    "id": 24,
    "question": "Why combine quantitative error metrics with qualitative domain expert review?",
    "shortAnswer": "Clinicians, teachers, and underwriters spot subtle shortcut cues (`scanner watermarks`) math metrics overlook!",
    "explanation": "Clinicians, teachers, and underwriters spot subtle shortcut cues (`scanner watermarks`) math metrics overlook!",
    "hint": "Human-expert domain review.",
    "level": "Advanced",
    "codeExample": "# Topic 12: Interpreting model results\n# Key Takeaway Check\nrule_check = \"sme_audit\""
  },
  {
    "id": 25,
    "question": "Summarize Model Interpretation mastery:",
    "shortAnswer": "Glassbox first if within 1 SE -> Held-out Permutation + Local Attribution + Worst-Error & Subgroup Slice Audits.",
    "explanation": "Glassbox first if within 1 SE -> Held-out Permutation + Local Attribution + Worst-Error & Subgroup Slice Audits.",
    "hint": "Trust verified inside & out.",
    "level": "Advanced",
    "codeExample": "# Topic 12: Interpreting model results\n# Key Takeaway Check\nrule_check = \"perm + shap + slices\""
  }
];

export default questions;
