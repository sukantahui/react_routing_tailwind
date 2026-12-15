/**
 * Topic 14: Dataset bias
 * 25 Domain Viva, Exam & Interview Questions
 * Author: Sukanta Hui | Coder & AccoTax | Barrackpore
 */

export const questions = [
  {
    "id": 1,
    "question": "What are the 4 main forms of Dataset Bias?",
    "shortAnswer": "Sampling/Selection Bias, Historical Label Bias, Measurement Bias, and Survivorship Bias.",
    "explanation": "Sampling/Selection Bias, Historical Label Bias, Measurement Bias, and Survivorship Bias.",
    "hint": "Audit all 4 during EDA.",
    "level": "Basic",
    "codeExample": "# Topic 14: Dataset bias\n# Key Takeaway Check\nrule_check = \"data_provenance\""
  },
  {
    "id": 2,
    "question": "Why won't simply scaling up dataset rows cure Selection Bias?",
    "shortAnswer": "Collecting 10x more samples from the exact same biased funnel preserves identical distortion (`law of large errors`).",
    "explanation": "Collecting 10x more samples from the exact same biased funnel preserves identical distortion (`law of large errors`).",
    "hint": "Change sampling coverage directly.",
    "level": "Basic",
    "codeExample": "# Topic 14: Dataset bias\n# Key Takeaway Check\nrule_check = \"expand_coverage\""
  },
  {
    "id": 3,
    "question": "Give a concrete example of Measurement Bias.",
    "shortAnswer": "Higher sensor error rates on darker skin tones or poorly digitized regional language OCR scans.",
    "explanation": "Higher sensor error rates on darker skin tones or poorly digitized regional language OCR scans.",
    "hint": "Audit instrument error across groups.",
    "level": "Basic",
    "codeExample": "# Topic 14: Dataset bias\n# Key Takeaway Check\nrule_check = \"sensor_parity\""
  },
  {
    "id": 4,
    "question": "Give a concrete example of Survivorship Bias.",
    "shortAnswer": "Analyzing exclusively profitable long-lived funds/startups while omitting liquidated failures.",
    "explanation": "Analyzing exclusively profitable long-lived funds/startups while omitting liquidated failures.",
    "hint": "Include dead/failed entities in pool.",
    "level": "Basic",
    "codeExample": "# Topic 14: Dataset bias\n# Key Takeaway Check\nrule_check = \"avoid_survivorship\""
  },
  {
    "id": 5,
    "question": "What is Historical Label Bias?",
    "shortAnswer": "True outcome column `y` captures prejudiced past human choices (`e.g. uneven arrest/promotion records`), NOT ground truth ability.",
    "explanation": "True outcome column `y` captures prejudiced past human choices (`e.g. uneven arrest/promotion records`), NOT ground truth ability.",
    "hint": "Clean or change label proxy.",
    "level": "Basic",
    "codeExample": "# Topic 14: Dataset bias\n# Key Takeaway Check\nrule_check = \"audit_target_y\""
  },
  {
    "id": 6,
    "question": "How does `Feedback Loop Selection Bias` contaminate credit datasets?",
    "shortAnswer": "Never knowing whether previously rejected loan applicants would have paid back smoothly (`Reject Inference`).",
    "explanation": "Never knowing whether previously rejected loan applicants would have paid back smoothly (`Reject Inference`).",
    "hint": "Controlled exploration / external credit bureau.",
    "level": "Basic",
    "codeExample": "# Topic 14: Dataset bias\n# Key Takeaway Check\nrule_check = \"reject_inference\""
  },
  {
    "id": 7,
    "question": "How should missingness disparities across groups be checked during EDA?",
    "shortAnswer": "Compute null % per feature split by Group (`e.g. missing phone/bureau rate rural vs urban`).",
    "explanation": "Compute null % per feature split by Group (`e.g. missing phone/bureau rate rural vs urban`).",
    "hint": "Catch differential form completion.",
    "level": "Basic",
    "codeExample": "# Topic 14: Dataset bias\n# Key Takeaway Check\nrule_check = \"isnull_by_group\""
  },
  {
    "id": 8,
    "question": "What goes inside a `Datasheet for Datasets`?",
    "shortAnswer": "Collection motives, population composition, sampling timeframe, preprocessing steps, & known exclusions.",
    "explanation": "Collection motives, population composition, sampling timeframe, preprocessing steps, & known exclusions.",
    "hint": "Prevents misuse on unmatched groups.",
    "level": "Basic",
    "codeExample": "# Topic 14: Dataset bias\n# Key Takeaway Check\nrule_check = \"datasheet\""
  },
  {
    "id": 9,
    "question": "How can crowd-sourced annotation introduce Cultural / Annotator Bias?",
    "shortAnswer": "Labelers from narrow demographics misread slang, sarcasm, or regional dialects cleanly as `'toxic'`!",
    "explanation": "Labelers from narrow demographics misread slang, sarcasm, or regional dialects cleanly as `'toxic'`!",
    "hint": "Recruit diverse annotators + inter-rater audits.",
    "level": "Intermediate",
    "codeExample": "# Topic 14: Dataset bias\n# Key Takeaway Check\nrule_check = \"annotator_diversity\""
  },
  {
    "id": 10,
    "question": "What is Automation Complacency in dataset relabeling?",
    "shortAnswer": "Reviewers accept legacy noisy machine labels untouched instead of auditing errors independently.",
    "explanation": "Reviewers accept legacy noisy machine labels untouched instead of auditing errors independently.",
    "hint": "Blind manual verification samples.",
    "level": "Intermediate",
    "codeExample": "# Topic 14: Dataset bias\n# Key Takeaway Check\nrule_check = \"blind_relabel\""
  },
  {
    "id": 11,
    "question": "How does Temporal Shift become Dataset Bias if ignored?",
    "shortAnswer": "Training strictly on 2020 lockdown online behaviors treats pandemic habits as permanent.",
    "explanation": "Training strictly on 2020 lockdown online behaviors treats pandemic habits as permanent.",
    "hint": "Weight/refresh recent non-anomalous periods.",
    "level": "Intermediate",
    "codeExample": "# Topic 14: Dataset bias\n# Key Takeaway Check\nrule_check = \"temporal_coverage\""
  },
  {
    "id": 12,
    "question": "Why audit class imbalance separately INSIDE each subgroup (`intersectional skew`)?",
    "shortAnswer": "Overall 20% positive rate could mask 35% in Group A vs 3% labeled in under-tested Group B (`detection gap`).",
    "explanation": "Overall 20% positive rate could mask 35% in Group A vs 3% labeled in under-tested Group B (`detection gap`).",
    "hint": "Check `(Group x Label)` 2D tables.",
    "level": "Intermediate",
    "codeExample": "# Topic 14: Dataset bias\n# Key Takeaway Check\nrule_check = \"crosstab(group, y)\""
  },
  {
    "id": 13,
    "question": "When does Synthetic Oversampling (`SMOTE`) backfire on biased small datasets?",
    "shortAnswer": "Generating interpolations of 10 anomalous rural rows clones unrealistic artifacts instead of genuine minority diversity!",
    "explanation": "Generating interpolations of 10 anomalous rural rows clones unrealistic artifacts instead of genuine minority diversity!",
    "hint": "Prefer real targeted sampling or careful weights.",
    "level": "Intermediate",
    "codeExample": "# Topic 14: Dataset bias\n# Key Takeaway Check\nrule_check = \"real_samples > smote\""
  },
  {
    "id": 14,
    "question": "How does Inverse Propensity Weighting (`IPW`) adjust known sampling skew?",
    "shortAnswer": "Weights rare sampled observations by `1 / P(observed)` during loss estimation.",
    "explanation": "Weights rare sampled observations by `1 / P(observed)` during loss estimation.",
    "hint": "Restores empirical population balance.",
    "level": "Intermediate",
    "codeExample": "# Topic 14: Dataset bias\n# Key Takeaway Check\nrule_check = \"w = 1 / p_obs\""
  },
  {
    "id": 15,
    "question": "What measurement trap occurs when matching fuzzy `Name + DOB` joins across languages?",
    "shortAnswer": "Transliteration variants (`Sharmila vs Sarmila`, diacritics) fail silently more often in non-English names (`missing match = artificial zero history!`).",
    "explanation": "Transliteration variants (`Sharmila vs Sarmila`, diacritics) fail silently more often in non-English names (`missing match = artificial zero history!`).",
    "hint": "Audit join match rates by region!",
    "level": "Intermediate",
    "codeExample": "# Topic 14: Dataset bias\n# Key Takeaway Check\nrule_check = \"join_coverage_parity\""
  },
  {
    "id": 16,
    "question": "Why guard against `'Simpson's Paradox'` in aggregated dataset tables?",
    "shortAnswer": "Aggregated global trends reverse completely once split cleanly by latent confounding cohorts (`department severity`).",
    "explanation": "Aggregated global trends reverse completely once split cleanly by latent confounding cohorts (`department severity`).",
    "hint": "Inspect stratified disaggregations first.",
    "level": "Intermediate",
    "codeExample": "# Topic 14: Dataset bias\n# Key Takeaway Check\nrule_check = \"check_confounders\""
  },
  {
    "id": 17,
    "question": "How do Proxy Variables hide inside supposedly cleaned datasets?",
    "shortAnswer": "Neighborhood PIN, high-school fee tier, device brand, & name suffixes reconstruct protected groups cleanly.",
    "explanation": "Neighborhood PIN, high-school fee tier, device brand, & name suffixes reconstruct protected groups cleanly.",
    "hint": "Compute proxy mutual information / DI.",
    "level": "Intermediate",
    "codeExample": "# Topic 14: Dataset bias\n# Key Takeaway Check\nrule_check = \"proxy_mi_check\""
  },
  {
    "id": 18,
    "question": "Why verify label consistency across multiple regions before pooling?",
    "shortAnswer": "Different police stations or clinics define `'moderate risk'` using distinct unwritten thresholds!",
    "explanation": "Different police stations or clinics define `'moderate risk'` using distinct unwritten thresholds!",
    "hint": "Standardize clear operational rubrics.",
    "level": "Advanced",
    "codeExample": "# Topic 14: Dataset bias\n# Key Takeaway Check\nrule_check = \"harmonize_labels\""
  },
  {
    "id": 19,
    "question": "What happens when scraper datasets pull `'Most Upvoted English Text'`?",
    "shortAnswer": "Trains models biased heavily toward loud partisan internet speech while missing polite minority registers.",
    "explanation": "Trains models biased heavily toward loud partisan internet speech while missing polite minority registers.",
    "hint": "Balance corpus domain sources.",
    "level": "Advanced",
    "codeExample": "# Topic 14: Dataset bias\n# Key Takeaway Check\nrule_check = \"corpus_balance\""
  },
  {
    "id": 20,
    "question": "Why check Outliers BEFORE auto-trimming top/bottom 1%?",
    "shortAnswer": "Blind clipping can erase valid extreme minority cases (`e.g. valid high-need patient spikes`)!",
    "explanation": "Blind clipping can erase valid extreme minority cases (`e.g. valid high-need patient spikes`)!",
    "hint": "Investigate outliers qualitatively first.",
    "level": "Advanced",
    "codeExample": "# Topic 14: Dataset bias\n# Key Takeaway Check\nrule_check = \"inspect_before_clip\""
  },
  {
    "id": 21,
    "question": "How can Data Augmentation improve fairness legitimately (`e.g. speech / vision`)?",
    "shortAnswer": "Synthetic acoustic noise, lighting normalization, and multi-accent recording close hardware gaps.",
    "explanation": "Synthetic acoustic noise, lighting normalization, and multi-accent recording close hardware gaps.",
    "hint": "Augment physical invariances carefully.",
    "level": "Advanced",
    "codeExample": "# Topic 14: Dataset bias\n# Key Takeaway Check\nrule_check = \"domain_augmentation\""
  },
  {
    "id": 22,
    "question": "What is Coverage Error in survey/feedback logs?",
    "shortAnswer": "Non-response bias when angry extremes leave 1-star reviews while satisfied buyers stay silent.",
    "explanation": "Non-response bias when angry extremes leave 1-star reviews while satisfied buyers stay silent.",
    "hint": "Balance passive telemetry with random samples.",
    "level": "Advanced",
    "codeExample": "# Topic 14: Dataset bias\n# Key Takeaway Check\nrule_check = \"random_pulse_survey\""
  },
  {
    "id": 23,
    "question": "Why isolate test holdouts BEFORE any balancing/SMOTE resampling?",
    "shortAnswer": "Oversampling prior to split copies synthetic neighbors straight across Train and Test (`massive data leak!`).",
    "explanation": "Oversampling prior to split copies synthetic neighbors straight across Train and Test (`massive data leak!`).",
    "hint": "Test split stays raw real-world distribution!",
    "level": "Advanced",
    "codeExample": "# Topic 14: Dataset bias\n# Key Takeaway Check\nrule_check = \"raw_unmodified_test\""
  },
  {
    "id": 24,
    "question": "What quick table check detects Representation Bias in 30 seconds?",
    "shortAnswer": "`df['group'].value_counts(normalize=True)` compared side-by-side against Census/customer baseline proportions.",
    "explanation": "`df['group'].value_counts(normalize=True)` compared side-by-side against Census/customer baseline proportions.",
    "hint": "Simple instant coverage check.",
    "level": "Advanced",
    "codeExample": "# Topic 14: Dataset bias\n# Key Takeaway Check\nrule_check = \"rep_ratio_audit\""
  },
  {
    "id": 25,
    "question": "Summarize Dataset Bias mitigation:",
    "shortAnswer": "Audit Representation, Label Provenance, Join/Missingness Parity, & Proxy Correlation BEFORE modeling.",
    "explanation": "Audit Representation, Label Provenance, Join/Missingness Parity, & Proxy Correlation BEFORE modeling.",
    "hint": "Fix data foundations first.",
    "level": "Advanced",
    "codeExample": "# Topic 14: Dataset bias\n# Key Takeaway Check\nrule_check = \"datasheet + provenance\""
  }
];

export default questions;
