export const questions = [
  {
    "id": "ou-t3-q1",
    "question": "State ALL THREE metrics/signs characterizing Good Generalization simultaneously.",
    "shortAnswer": "1) High unseen score well above trivial baseline (`near Bayes limit`); 2) Narrow Train-to-Test gap; 3) Small fold-to-fold CV `± Std`.",
    "explanation": "Guards against mistaking either overfit or underfit parity for success.",
    "hint": "Strong + Close + Stable.",
    "level": "Basic",
    "codeExample": "# Good Generalization"
  },
  {
    "id": "ou-t3-q2",
    "question": "Define the **Bayes Optimal Error Rate** cleanly.",
    "shortAnswer": "Theoretical minimum possible error rate achievable by any classifier knowing true conditional probabilities `P(y | x)`—due to irreducible label overlap/noise.",
    "explanation": "Sets realistic ceiling so teams don't chase 100% endlessly.",
    "hint": "Theoretical floor limit.",
    "level": "Basic",
    "codeExample": "# Good Generalization"
  },
  {
    "id": "ou-t3-q3",
    "question": "Why does `Model (Train 90%, Test 89%)` beat `Model (Train 100%, Test 76%)` decisively for production?",
    "shortAnswer": "Real business revenue comes purely from unseen future inputs (`89% >> 76%`), plus stable calibrated probabilities!",
    "explanation": "Train perfection brings zero production profit.",
    "hint": "Unseen score rules production.",
    "level": "Basic",
    "codeExample": "# Good Generalization"
  },
  {
    "id": "ou-t3-q4",
    "question": "Why prefer a broad flat peak (`alpha in [0.2, 0.5, 1.0]` all scoring ~88%) over a spiky isolated optimum (`gamma=47` scoring 89% while `45` drops to 74%)?",
    "shortAnswer": "Broad flat peaks resist small distribution shifts robustly; sharp spikes signal fragile overfitting to specific fold splits!",
    "explanation": "Robustness check over hyperparameter neighborhoods.",
    "hint": "Flat peaks travel safely.",
    "level": "Basic",
    "codeExample": "# Good Generalization"
  },
  {
    "id": "ou-t3-q5",
    "question": "Look at `Topic 3 Lab`: why did `Quadratic Balanced` achieve LOWER `Test Brier Loss` (`better calibration`) than `Deg 8 Unreg`?",
    "shortAnswer": "Unregularized `Deg 8` makes extreme overconfident wrong guesses on overlapping boundary edges (`hurting squared probability error!`), while `Deg 2` outputs honest Bayes probabilities.",
    "explanation": "Calibration directly reflects true distributional generalization.",
    "hint": "Honest confidence.",
    "level": "Basic",
    "codeExample": "# Good Generalization"
  },
  {
    "id": "ou-t3-q6",
    "question": "How does `Data Quality` (`clean labels, zero missing leaks, representative sampling`) accelerate Good Generalization?",
    "shortAnswer": "Lower label noise raises the Bayes accuracy ceiling itself and keeps fitted weights clean!",
    "explanation": "Better data beats clever model gymnastics consistently.",
    "hint": "Clean data raises ceiling.",
    "level": "Basic",
    "codeExample": "# Good Generalization"
  },
  {
    "id": "ou-t3-q7",
    "question": "When checking **Calibration Curves (`calibration_display`)**, what characterizes a well-generalized model?",
    "shortAnswer": "Predicted probability bins align cleanly along the `y = x` diagonal (`predicted 70% matches ~70% empirical positives`).",
    "explanation": "Essential whenever probabilities multiply financial payouts!",
    "hint": "Hugs `y = x` diagonal.",
    "level": "Basic",
    "codeExample": "# Good Generalization"
  },
  {
    "id": "ou-t3-q8",
    "question": "Can an ensemble of slightly different models (`Logistic + Random Forest`) exhibit better generalization than either alone?",
    "shortAnswer": "Yes—averaging diverse model errors reduces residual variance while canceling single-family inductive bias blind spots cleanly!",
    "explanation": "Core justification for blended ensembles.",
    "hint": "Error diversity improves blend.",
    "level": "Basic",
    "codeExample": "# Good Generalization"
  },
  {
    "id": "ou-t3-q9",
    "question": "Why keep an **Out-Of-Time (`OOT`)** slice when validating Good Generalization on customer churn?",
    "shortAnswer": "Proves generalization holds NOT only across static random draws, but also forward across temporal behavioral drift!",
    "explanation": "Industrial production robustness check.",
    "hint": "Test forward across months.",
    "level": "Intermediate",
    "codeExample": "# Good Generalization"
  },
  {
    "id": "ou-t3-q10",
    "question": "How does `Min_Samples_Leaf` contribute to Good Generalization in CART trees?",
    "shortAnswer": "Forces every terminal leaf to summarize a statistically reliable cohort (`e.g. >= 15 rows`) rather than chasing noisy outliers.",
    "explanation": "Ensures smooth leaf frequency estimates.",
    "hint": "Protects leaf probability estimates.",
    "level": "Intermediate",
    "codeExample": "# Good Generalization"
  },
  {
    "id": "ou-t3-q11",
    "question": "Why does `Cross-Validation` tell us more about Good Generalization than one holdout?",
    "shortAnswer": "Demonstrates that high parity holds consistently across **every rotated cohort**, rather than riding one lucky validation draw.",
    "explanation": "Exposes hidden fold weaknesses early.",
    "hint": "Tests all cohorts uniformly.",
    "level": "Intermediate",
    "codeExample": "# Good Generalization"
  },
  {
    "id": "ou-t3-q12",
    "question": "If Bayes Limit on a noisy stock direction task is `55%`, can a model scoring `Train 56%, Test 54.5%` represent good modeling?",
    "shortAnswer": "Statistically YES (`approaching Bayes ceiling cleanly without overfitting!`)—even though domain profitability depends on risk sizing, not ML wizardry.",
    "explanation": "Respect signal-to-noise limits honestly.",
    "hint": "Know true problem SNR.",
    "level": "Intermediate",
    "codeExample": "# Good Generalization"
  },
  {
    "id": "ou-t3-q13",
    "question": "How does **Domain Invariance (`e.g. Unit normalization, Drop Branch_ID`)** improve future generalization?",
    "shortAnswer": "Strips arbitrary IDs/administrative proxies so rules rely strictly on durable causal/structural signals.",
    "explanation": "Generalizes cleanly across unseen branches/cities.",
    "hint": "Rely on durable predictors.",
    "level": "Intermediate",
    "codeExample": "# Good Generalization"
  },
  {
    "id": "ou-t3-q14",
    "question": "Does achieving Good Generalization guarantee zero maintenance after launch?",
    "shortAnswer": "No—external world shift (`inflation, competitor pricing, app redesigns`) causes **Concept Drift**, demanding ongoing accuracy telemetry & scheduled retraining.",
    "explanation": "Static snapshot requires live monitoring.",
    "hint": "Drift erodes static models.",
    "level": "Intermediate",
    "codeExample": "# Good Generalization"
  },
  {
    "id": "ou-t3-q15",
    "question": "How does **Occam's Razor** connect directly to Good Generalization?",
    "shortAnswer": "Restricting hypothesis richness down to the minimum effective capacity matching true pattern dramatically narrows worst-case unseen error bounds.",
    "explanation": "Lean models survive distribution noise best.",
    "hint": "Lean capacity travels best.",
    "level": "Intermediate",
    "codeExample": "# Good Generalization"
  },
  {
    "id": "ou-t3-q16",
    "question": "Notice: what mistake happens when tuning stops ONLY after Training Accuracy hits a target?",
    "shortAnswer": "Forces algorithms deep into the Variance cliff (`missing the Sweet Spot by jumping past it!`).",
    "explanation": "Monitor Validation peak, never Train ceiling.",
    "hint": "Stop tuning at Val peak.",
    "level": "Intermediate",
    "codeExample": "# Good Generalization"
  },
  {
    "id": "ou-t3-q17",
    "question": "What makes **Stratified Sampling** important when proving Good Generalization on `3%` rare events?",
    "shortAnswer": "Verifies that generalization holds cleanly on minority positive Recall/PR-AUC across splits rather than merely riding `97%` negative accuracy.",
    "explanation": "Check per-class metrics (`Precision, Recall, F1`).",
    "hint": "Audit minority generalization.",
    "level": "Intermediate",
    "codeExample": "# Good Generalization"
  },
  {
    "id": "ou-t3-q18",
    "question": "Why audit **Error Slice Subgroups** (`e.g. rural vs urban, old vs young`) before declaring Good Generalization?",
    "shortAnswer": "Aggregate `89%` accuracy could hide `94%` on urban users and `58%` failure on rural users—subgroup checks guarantee equitable robustness!",
    "explanation": "Fairness & slice diagnostics matter in deployment.",
    "hint": "Check worst subgroup slice.",
    "level": "Intermediate",
    "codeExample": "# Good Generalization"
  },
  {
    "id": "ou-t3-q19",
    "question": "Compare two valid generalized trees: Tree 1 (`CV 88.2%, 6 leaves`), Tree 2 (`CV 88.4%, 38 leaves`). Which generalizes safer long-term?",
    "shortAnswer": "**Tree 1 (`6 leaves`)**—statistically tied CV accuracy with `6x` sparser rule complexity and huge average sample count per leaf!",
    "explanation": "Compact rules resist shift far better.",
    "hint": "Higher sample support per rule.",
    "level": "Advanced",
    "codeExample": "# Good Generalization"
  },
  {
    "id": "ou-t3-q20",
    "question": "Why is **Pipeline Reproducibility (`seed + preprocessing frozen together`)** part of Good Generalization?",
    "shortAnswer": "Silent mismatches between development transforms (`median`, `OHE categories`) and production scoring break unseen performance instantly!",
    "explanation": "Serialize `Imputer + Encoder + Model` atomically.",
    "hint": "Freeze full pipeline.",
    "level": "Advanced",
    "codeExample": "# Good Generalization"
  },
  {
    "id": "ou-t3-q21",
    "question": "When tuning Deep Nets cleanly toward Good Generalization, what triad replaces tree pruning?",
    "shortAnswer": "**Weight Decay (`L2`), Dropout, Data Augmentation, and Validation Early Stopping**.",
    "explanation": "Standard neural regularization suite.",
    "hint": "Decay + Dropout + Augment + Stop.",
    "level": "Advanced",
    "codeExample": "# Good Generalization"
  },
  {
    "id": "ou-t3-q22",
    "question": "If a single variable (`Income`) covers `[10k..200k]` in Train and `[300k..800k]` in a wealthy unseen segment, which model family extrapolates better (`vs clamping flat`)?",
    "shortAnswer": "Smooth parametric linear/additive models extrapolate monotonic slope trends (`if true relationship continues linear`), whereas Trees clamp completely flat at training leaf edge!",
    "explanation": "Match model inductive bias to extrapolation expectations.",
    "hint": "Trees clamp flat outside domain.",
    "level": "Advanced",
    "codeExample": "# Good Generalization"
  },
  {
    "id": "ou-t3-q23",
    "question": "How can **Negative-Control Shuffled-Label Testing** build confidence in Good Generalization?",
    "shortAnswer": "Scrambling `y` drops your clean pipeline right down to `~baseline chance`—proving the `89%` generalization came 100% from real predictive signal, zero leakage!",
    "explanation": "Proves authenticity of strong results.",
    "hint": "Zero leakage confirmed.",
    "level": "Advanced",
    "codeExample": "# Good Generalization"
  },
  {
    "id": "ou-t3-q24",
    "question": "What tells you a `Learning Curve` reached healthy Good Generalization?",
    "shortAnswer": "Training and Validation curves converged tightly at a strong accuracy ceiling (`close to Bayes optimal`).",
    "explanation": "High converged parity.",
    "hint": "Tight high convergence.",
    "level": "Advanced",
    "codeExample": "# Good Generalization"
  },
  {
    "id": "ou-t3-q25",
    "question": "Unified takeaway for Good Generalization?",
    "shortAnswer": "Capture true underlying pattern near Bayes limit using lean regularized models validated cleanly across unseen folds, slices, and time!",
    "explanation": "North star of applied ML.",
    "hint": "Simple, calibrated, leak-free truth.",
    "level": "Advanced",
    "codeExample": "# Good Generalization"
  }
];
