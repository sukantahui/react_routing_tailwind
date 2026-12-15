/**
 * Topic 17: Worked Example 1: Student performance case study
 * 25 Domain Viva, Exam & Interview Questions
 * Author: Sukanta Hui | Coder & AccoTax | Barrackpore
 */

export const questions = [
  {
    "id": 1,
    "question": "Why seal Batch 2025 BEFORE fitting `StandardScaler` on Batch 2024?",
    "shortAnswer": "Prevents incoming class mean/variance statistics from leaking backward into 5-Fold tuning.",
    "explanation": "Prevents incoming class mean/variance statistics from leaking backward into 5-Fold tuning.",
    "hint": "Strict temporal boundary.",
    "level": "Basic",
    "codeExample": "# Topic 17: Worked Example 1: Student performance case study\n# Key Takeaway Check\nrule_check = \"fit_scaler_on_2024\""
  },
  {
    "id": 2,
    "question": "Why benchmark against `Attendance < 70%` first?",
    "shortAnswer": "Confirms ML Pipeline beats a zero-code SQL advisor rule clearly enough to justify deployment.",
    "explanation": "Confirms ML Pipeline beats a zero-code SQL advisor rule clearly enough to justify deployment.",
    "hint": "Verify real uplift above heuristics.",
    "level": "Basic",
    "codeExample": "# Topic 17: Worked Example 1: Student performance case study\n# Key Takeaway Check\nrule_check = \"rule_floor_f2\""
  },
  {
    "id": 3,
    "question": "Why tune Logistic `L2` regularization cleanly inside CV folds?",
    "shortAnswer": "Each fold normalizes via its own train stats and validates stability across small sample fluctuations.",
    "explanation": "Each fold normalizes via its own train stats and validates stability across small sample fluctuations.",
    "hint": "Avoids CV pipeline leaks.",
    "level": "Basic",
    "codeExample": "# Topic 17: Worked Example 1: Student performance case study\n# Key Takeaway Check\nrule_check = \"fold_pipeline\""
  },
  {
    "id": 4,
    "question": "Why use threshold `0.28` instead of `0.50` in Worked Example 1?",
    "shortAnswer": "Missing failing learners (`FN`) hurts far more than supportive mentor outreach (`FP`), aligning with F2.",
    "explanation": "Missing failing learners (`FN`) hurts far more than supportive mentor outreach (`FP`), aligning with F2.",
    "hint": "Low cutoff fits ~18% base rate.",
    "level": "Basic",
    "codeExample": "# Topic 17: Worked Example 1: Student performance case study\n# Key Takeaway Check\nrule_check = \"tau = 0.28\""
  },
  {
    "id": 5,
    "question": "Why check `w_att < 0, w_lab < 0, w_quiz1 < 0` post-fit?",
    "shortAnswer": "Confirms learned domain monotonicity: higher attendance & lab grades strictly lower risk probability!",
    "explanation": "Confirms learned domain monotonicity: higher attendance & lab grades strictly lower risk probability!",
    "hint": "Sanity weight audit.",
    "level": "Basic",
    "codeExample": "# Topic 17: Worked Example 1: Student performance case study\n# Key Takeaway Check\nrule_check = \"all(w < 0)\""
  },
  {
    "id": 6,
    "question": "Why check `TPR_Rural` vs `TPR_Metro` on Batch 2025 even without Rural inside `X`?",
    "shortAnswer": "Detects unexpected disparities across campus subgroups (`Equal Opportunity Fairness`).",
    "explanation": "Detects unexpected disparities across campus subgroups (`Equal Opportunity Fairness`).",
    "hint": "Verify subgroup recall parity.",
    "level": "Basic",
    "codeExample": "# Topic 17: Worked Example 1: Student performance case study\n# Key Takeaway Check\nrule_check = \"tpr_r vs tpr_m\""
  },
  {
    "id": 7,
    "question": "When should final 100% Pool Refit happen?",
    "shortAnswer": "ONLY AFTER hyperparameters and model family are locked from CV—before predicting on Sealed Batch 2025.",
    "explanation": "ONLY AFTER hyperparameters and model family are locked from CV—before predicting on Sealed Batch 2025.",
    "hint": "Uses full Batch 2024 signal.",
    "level": "Basic",
    "codeExample": "# Topic 17: Worked Example 1: Student performance case study\n# Key Takeaway Check\nrule_check = \"refit_pool -> eval_2025\""
  },
  {
    "id": 8,
    "question": "How would Worked Example 1 emit reasons for a flagged student?",
    "shortAnswer": "Sort `w_j * z_{i,j}` descending to print e.g. `'Primary Risk: Late Week-4 Labs (+1.35)'`.",
    "explanation": "Sort `w_j * z_{i,j}` descending to print e.g. `'Primary Risk: Late Week-4 Labs (+1.35)'`.",
    "hint": "Actionable faculty explanation.",
    "level": "Basic",
    "codeExample": "# Topic 17: Worked Example 1: Student performance case study\n# Key Takeaway Check\nrule_check = \"top_positive_wz\""
  },
  {
    "id": 9,
    "question": "What breaks CV if the same student took 2 courses in Batch 2024?",
    "shortAnswer": "Random 5-fold would split identical student records across Train & Val unless `GroupKFold(Student_ID)` runs!",
    "explanation": "Random 5-fold would split identical student records across Train & Val unless `GroupKFold(Student_ID)` runs!",
    "hint": "Always respect Student_ID grouping.",
    "level": "Intermediate",
    "codeExample": "# Topic 17: Worked Example 1: Student performance case study\n# Key Takeaway Check\nrule_check = \"GroupKFold(student_id)\""
  },
  {
    "id": 10,
    "question": "Why check standard deviation across the 5 folds alongside mean F2?",
    "shortAnswer": "Exposes unstable boundaries sensitive to small batch quirks (`pick simplest stable winner within 1 SE`).",
    "explanation": "Exposes unstable boundaries sensitive to small batch quirks (`pick simplest stable winner within 1 SE`).",
    "hint": "Report mean ± std.",
    "level": "Intermediate",
    "codeExample": "# Topic 17: Worked Example 1: Student performance case study\n# Key Takeaway Check\nrule_check = \"cv_mean ± std\""
  },
  {
    "id": 11,
    "question": "What happens if `Quiz_1` contains 12% missing rows because students missed quiz day?",
    "shortAnswer": "Missing Quiz 1 is informative (`risk signal!`)—impute 0 or mean PLUS add `missed_quiz1=1` indicator!",
    "explanation": "Missing Quiz 1 is informative (`risk signal!`)—impute 0 or mean PLUS add `missed_quiz1=1` indicator!",
    "hint": "Explicit missingness flag.",
    "level": "Intermediate",
    "codeExample": "# Topic 17: Worked Example 1: Student performance case study\n# Key Takeaway Check\nrule_check = \"MissingIndicator\""
  },
  {
    "id": 12,
    "question": "Why track post-mentoring outcomes next semester before trusting Batch 2025 retrain labels?",
    "shortAnswer": "Mentored at-risk learners who subsequently PASS cleanly become `Intervention Confounded` rows in 2026 training!",
    "explanation": "Mentored at-risk learners who subsequently PASS cleanly become `Intervention Confounded` rows in 2026 training!",
    "hint": "Log intervention flag (`was_mentored`) separately.",
    "level": "Intermediate",
    "codeExample": "# Topic 17: Worked Example 1: Student performance case study\n# Key Takeaway Check\nrule_check = \"log_treatment_flag\""
  },
  {
    "id": 13,
    "question": "Why verify latency SLA isn't broken?",
    "shortAnswer": "Batch Monday-morning CSV scoring over 2,000 students finishes in `<20ms` using Logistic Regression.",
    "explanation": "Batch Monday-morning CSV scoring over 2,000 students finishes in `<20ms` using Logistic Regression.",
    "hint": "Clean lightweight inference.",
    "level": "Intermediate",
    "codeExample": "# Topic 17: Worked Example 1: Student performance case study\n# Key Takeaway Check\nrule_check = \"batch_20ms\""
  },
  {
    "id": 14,
    "question": "Could a Depth-1 Decision Stump match Logistic here?",
    "shortAnswer": "Usually loses precision across combined triggers (`moderate attendance + missed labs`), as seen in the CV comparison.",
    "explanation": "Usually loses precision across combined triggers (`moderate attendance + missed labs`), as seen in the CV comparison.",
    "hint": "Smooth linear sum blends partial risks cleanly.",
    "level": "Intermediate",
    "codeExample": "# Topic 17: Worked Example 1: Student performance case study\n# Key Takeaway Check\nrule_check = \"additive_risk\""
  },
  {
    "id": 15,
    "question": "What privacy safeguard protects mentor dashboards?",
    "shortAnswer": "Display only course-enrolled learners cleanly to assigned faculty; mask medical/personal notes.",
    "explanation": "Display only course-enrolled learners cleanly to assigned faculty; mask medical/personal notes.",
    "hint": "Minimal access permissions.",
    "level": "Intermediate",
    "codeExample": "# Topic 17: Worked Example 1: Student performance case study\n# Key Takeaway Check\nrule_check = \"rbac_mentor\""
  },
  {
    "id": 16,
    "question": "Why avoid predicting GPA down to 2 decimal places when mentors solely need triage alerts?",
    "shortAnswer": "Binary risk + advisor triage matches the concrete institutional decision (`counseling allocation`) directly.",
    "explanation": "Binary risk + advisor triage matches the concrete institutional decision (`counseling allocation`) directly.",
    "hint": "Decision-aligned framing.",
    "level": "Intermediate",
    "codeExample": "# Topic 17: Worked Example 1: Student performance case study\n# Key Takeaway Check\nrule_check = \"triage_alignment\""
  },
  {
    "id": 17,
    "question": "How can instructors track threshold drift next year?",
    "shortAnswer": "Check Cohort Week-4 `Attendance / Quiz1` PSI before finals and watch rolling calibration!",
    "explanation": "Check Cohort Week-4 `Attendance / Quiz1` PSI before finals and watch rolling calibration!",
    "hint": "Early covariate PSI watch.",
    "level": "Intermediate",
    "codeExample": "# Topic 17: Worked Example 1: Student performance case study\n# Key Takeaway Check\nrule_check = \"week4_psi\""
  },
  {
    "id": 18,
    "question": "Why save BOTH `mu, sd` AND `(w, b)` inside one bundle?",
    "shortAnswer": "Serving raw new student metrics with stale unscaled parameters crashes risk predictions completely!",
    "explanation": "Serving raw new student metrics with stale unscaled parameters crashes risk predictions completely!",
    "hint": "Atomic bundle save.",
    "level": "Advanced",
    "codeExample": "# Topic 17: Worked Example 1: Student performance case study\n# Key Takeaway Check\nrule_check = \"bundle(mu, sd, w, b)\""
  },
  {
    "id": 19,
    "question": "Why inspect the False Negatives on Batch 2025 post-hoc?",
    "shortAnswer": "Learns new failure modes (`e.g. abrupt Week-8 drop`) to inform next semester's Week-8 check-in checkpoint.",
    "explanation": "Learns new failure modes (`e.g. abrupt Week-8 drop`) to inform next semester's Week-8 check-in checkpoint.",
    "hint": "Error analysis guides v2 features.",
    "level": "Advanced",
    "codeExample": "# Topic 17: Worked Example 1: Student performance case study\n# Key Takeaway Check\nrule_check = \"inspect_fn\""
  },
  {
    "id": 20,
    "question": "How many times may Sealed Batch 2025 run during tuning?",
    "shortAnswer": "EXACTLY ONCE at final certification—never loop back to adjust `tau` after peeking at Batch 2025!",
    "explanation": "EXACTLY ONCE at final certification—never loop back to adjust `tau` after peeking at Batch 2025!",
    "hint": "Zero test overfitting.",
    "level": "Advanced",
    "codeExample": "# Topic 17: Worked Example 1: Student performance case study\n# Key Takeaway Check\nrule_check = \"certify_once\""
  },
  {
    "id": 21,
    "question": "Why report Precision beside Recall on flagged alerts?",
    "shortAnswer": "Ensures mentors don't drown in 60% false-alarm check-ins (`Alert Fatigue`).",
    "explanation": "Ensures mentors don't drown in 60% false-alarm check-ins (`Alert Fatigue`).",
    "hint": "Watch PPV vs Capacity.",
    "level": "Advanced",
    "codeExample": "# Topic 17: Worked Example 1: Student performance case study\n# Key Takeaway Check\nrule_check = \"prec_and_rec\""
  },
  {
    "id": 22,
    "question": "What makes Week-4 behavioral logs ethically superior to admission test/income predictors?",
    "shortAnswer": "Measures actionable current effort modifiable via coaching rather than static past background.",
    "explanation": "Measures actionable current effort modifiable via coaching rather than static past background.",
    "hint": "Preserves student agency.",
    "level": "Advanced",
    "codeExample": "# Topic 17: Worked Example 1: Student performance case study\n# Key Takeaway Check\nrule_check = \"modifiable_signals\""
  },
  {
    "id": 23,
    "question": "Why check Brier calibration before grouping risk into `'High / Medium / Low'` bands?",
    "shortAnswer": "Accurate buckets let coordinators rank triage intensity truthfully.",
    "explanation": "Accurate buckets let coordinators rank triage intensity truthfully.",
    "hint": "Inspect reliability curve.",
    "level": "Advanced",
    "codeExample": "# Topic 17: Worked Example 1: Student performance case study\n# Key Takeaway Check\nrule_check = \"brier_check\""
  },
  {
    "id": 24,
    "question": "Why compare `5-Fold Stratified` vs `Unstratified` when failure prevalence sits at 18%?",
    "shortAnswer": "Stratified maintains stable 18% positive count across every fold so F2 variance stays low.",
    "explanation": "Stratified maintains stable 18% positive count across every fold so F2 variance stays low.",
    "hint": "Use StratifiedKFold cleanly.",
    "level": "Advanced",
    "codeExample": "# Topic 17: Worked Example 1: Student performance case study\n# Key Takeaway Check\nrule_check = \"StratifiedKFold\""
  },
  {
    "id": 25,
    "question": "Summarize Worked Example 1's end-to-end discipline:",
    "shortAnswer": "Seal Batch 2025 -> Rule Baseline -> 5-Fold Scaled CV -> Lower F2 Cutoff -> Refit -> Single Test + Subgroup Check.",
    "explanation": "Seal Batch 2025 -> Rule Baseline -> 5-Fold Scaled CV -> Lower F2 Cutoff -> Refit -> Single Test + Subgroup Check.",
    "hint": "Clean educational ML blueprint.",
    "level": "Advanced",
    "codeExample": "# Topic 17: Worked Example 1: Student performance case study\n# Key Takeaway Check\nrule_check = \"blueprint_case1\""
  }
];

export default questions;
