/**
 * Topic 6: Train-test split
 * 25 Mini Project Viva, Defense & Interview Questions
 * Author: Sukanta Hui | Coder & AccoTax | Barrackpore
 */

export const questions = [
  {
    "id": 1,
    "question": "When MUST `GroupKFold` replace standard `StratifiedKFold`?",
    "shortAnswer": "Whenever multiple rows belong to the same entity (`Student_ID, Patient_ID, Customer_ID, Photo_Burst`) so IDs never cross Train & Val.",
    "explanation": "Whenever multiple rows belong to the same entity (`Student_ID, Patient_ID, Customer_ID, Photo_Burst`) so IDs never cross Train & Val.",
    "hint": "Assert zero entity ID overlap.",
    "level": "Basic",
    "codeExample": "# Topic 6: Train-test split\n# Key Takeaway Check\nrule_check = \"GroupKFold(id)\""
  },
  {
    "id": 2,
    "question": "When MUST Temporal (`Date Cutoff / TimeSeriesSplit`) replace random splitting?",
    "shortAnswer": "Whenever seasonality, macro inflation, policy drift, or lead-time forecasting governs production inputs.",
    "explanation": "Whenever seasonality, macro inflation, policy drift, or lead-time forecasting governs production inputs.",
    "hint": "Train strictly strictly past -> Test future.",
    "level": "Basic",
    "codeExample": "# Topic 6: Train-test split\n# Key Takeaway Check\nrule_check = \"max(dt_tr) < min(dt_te)\""
  },
  {
    "id": 3,
    "question": "Why preserve `X_test` untouched (`Three-Way Split`) instead of tuning on a single `80/20` split?",
    "shortAnswer": "Repeatedly picking hyperparameters against `X_test` causes adaptive overfitting (`leaks Test`). Tune on CV folds cleanly!",
    "explanation": "Repeatedly picking hyperparameters against `X_test` causes adaptive overfitting (`leaks Test`). Tune on CV folds cleanly!",
    "hint": "Keep X_test locked once.",
    "level": "Basic",
    "codeExample": "# Topic 6: Train-test split\n# Key Takeaway Check\nrule_check = \"Train_CV / Sealed_Test\""
  },
  {
    "id": 4,
    "question": "What does `StratifiedKFold` solve cleanly on 4% rare positive fraud data?",
    "shortAnswer": "Maintains an identical ~4% minority proportion inside every fold, preventing unstable zero-positive folds.",
    "explanation": "Maintains an identical ~4% minority proportion inside every fold, preventing unstable zero-positive folds.",
    "hint": "Standard for skewed classification.",
    "level": "Basic",
    "codeExample": "# Topic 6: Train-test split\n# Key Takeaway Check\nrule_check = \"StratifiedKFold\""
  },
  {
    "id": 5,
    "question": "How should Multi-Entity & Time overlap together (`Monthly snapshots of Users`) be split?",
    "shortAnswer": "Combine **Future Cutoff Date** AND verify unseen cohort behavior (`or Group-Time blocked CV`).",
    "explanation": "Combine **Future Cutoff Date** AND verify unseen cohort behavior (`or Group-Time blocked CV`).",
    "hint": "Respect BOTH time and entity!",
    "level": "Basic",
    "codeExample": "# Topic 6: Train-test split\n# Key Takeaway Check\nrule_check = \"date_cutoff + entity_check\""
  },
  {
    "id": 6,
    "question": "Why prefer **5-Fold / 10-Fold CV** over a fixed single 20% validation slice when `N = 500`?",
    "shortAnswer": "Every row serves in validation once (`shrinks luck noise by sqrt(K)` and quantifies fold Std ± SE!).",
    "explanation": "Every row serves in validation once (`shrinks luck noise by sqrt(K)` and quantifies fold Std ± SE!).",
    "hint": "Lower validation variance.",
    "level": "Basic",
    "codeExample": "# Topic 6: Train-test split\n# Key Takeaway Check\nrule_check = \"se = std / sqrt(K)\""
  },
  {
    "id": 7,
    "question": "Why NEVER call `SMOTE` or oversampling BEFORE separating `X_test` & `CV folds`?",
    "shortAnswer": "Synthetic points interpolated before split leak clones directly into Test (`resampling strictly inside Train folds only!`).",
    "explanation": "Synthetic points interpolated before split leak clones directly into Test (`resampling strictly inside Train folds only!`).",
    "hint": "Leave Test real-world raw.",
    "level": "Basic",
    "codeExample": "# Topic 6: Train-test split\n# Key Takeaway Check\nrule_check = \"resample_inside_train_only\""
  },
  {
    "id": 8,
    "question": "What is Nested Cross-Validation used for on small (`N < 300`) datasets?",
    "shortAnswer": "Runs Inner CV to tune knobs separately inside each Outer CV holdout fold, outputting an honest unbiased generalization score.",
    "explanation": "Runs Inner CV to tune knobs separately inside each Outer CV holdout fold, outputting an honest unbiased generalization score.",
    "hint": "Unbiased evaluation on small N.",
    "level": "Basic",
    "codeExample": "# Topic 6: Train-test split\n# Key Takeaway Check\nrule_check = \"outer_inner_cv\""
  },
  {
    "id": 9,
    "question": "What quick 1-line check validates Temporal split order cleanly?",
    "shortAnswer": "`assert df_train['date'].max() < df_test['date'].min()` guarantees zero backward time overlap!",
    "explanation": "`assert df_train['date'].max() < df_test['date'].min()` guarantees zero backward time overlap!",
    "hint": "Enforce strict date assertion.",
    "level": "Intermediate",
    "codeExample": "# Topic 6: Train-test split\n# Key Takeaway Check\nrule_check = \"max_tr < min_te\""
  },
  {
    "id": 10,
    "question": "How big should `X_test` typically be (`15%–25%`)?",
    "shortAnswer": "Large enough to stabilize minority precision/recall error bars (`>= 100 positives if possible`) without starving training fit.",
    "explanation": "Large enough to stabilize minority precision/recall error bars (`>= 100 positives if possible`) without starving training fit.",
    "hint": "Usually 20% or last 2–3 months.",
    "level": "Intermediate",
    "codeExample": "# Topic 6: Train-test split\n# Key Takeaway Check\nrule_check = \"20%_or_recent_months\""
  },
  {
    "id": 11,
    "question": "Why fix `random_state=42` on every stochastic split inside Mini Projects?",
    "shortAnswer": "Guarantees teammates, code reviews, and graders reproduce exact identical splits and metrics.",
    "explanation": "Guarantees teammates, code reviews, and graders reproduce exact identical splits and metrics.",
    "hint": "Reproducible deterministic seeds.",
    "level": "Intermediate",
    "codeExample": "# Topic 6: Train-test split\n# Key Takeaway Check\nrule_check = \"random_state=42\""
  },
  {
    "id": 12,
    "question": "What danger hides behind `Shuffle=False` on unsorted CSVs?",
    "shortAnswer": "Assumes CSV is chronologically sorted—if someone sorted rows alphabetically by `'Name'`, `'Shuffle=False'` creates weird alphabetical holdouts!",
    "explanation": "Assumes CSV is chronologically sorted—if someone sorted rows alphabetically by `'Name'`, `'Shuffle=False'` creates weird alphabetical holdouts!",
    "hint": "Explicitly sort by Date column first!",
    "level": "Intermediate",
    "codeExample": "# Topic 6: Train-test split\n# Key Takeaway Check\nrule_check = \"sort_values('date')\""
  },
  {
    "id": 13,
    "question": "When should Leave-One-Site-Out (`Hospital / Store Holdout`) replace standard splits?",
    "shortAnswer": "When deploying trained systems to brand-new clinics, schools, or stores absent during historical training.",
    "explanation": "When deploying trained systems to brand-new clinics, schools, or stores absent during historical training.",
    "hint": "Tests true cross-site portability.",
    "level": "Intermediate",
    "codeExample": "# Topic 6: Train-test split\n# Key Takeaway Check\nrule_check = \"GroupKFold(Site_ID)\""
  },
  {
    "id": 14,
    "question": "Can a validation fold ever be larger than training in TimeSeriesSplit (`Fold 1`)?",
    "shortAnswer": "Expanding window Fold 1 trains on early Month 1–2 (`small`) -> Fold 5 trains on Months 1–10 (`check late stability`).",
    "explanation": "Expanding window Fold 1 trains on early Month 1–2 (`small`) -> Fold 5 trains on Months 1–10 (`check late stability`).",
    "hint": "Monitor later expanding folds.",
    "level": "Intermediate",
    "codeExample": "# Topic 6: Train-test split\n# Key Takeaway Check\nrule_check = \"TimeSeriesSplit\""
  },
  {
    "id": 15,
    "question": "Why add a **Purge / Embargo Buffer Gap** between Train end and Test start on sliding windows?",
    "shortAnswer": "Rolling 30-day feature averages share overlapping raw events right across strict boundary timestamps.",
    "explanation": "Rolling 30-day feature averages share overlapping raw events right across strict boundary timestamps.",
    "hint": "Leave H-day gap across split.",
    "level": "Intermediate",
    "codeExample": "# Topic 6: Train-test split\n# Key Takeaway Check\nrule_check = \"gap=forecast_horizon\""
  },
  {
    "id": 16,
    "question": "What happens if Target Distribution itself drifts sharply between Train (`15% default`) and Future Test (`28% default`)?",
    "shortAnswer": "Reveals real macro Concept/Prior shift—do NOT blindly SMOTE Test set to match Train!",
    "explanation": "Reveals real macro Concept/Prior shift—do NOT blindly SMOTE Test set to match Train!",
    "hint": "Evaluate raw real shift honestly.",
    "level": "Intermediate",
    "codeExample": "# Topic 6: Train-test split\n# Key Takeaway Check\nrule_check = \"prior_shift_check\""
  },
  {
    "id": 17,
    "question": "Should continuous regression targets ever be `'Stratified'`?",
    "shortAnswer": "Quantile binning (`qcut` into 5 deciles) lets `StratifiedKFold` balance extreme luxury tails evenly across small regression folds.",
    "explanation": "Quantile binning (`qcut` into 5 deciles) lets `StratifiedKFold` balance extreme luxury tails evenly across small regression folds.",
    "hint": "Optional regression quantile strat.",
    "level": "Intermediate",
    "codeExample": "# Topic 6: Train-test split\n# Key Takeaway Check\nrule_check = \"qcut_stratify\""
  },
  {
    "id": 18,
    "question": "Why NEVER re-split `X_train / X_test` differently across Logistic vs Random Forest during model comparison?",
    "shortAnswer": "Changes underlying difficulty unpredictably (`Split Lottery`)—compare ALL contenders over **exact identical fold indices**!",
    "explanation": "Changes underlying difficulty unpredictably (`Split Lottery`)—compare ALL contenders over **exact identical fold indices**!",
    "hint": "Paired identical folds always.",
    "level": "Advanced",
    "codeExample": "# Topic 6: Train-test split\n# Key Takeaway Check\nrule_check = \"shared_cv_splitter\""
  },
  {
    "id": 19,
    "question": "What if `Group_ID` has 1 monster group (`Metro City = 70% of rows`) inside `GroupKFold`?",
    "shortAnswer": "Creates severely lopsided validation sizes (`prefer GroupShuffleSplit / stratified group splits checking fold balance`).",
    "explanation": "Creates severely lopsided validation sizes (`prefer GroupShuffleSplit / stratified group splits checking fold balance`).",
    "hint": "Inspect fold sizes & target balance.",
    "level": "Advanced",
    "codeExample": "# Topic 6: Train-test split\n# Key Takeaway Check\nrule_check = \"check_fold_balance\""
  },
  {
    "id": 20,
    "question": "Why verify whether duplicate near-identical records (`e.g. re-uploaded slightly modified home listings`) exist across splits?",
    "shortAnswer": "Near-duplicate fuzzy clones inflate validation accuracy just like ID overlap (`dedup near-clones upfront`).",
    "explanation": "Near-duplicate fuzzy clones inflate validation accuracy just like ID overlap (`dedup near-clones upfront`).",
    "hint": "Deduplicate near-identical entries.",
    "level": "Advanced",
    "codeExample": "# Topic 6: Train-test split\n# Key Takeaway Check\nrule_check = \"fuzzy_dedup_check\""
  },
  {
    "id": 21,
    "question": "At what exact step does `Train_Pool` refit to 100% prior to `X_test`?",
    "shortAnswer": "ONLY AFTER hyperparameters, feature set, & model family are permanently finalized from CV!",
    "explanation": "ONLY AFTER hyperparameters, feature set, & model family are permanently finalized from CV!",
    "hint": "Refit Champion -> Eval Test ONCE.",
    "level": "Advanced",
    "codeExample": "# Topic 6: Train-test split\n# Key Takeaway Check\nrule_check = \"final_refit_once\""
  },
  {
    "id": 22,
    "question": "Why run an automated assert checking `len(X_tr) + len(X_te) == len(X_raw)` post-split?",
    "shortAnswer": "Verifies zero accidental silent row drops or overlaps happened during split indexing.",
    "explanation": "Verifies zero accidental silent row drops or overlaps happened during split indexing.",
    "hint": "Conserves sample accounting.",
    "level": "Advanced",
    "codeExample": "# Topic 6: Train-test split\n# Key Takeaway Check\nrule_check = \"assert total_preserved\""
  },
  {
    "id": 23,
    "question": "What makes Cross-Validation safer than bootstrapping (`Out-of-Bag`) when time or groups exist?",
    "shortAnswer": "Standard row-level bootstrap pulls duplicate timestamps/entities straight across OOB vs In-Bag (`use Group/Time CV instead!`).",
    "explanation": "Standard row-level bootstrap pulls duplicate timestamps/entities straight across OOB vs In-Bag (`use Group/Time CV instead!`).",
    "hint": "CV handles groups/time explicitly.",
    "level": "Advanced",
    "codeExample": "# Topic 6: Train-test split\n# Key Takeaway Check\nrule_check = \"group_time_cv\""
  },
  {
    "id": 24,
    "question": "Why document exact Split Dates, Group Keys, & Sizes clearly in your Project Report?",
    "shortAnswer": "Establishes instant grading credibility proving zero data leakage occurred.",
    "explanation": "Establishes instant grading credibility proving zero data leakage occurred.",
    "hint": "Transparency builds viva confidence.",
    "level": "Advanced",
    "codeExample": "# Topic 6: Train-test split\n# Key Takeaway Check\nrule_check = \"document_split_spec\""
  },
  {
    "id": 25,
    "question": "Summarize Stage 7 Train-Test Split rigor:",
    "shortAnswer": "Match Stratified / Group / Time geometry -> Assert 0 Overlap -> Tune on CV -> Open X_test ONCE.",
    "explanation": "Match Stratified / Group / Time geometry -> Assert 0 Overlap -> Tune on CV -> Open X_test ONCE.",
    "hint": "Clean boundary protects truth.",
    "level": "Advanced",
    "codeExample": "# Topic 6: Train-test split\n# Key Takeaway Check\nrule_check = \"zero_overlap_seal\""
  }
];

export default questions;
