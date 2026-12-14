export const questions = [
  {
    "id": "mv-t3-q1",
    "question": "Define the exact role of a Validation Dataset ('Dev set') cleanly.",
    "shortAnswer": "Independent partition used solely to compare algorithms, guide hyperparameter tuning, and control early stopping without touching final Test rows.",
    "explanation": "Acts as tuning feedback buffer.",
    "hint": "Steers model choices safely.",
    "level": "Basic",
    "codeExample": "# Validation Dataset"
  },
  {
    "id": "mv-t3-q2",
    "question": "Why is a pure 2-way (`Train / Test`) split unsafe once hyperparameter search begins?",
    "shortAnswer": "Iteratively picking parameters maximizing `X_test` turns `X_test` into training guidance, destroying its objectivity!",
    "explanation": "Multiple-testing leakage compromises Test reliability.",
    "hint": "Selection bias leaks Test.",
    "level": "Basic",
    "codeExample": "# Validation Dataset"
  },
  {
    "id": "mv-t3-q3",
    "question": "Which classic split proportions apply to moderate `N=5,000` datasets vs massive `N=2,000,000` logs?",
    "shortAnswer": "Moderate: `60% / 20% / 20%` (or `80% CV / 20% Test`); Massive: `98% / 1% / 1%` (`20k Val, 20k Test`).",
    "explanation": "Absolute Val/Test size matters above arbitrary fixed % at huge N.",
    "hint": "60/20/20 vs 98/1/1.",
    "level": "Basic",
    "codeExample": "# Validation Dataset"
  },
  {
    "id": "mv-t3-q4",
    "question": "In two sequential `train_test_split` calls where step 1 took `test_size=0.20`, what second `test_size` makes Train=60% and Val=20%?",
    "shortAnswer": "`test_size = 0.25` (`0.25 * 0.80 = 0.20`).",
    "explanation": "Simple fractional algebra mistake many beginners hit.",
    "hint": "Quarter of 80% equals 20%.",
    "level": "Basic",
    "codeExample": "# Validation Dataset"
  },
  {
    "id": "mv-t3-q5",
    "question": "Why must Validation data NEVER come from SMOTE-synthesized rows?",
    "shortAnswer": "Synthetic interpolated rows fail to match real-world minority geometry and create shared duplicates with Train—invalidating validation!",
    "explanation": "Apply resampling strictly INSIDE Train folds after splitting.",
    "hint": "Keep Val/Test purely genuine.",
    "level": "Basic",
    "codeExample": "# Validation Dataset"
  },
  {
    "id": "mv-t3-q6",
    "question": "What triggers Validation 'Winner's Curse' during huge grid searches (`1,000+` runs)?",
    "shortAnswer": "Picking the single top score out of 1,000 draws latches onto positive random luck specific to that Validation sample.",
    "explanation": "Verified immediately upon scoring once on sealed X_test.",
    "hint": "Multiple comparisons inflate peaks.",
    "level": "Basic",
    "codeExample": "# Validation Dataset"
  },
  {
    "id": "mv-t3-q7",
    "question": "Where does Probability Calibration (`CalibratedClassifierCV` / Platt scaling) fit when 3 splits exist?",
    "shortAnswer": "On the **Validation** dataset (`or out-of-fold CV predictions`), NOT on overconfident Training outputs.",
    "explanation": "Avoids overfitting sigmoid probabilities to training errors.",
    "hint": "Calibrate on Val, not Train.",
    "level": "Basic",
    "codeExample": "# Validation Dataset"
  },
  {
    "id": "mv-t3-q8",
    "question": "Where does threshold tuning (`e.g. changing 0.50 cutoff to 0.22 for medical recall`) happen?",
    "shortAnswer": "On the **Validation** split (`or CV OOF`), then fixed at `0.22` before evaluating sealed Test!",
    "explanation": "Threshold itself acts as a hyperparameter.",
    "hint": "Pick cutoff on Val.",
    "level": "Basic",
    "codeExample": "# Validation Dataset"
  },
  {
    "id": "mv-t3-q9",
    "question": "Why MUST the Validation and Test splits share matching real-world domain distribution?",
    "shortAnswer": "Tuning depth/features on unrealistic clean Validation picks a bad deployment model for messy production Test data.",
    "explanation": "Aligned distributions ensure transferable ranking.",
    "hint": "Align Val with Test reality.",
    "level": "Intermediate",
    "codeExample": "# Validation Dataset"
  },
  {
    "id": "mv-t3-q10",
    "question": "When building a neural network with Early Stopping (`patience=5`), which split triggers stopping?",
    "shortAnswer": "**Validation loss**, NEVER Training loss and NEVER sealed Test loss.",
    "explanation": "Prevents memorization without peaking at Test.",
    "hint": "Monitor Val loss.",
    "level": "Intermediate",
    "codeExample": "# Validation Dataset"
  },
  {
    "id": "mv-t3-q11",
    "question": "After selecting winning hyperparameters via Validation, is it legal to refit on `Train + Val` before deployment?",
    "shortAnswer": "YES—after logging final untouched Test performance cleanly first, merging Train + Val boosts final sample count for free.",
    "explanation": "Keep exact frozen preprocessing/hyperparameters.",
    "hint": "Refit once evaluation closes.",
    "level": "Intermediate",
    "codeExample": "# Validation Dataset"
  },
  {
    "id": "mv-t3-q12",
    "question": "Why avoid Validation sets smaller than `~100–150` rows for single holdout hyperparameter selection?",
    "shortAnswer": "A single flipped prediction shifts accuracy by `~1%`, making tuning noisy and erratic; use K-Fold CV on the 80% non-test pool instead.",
    "explanation": "CV stabilizes small-sample ranking cleanly.",
    "hint": "Small Val fluctuates heavily.",
    "level": "Intermediate",
    "codeExample": "# Validation Dataset"
  },
  {
    "id": "mv-t3-q13",
    "question": "What happens if an ID column isn't dropped BEFORE checking similarity between Train and Validation?",
    "shortAnswer": "Customer history leaks across Validation if the same recurring account ID sits in both partitions!",
    "explanation": "Group split by User/Account ID when repeating rows exist.",
    "hint": "Prevent overlapping user leakage.",
    "level": "Intermediate",
    "codeExample": "# Validation Dataset"
  },
  {
    "id": "mv-t3-q14",
    "question": "For chronological sales (`Jan–Dec`), which months belong in Train, Val, and Test?",
    "shortAnswer": "Chronological contiguous blocks (`e.g. Jan–Aug Train -> Sep–Oct Val -> Nov–Dec Test`).",
    "explanation": "Prevents future autumn leakage into summer fitting.",
    "hint": "Past Train -> Near Future Val -> Latest Test.",
    "level": "Intermediate",
    "codeExample": "# Validation Dataset"
  },
  {
    "id": "mv-t3-q15",
    "question": "Can Early Stopping leak subtly into Validation if `patience` is tweaked repeatedly?",
    "shortAnswer": "Minimally—and that's precisely why holding a strictly clean `Test` set proves zero final optimism!",
    "explanation": "Clean safety net behind Val monitoring.",
    "hint": "Test catches Val over-tuning.",
    "level": "Intermediate",
    "codeExample": "# Validation Dataset"
  },
  {
    "id": "mv-t3-q16",
    "question": "How many times should you adjust model architecture after viewing `X_test` accuracy?",
    "shortAnswer": "Ideally **zero**—if critical issues surface on Test requiring major rework, archive that Test set and acquire a fresh Test slice!",
    "explanation": "Maintains scientific integrity.",
    "hint": "One final check only.",
    "level": "Intermediate",
    "codeExample": "# Validation Dataset"
  },
  {
    "id": "mv-t3-q17",
    "question": "Why check class ratio `y.mean()` across Train, Val, and Test immediately after splitting?",
    "shortAnswer": "Verifies stratification held evenly across all three splits before burning hours fitting models.",
    "explanation": "Takes 1 line of code and prevents skewed surprises.",
    "hint": "Sanity-check target balances.",
    "level": "Intermediate",
    "codeExample": "# Validation Dataset"
  },
  {
    "id": "mv-t3-q18",
    "question": "When tuning `Feature Selection` (`e.g. picking top 10 of 80 columns`), on which set must ranking run?",
    "shortAnswer": "Strictly inside **Train** (or per CV training fold), evaluated cleanly on **Validation**—NEVER select top correlations over `X_all`!",
    "explanation": "Pre-selecting columns on full data is one of the most common ML errors!",
    "hint": "Rank features inside Train only.",
    "level": "Intermediate",
    "codeExample": "# Validation Dataset"
  },
  {
    "id": "mv-t3-q19",
    "question": "Compare 'Dev Set' terminology vs 'Validation Set' terminology.",
    "shortAnswer": "Practically synonymous in modern ML engineering (`Andrew Ng / PyTorch often say Train / Dev / Test`).",
    "explanation": "Both refer to tuning/model-selection partition.",
    "hint": "Dev == Validation.",
    "level": "Advanced",
    "codeExample": "# Validation Dataset"
  },
  {
    "id": "mv-t3-q20",
    "question": "Does PyTorch / Keras `validation_split=0.2` shuffle chronologically or take the tail automatically?",
    "shortAnswer": "In Keras `model.fit(..., validation_split=0.2)`, it slices the **last 20% BEFORE shuffling**, trapping sorted datasets in non-representative tail splits unless pre-shuffled cleanly!",
    "explanation": "Dangerous silent gotcha with sorted CSVs!",
    "hint": "Always pre-shuffle non-temporal data.",
    "level": "Advanced",
    "codeExample": "# Validation Dataset"
  },
  {
    "id": "mv-t3-q21",
    "question": "What if Validation AUC = 0.89 and final untouched Test AUC = 0.885?",
    "shortAnswer": "Textbook clean validation! Tight `0.005` gap proves tuning genuinely generalized without overfitting Val.",
    "explanation": "Ready for release packaging.",
    "hint": "Tight Val-Test parity = success.",
    "level": "Advanced",
    "codeExample": "# Validation Dataset"
  },
  {
    "id": "mv-t3-q22",
    "question": "What if Validation AUC = 0.94 after 200 tuning tries, yet Test AUC crashes to 0.78?",
    "shortAnswer": "Massive `0.16` gap reveals severe Validation overfitting ('Winner's Curse' on small/noisy Val) -> switch to Repeated/Stratified K-Fold CV!",
    "explanation": "Exposes fragile single-Val tuning immediately.",
    "hint": "Switch from 1-Val to K-Fold CV.",
    "level": "Advanced",
    "codeExample": "# Validation Dataset"
  },
  {
    "id": "mv-t3-q23",
    "question": "Why store exact split indices (`or hash of PatientID`) rather than calling non-deterministic unseeded splits mid-project?",
    "shortAnswer": "Re-running splits with different random seeds mid-tuning accidentally leaks previous Test rows into new Train pools!",
    "explanation": "Freezing split membership protects strict longitudinal separation.",
    "hint": "Freeze split IDs cleanly.",
    "level": "Advanced",
    "codeExample": "# Validation Dataset"
  },
  {
    "id": "mv-t3-q24",
    "question": "Can unsupervised clustering (`K-Means`) still benefit from a Validation split?",
    "shortAnswer": "Yes—checking held-out cluster inertia stability / silhouette or downstream validation stability verifies clusters aren't overfitting noise quirks.",
    "explanation": "Guards against unstable random clusters.",
    "hint": "Stability checks apply too.",
    "level": "Advanced",
    "codeExample": "# Validation Dataset"
  },
  {
    "id": "mv-t3-q25",
    "question": "Core 3-Split Summary?",
    "shortAnswer": "Train teaches, Validation chooses, Test judges—never blend the judge with the coach!",
    "explanation": "Fundamental partition hygiene.",
    "hint": "Teach / Choose / Judge.",
    "level": "Advanced",
    "codeExample": "# Validation Dataset"
  }
];
