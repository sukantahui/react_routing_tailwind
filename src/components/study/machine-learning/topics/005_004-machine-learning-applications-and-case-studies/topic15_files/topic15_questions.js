/**
 * Topic 15: Model bias
 * 25 Domain Viva, Exam & Interview Questions
 * Author: Sukanta Hui | Coder & AccoTax | Barrackpore
 */

export const questions = [
  {
    "id": 1,
    "question": "How does Model Bias differ cleanly from Dataset Bias?",
    "shortAnswer": "Model Bias emerges from optimization objectives, regularization shrinkage, & cutoffs favoring majority patterns even when data looks balanced.",
    "explanation": "Model Bias emerges from optimization objectives, regularization shrinkage, & cutoffs favoring majority patterns even when data looks balanced.",
    "hint": "Distinguish optimization vs collection skew.",
    "level": "Basic",
    "codeExample": "# Topic 15: Model bias\n# Key Takeaway Check\nrule_check = \"loss_amplification\""
  },
  {
    "id": 2,
    "question": "Explain Majority Loss Dominance.",
    "shortAnswer": "Standard empirical loss sums unweighted samples, so an optimizer gladly sacrifices 10% minority accuracy to shave 2% error on the 90% majority.",
    "explanation": "Standard empirical loss sums unweighted samples, so an optimizer gladly sacrifices 10% minority accuracy to shave 2% error on the 90% majority.",
    "hint": "Weight rare cohorts explicitly.",
    "level": "Basic",
    "codeExample": "# Topic 15: Model bias\n# Key Takeaway Check\nrule_check = \"inverse_group_weight\""
  },
  {
    "id": 3,
    "question": "How can Regularization (`L2` / shallow `max_depth`) induce algorithmic unfairness?",
    "shortAnswer": "Heavy L2 penalizes subgroup-specific weights proportionally harder when subgroup sample count is tiny, shrinking rare cohorts back to majority rules.",
    "explanation": "Heavy L2 penalizes subgroup-specific weights proportionally harder when subgroup sample count is tiny, shrinking rare cohorts back to majority rules.",
    "hint": "Check subgroup validation curves under tuning.",
    "level": "Basic",
    "codeExample": "# Topic 15: Model bias\n# Key Takeaway Check\nrule_check = \"check_minority_at_depth\""
  },
  {
    "id": 4,
    "question": "What is Model Bias Amplification?",
    "shortAnswer": "Model exaggerates slight 55/45 statistical asymmetries in training inputs into rigid 98/2 deterministic stereotypes.",
    "explanation": "Model exaggerates slight 55/45 statistical asymmetries in training inputs into rigid 98/2 deterministic stereotypes.",
    "hint": "Compare predicted vs true conditional rates.",
    "level": "Basic",
    "codeExample": "# Topic 15: Model bias\n# Key Takeaway Check\nrule_check = \"pred_skew > true_skew\""
  },
  {
    "id": 5,
    "question": "Give an example of Pre-Processing vs In-Processing vs Post-Processing debiasing.",
    "shortAnswer": "Pre = sample weights / remove proxies; In = fairness penalty inside loss; Post = threshold calibration per group.",
    "explanation": "Pre = sample weights / remove proxies; In = fairness penalty inside loss; Post = threshold calibration per group.",
    "hint": "Three complementary mitigation levers.",
    "level": "Basic",
    "codeExample": "# Topic 15: Model bias\n# Key Takeaway Check\nrule_check = \"pre_in_post\""
  },
  {
    "id": 6,
    "question": "Why is Post-Processing threshold adjustment occasionally legally restricted?",
    "shortAnswer": "Using protected attributes directly at inference time (`tau_A != tau_B`) may conflict with explicit anti-classification rules depending on sector law (`prefer Pre/In-processing there!`).",
    "explanation": "Using protected attributes directly at inference time (`tau_A != tau_B`) may conflict with explicit anti-classification rules depending on sector law (`prefer Pre/In-processing there!`).",
    "hint": "Consult legal/compliance constraints early.",
    "level": "Basic",
    "codeExample": "# Topic 15: Model bias\n# Key Takeaway Check\nrule_check = \"check_sector_law\""
  },
  {
    "id": 7,
    "question": "What is the Rashomon Set (`Model Multiplicity`) in Fairness?",
    "shortAnswer": "Often dozens of distinct models sit within `0.5%` identical CV AUC—letting teams pick the cleanest lowest-disparity candidate for FREE!",
    "explanation": "Often dozens of distinct models sit within `0.5%` identical CV AUC—letting teams pick the cleanest lowest-disparity candidate for FREE!",
    "hint": "Search within top-1% accuracy band for lowest disparity.",
    "level": "Basic",
    "codeExample": "# Topic 15: Model bias\n# Key Takeaway Check\nrule_check = \"rashomon_fair_pick\""
  },
  {
    "id": 8,
    "question": "Why shouldn't blind `accuracy` tuning (`GridSearchCV(scoring='accuracy')`) select models on mixed cohorts?",
    "shortAnswer": "Selects parameters winning majority class points regardless of collapsing minority F1/Recall.",
    "explanation": "Selects parameters winning majority class points regardless of collapsing minority F1/Recall.",
    "hint": "Optimize subgroup-aware or macro/PR metrics.",
    "level": "Basic",
    "codeExample": "# Topic 15: Model bias\n# Key Takeaway Check\nrule_check = \"macro_or_worst_group\""
  },
  {
    "id": 9,
    "question": "How does Worst-Group Robustness (`GroupDRO`) optimize?",
    "shortAnswer": "Minimizes loss across the WORST-performing subgroup rather than global mean accuracy.",
    "explanation": "Minimizes loss across the WORST-performing subgroup rather than global mean accuracy.",
    "hint": "Protects tail vulnerable groups cleanly.",
    "level": "Intermediate",
    "codeExample": "# Topic 15: Model bias\n# Key Takeaway Check\nrule_check = \"min_w max_g Loss_g\""
  },
  {
    "id": 10,
    "question": "Why can Distance-Based models (`KNN`) inject bias on mixed continuous/categorical encoders?",
    "shortAnswer": "Arbitrary scale differences weight noisy location proxies heavier than core behavior.",
    "explanation": "Arbitrary scale differences weight noisy location proxies heavier than core behavior.",
    "hint": "Standardize thoughtfully & drop proxies.",
    "level": "Intermediate",
    "codeExample": "# Topic 15: Model bias\n# Key Takeaway Check\nrule_check = \"metric_scaling\""
  },
  {
    "id": 11,
    "question": "How does Probability Calibration fail differently across groups (`Miscalibration Gap`)?",
    "shortAnswer": "Global Platt scaling can look crisp overall while pushing minority predictions systematically `10%` too low!",
    "explanation": "Global Platt scaling can look crisp overall while pushing minority predictions systematically `10%` too low!",
    "hint": "Plot Calibration Curves stratified by Group.",
    "level": "Intermediate",
    "codeExample": "# Topic 15: Model bias\n# Key Takeaway Check\nrule_check = \"group_calibration_curve\""
  },
  {
    "id": 12,
    "question": "When should two Decoupled Models replace one global shared model?",
    "shortAnswer": "When groups have opposite risk relationships (`Simpson reversal`) and ample training counts exist per segment.",
    "explanation": "When groups have opposite risk relationships (`Simpson reversal`) and ample training counts exist per segment.",
    "hint": "Verify decoupled CV + fairness parity.",
    "level": "Intermediate",
    "codeExample": "# Topic 15: Model bias\n# Key Takeaway Check\nrule_check = \"decoupled_if_justified\""
  },
  {
    "id": 13,
    "question": "Why check `False Positive Rate Parity` specifically in criminal justice / fraud blocks?",
    "shortAnswer": "Minimizes disproportionate wrongful blocks/detentions falling onto innocent unprivileged individuals.",
    "explanation": "Minimizes disproportionate wrongful blocks/detentions falling onto innocent unprivileged individuals.",
    "hint": "Audit FPR_A vs FPR_B rigorously.",
    "level": "Intermediate",
    "codeExample": "# Topic 15: Model bias\n# Key Takeaway Check\nrule_check = \"fpr_disparity\""
  },
  {
    "id": 14,
    "question": "How can Neural Feature Extractors absorb invisible background bias (`Shortcut Learning`)?",
    "shortAnswer": "High-capacity models latch onto hospital text tags, lighting, or microphones instead of semantic signal.",
    "explanation": "High-capacity models latch onto hospital text tags, lighting, or microphones instead of semantic signal.",
    "hint": "Audit saliency / OOD hospital tests.",
    "level": "Intermediate",
    "codeExample": "# Topic 15: Model bias\n# Key Takeaway Check\nrule_check = \"shortcut_audit\""
  },
  {
    "id": 15,
    "question": "What happens if ensemble bagging smooths away rare minority behavior?",
    "shortAnswer": "Bootstrap draws average minority niches away unless balanced (`BalancedRandomForest` / stratified batches).",
    "explanation": "Bootstrap draws average minority niches away unless balanced (`BalancedRandomForest` / stratified batches).",
    "hint": "Use stratified bootstrapping.",
    "level": "Intermediate",
    "codeExample": "# Topic 15: Model bias\n# Key Takeaway Check\nrule_check = \"stratified_bootstrap\""
  },
  {
    "id": 16,
    "question": "Why log Fairness Metrics side-by-side in Model Comparison tables?",
    "shortAnswer": "Makes Subgroup Parity visible directly alongside ROC-AUC and Inference ms—not an afterthought!",
    "explanation": "Makes Subgroup Parity visible directly alongside ROC-AUC and Inference ms—not an afterthought!",
    "hint": "Fairness row in model leaderboard.",
    "level": "Intermediate",
    "codeExample": "# Topic 15: Model bias\n# Key Takeaway Check\nrule_check = \"leaderboard_di_column\""
  },
  {
    "id": 17,
    "question": "Can removing an input bias feature AFTER training break model calibration?",
    "shortAnswer": "Simply zeroing a weight post-fit leaves correlated bias absorbed inside remaining weights—retrain cleanly!",
    "explanation": "Simply zeroing a weight post-fit leaves correlated bias absorbed inside remaining weights—retrain cleanly!",
    "hint": "Retrain after proxy removal.",
    "level": "Intermediate",
    "codeExample": "# Topic 15: Model bias\n# Key Takeaway Check\nrule_check = \"retrain_post_drop\""
  },
  {
    "id": 18,
    "question": "How do adversarial debiasing networks work conceptually?",
    "shortAnswer": "Main predictor predicts `Y` while adversary attempts guessing protected `Z` from latent layer—forcing hidden reps invariant to `Z`.",
    "explanation": "Main predictor predicts `Y` while adversary attempts guessing protected `Z` from latent layer—forcing hidden reps invariant to `Z`.",
    "hint": "Adversarial fairness trade-off.",
    "level": "Advanced",
    "codeExample": "# Topic 15: Model bias\n# Key Takeaway Check\nrule_check = \"min_Y max_Z\""
  },
  {
    "id": 19,
    "question": "Why guard against over-correcting minority error by fabricating fake high False Positives on Group A?",
    "shortAnswer": "Sabotaging majority accuracy (`Leveling Down`) hurts overall utility needlessly without improving Group B quality.",
    "explanation": "Sabotaging majority accuracy (`Leveling Down`) hurts overall utility needlessly without improving Group B quality.",
    "hint": "Avoid destructive 'leveling down'—improve feature coverage!",
    "level": "Advanced",
    "codeExample": "# Topic 15: Model bias\n# Key Takeaway Check\nrule_check = \"improve_features_not_break\""
  },
  {
    "id": 20,
    "question": "Why test stability of fairness metrics across 5 CV folds (`DI ± Std`)?",
    "shortAnswer": "Small unprivileged subgroups exhibit wide variance fold-to-fold (`DI=0.72` vs `0.94`), needing `1-SE` statistical check!",
    "explanation": "Small unprivileged subgroups exhibit wide variance fold-to-fold (`DI=0.72` vs `0.94`), needing `1-SE` statistical check!",
    "hint": "Report `DI ± Std` cleanly.",
    "level": "Advanced",
    "codeExample": "# Topic 15: Model bias\n# Key Takeaway Check\nrule_check = \"di_cv_std\""
  },
  {
    "id": 21,
    "question": "How do Counterfactual Fairness checks operate conceptually?",
    "shortAnswer": "Verify whether flipping solely a protected proxy (`e.g. changing applicant first name on identical CV`) flips model output!",
    "explanation": "Verify whether flipping solely a protected proxy (`e.g. changing applicant first name on identical CV`) flips model output!",
    "hint": "Strong individual consistency test.",
    "level": "Advanced",
    "codeExample": "# Topic 15: Model bias\n# Key Takeaway Check\nrule_check = \"name_swap_test\""
  },
  {
    "id": 22,
    "question": "Why combine Pre-Processing proxy cleanup with Post-Launch slice monitoring?",
    "shortAnswer": "New proxies emerge organically as product features evolve after initial launch.",
    "explanation": "New proxies emerge organically as product features evolve after initial launch.",
    "hint": "Continuous governance loop.",
    "level": "Advanced",
    "codeExample": "# Topic 15: Model bias\n# Key Takeaway Check\nrule_check = \"quarterly_proxy_audit\""
  },
  {
    "id": 23,
    "question": "What causes disparate errors in Text/NLP Toxicity Classifiers?",
    "shortAnswer": "Associating neutral identity words (`dialect idioms`) directly with toxicity labels from unbalanced training posts.",
    "explanation": "Associating neutral identity words (`dialect idioms`) directly with toxicity labels from unbalanced training posts.",
    "hint": "Audit counterfactual phrase swaps + negative non-toxic examples.",
    "level": "Advanced",
    "codeExample": "# Topic 15: Model bias\n# Key Takeaway Check\nrule_check = \"counterfactual_text_eval\""
  },
  {
    "id": 24,
    "question": "Why publish the Fairness-Accuracy Pareto table to product leads?",
    "shortAnswer": "Turns vague ethical arguments into concrete quantified choices (`-0.3% AUC buys +18% DI fairness`).",
    "explanation": "Turns vague ethical arguments into concrete quantified choices (`-0.3% AUC buys +18% DI fairness`).",
    "hint": "Evidence-based executive decisions.",
    "level": "Advanced",
    "codeExample": "# Topic 15: Model bias\n# Key Takeaway Check\nrule_check = \"pareto_table\""
  },
  {
    "id": 25,
    "question": "Summarize Model Bias mitigation:",
    "shortAnswer": "Combat Majority Loss Dominance, Regularization Shrinkage & Global Threshold Skew via Weighting, Rashomon Selection & Subgroup Audits.",
    "explanation": "Combat Majority Loss Dominance, Regularization Shrinkage & Global Threshold Skew via Weighting, Rashomon Selection & Subgroup Audits.",
    "hint": "Optimize fairness intentionally.",
    "level": "Advanced",
    "codeExample": "# Topic 15: Model bias\n# Key Takeaway Check\nrule_check = \"reweight + rashomon + slice\""
  }
];

export default questions;
