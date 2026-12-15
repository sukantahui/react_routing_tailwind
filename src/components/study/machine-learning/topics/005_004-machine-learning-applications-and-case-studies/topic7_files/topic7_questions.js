/**
 * Topic 7: Student performance prediction
 * 25 Domain Viva, Exam & Interview Questions
 * Author: Sukanta Hui | Coder & AccoTax | Barrackpore
 */

export const questions = [
  {
    "id": 1,
    "question": "Why frame student risk with Recall@K or F2 rather than plain Accuracy?",
    "shortAnswer": "Advisors have limited mentoring hours and missing a failing learner costs far more than an extra mentor check-in.",
    "explanation": "Advisors have limited mentoring hours and missing a failing learner costs far more than an extra mentor check-in.",
    "hint": "Prioritize top risk scores cleanly.",
    "level": "Basic",
    "codeExample": "# Topic 7: Student performance prediction\n# Key Takeaway Check\nrule_check = \"Recall@K / F2\""
  },
  {
    "id": 2,
    "question": "What are formative vs summative signals?",
    "shortAnswer": "Formative = early low-stakes weekly quizzes & lab uploads; Summative = final end-semester exams.",
    "explanation": "Formative = early low-stakes weekly quizzes & lab uploads; Summative = final end-semester exams.",
    "hint": "Only pre-cutoff formative data works early.",
    "level": "Basic",
    "codeExample": "# Topic 7: Student performance prediction\n# Key Takeaway Check\nrule_check = \"week <= 4\""
  },
  {
    "id": 3,
    "question": "Why standardize internal marks per instructor section?",
    "shortAnswer": "Accounts for strict vs generous grading rubrics across parallel sections.",
    "explanation": "Accounts for strict vs generous grading rubrics across parallel sections.",
    "hint": "Within-section Z-score.",
    "level": "Basic",
    "codeExample": "# Topic 7: Student performance prediction\n# Key Takeaway Check\nrule_check = \"(x - mu_sec)/sd_sec\""
  },
  {
    "id": 4,
    "question": "Why forbid demographic proxies like caste/ZIP in dropout scores?",
    "shortAnswer": "Introduces historical bias and creates self-fulfilling lowered expectations.",
    "explanation": "Introduces historical bias and creates self-fulfilling lowered expectations.",
    "hint": "Stick strictly to study behavior.",
    "level": "Basic",
    "codeExample": "# Topic 7: Student performance prediction\n# Key Takeaway Check\nrule_check = \"drop_demographics\""
  },
  {
    "id": 5,
    "question": "When does Regression MAE beat R-squared in student grade forecasting?",
    "shortAnswer": "Educators grasp `±4.8 marks error` directly better than dimensionless variance explained.",
    "explanation": "Educators grasp `±4.8 marks error` directly better than dimensionless variance explained.",
    "hint": "Report MAE + RMSE in marks.",
    "level": "Basic",
    "codeExample": "# Topic 7: Student performance prediction\n# Key Takeaway Check\nrule_check = \"mean|y - yhat|\""
  },
  {
    "id": 6,
    "question": "Why is Student_ID Group splitting crucial on multi-course tables?",
    "shortAnswer": "Same learner sits in Math & CS rows simultaneously, leaking baseline GPA across random splits.",
    "explanation": "Same learner sits in Math & CS rows simultaneously, leaking baseline GPA across random splits.",
    "hint": "Use GroupKFold(Student_ID).",
    "level": "Basic",
    "codeExample": "# Topic 7: Student performance prediction\n# Key Takeaway Check\nrule_check = \"groups=student_id\""
  },
  {
    "id": 7,
    "question": "What is a deadline buffer feature?",
    "shortAnswer": "Time interval between student LMS submission and assignment due timestamp.",
    "explanation": "Time interval between student LMS submission and assignment due timestamp.",
    "hint": "Late shifts signal struggle early.",
    "level": "Basic",
    "codeExample": "# Topic 7: Student performance prediction\n# Key Takeaway Check\nrule_check = \"due_ts - submit_ts\""
  },
  {
    "id": 8,
    "question": "Why test on next academic year (`Batch 2025`)?",
    "shortAnswer": "Curriculum shifts, textbook edits, or remote policy changes alter correlations yearly.",
    "explanation": "Curriculum shifts, textbook edits, or remote policy changes alter correlations yearly.",
    "hint": "Temporal out-of-batch test.",
    "level": "Basic",
    "codeExample": "# Topic 7: Student performance prediction\n# Key Takeaway Check\nrule_check = \"train<2025 -> test==2025\""
  },
  {
    "id": 9,
    "question": "What happens if remedial-session attendance enters model inputs?",
    "shortAnswer": "Target leak—remedial classes occurred strictly because weak status was already flagged!",
    "explanation": "Target leak—remedial classes occurred strictly because weak status was already flagged!",
    "hint": "Strip post-flag intervention logs.",
    "level": "Intermediate",
    "codeExample": "# Topic 7: Student performance prediction\n# Key Takeaway Check\nrule_check = \"no_remedial_flags\""
  },
  {
    "id": 10,
    "question": "How can Ridge Regression show actionable faculty advice?",
    "shortAnswer": "Positive weights clearly explain `Attendance <70% cuts expected marks by -9.2`.",
    "explanation": "Positive weights clearly explain `Attendance <70% cuts expected marks by -9.2`.",
    "hint": "Linear clarity aids teacher trust.",
    "level": "Intermediate",
    "codeExample": "# Topic 7: Student performance prediction\n# Key Takeaway Check\nrule_check = \"beta_j * (x_j - target)\""
  },
  {
    "id": 11,
    "question": "Why use safety margin (`Pred < 58` for passing `55`) during triage?",
    "shortAnswer": "Accounts for regression estimation uncertainty (`±5 marks RMSE`) cleanly.",
    "explanation": "Accounts for regression estimation uncertainty (`±5 marks RMSE`) cleanly.",
    "hint": "Catches borderline at-risk students.",
    "level": "Intermediate",
    "codeExample": "# Topic 7: Student performance prediction\n# Key Takeaway Check\nrule_check = \"cutoff = pass + buffer\""
  },
  {
    "id": 12,
    "question": "What missingness pattern appears in LMS clickstreams?",
    "shortAnswer": "Zero LMS logins over 10 days often records as `NaN` join mismatch—treat as `0` active days, not global median!",
    "explanation": "Zero LMS logins over 10 days often records as `NaN` join mismatch—treat as `0` active days, not global median!",
    "hint": "Impute zero engagement accurately.",
    "level": "Intermediate",
    "codeExample": "# Topic 7: Student performance prediction\n# Key Takeaway Check\nrule_check = \"fillna(0)_engagement\""
  },
  {
    "id": 13,
    "question": "Why compare ML alerts against simple rule `Attendance < 75%`?",
    "shortAnswer": "Complex models must demonstrate clear Recall@K improvement beyond existing college triggers.",
    "explanation": "Complex models must demonstrate clear Recall@K improvement beyond existing college triggers.",
    "hint": "Establish simple rule floor.",
    "level": "Intermediate",
    "codeExample": "# Topic 7: Student performance prediction\n# Key Takeaway Check\nrule_check = \"baseline_att_75\""
  },
  {
    "id": 14,
    "question": "Can clustering (`K-Means`) group student study styles helpfully?",
    "shortAnswer": "Yes! Separating `'Steady Crammers'`, `'Early Achievers'`, and `'Silent Drifters'` tailors study tips without penalizing anyone.",
    "explanation": "Yes! Separating `'Steady Crammers'`, `'Early Achievers'`, and `'Silent Drifters'` tailors study tips without penalizing anyone.",
    "hint": "Supportive persona discovery.",
    "level": "Intermediate",
    "codeExample": "# Topic 7: Student performance prediction\n# Key Takeaway Check\nrule_check = \"kmeans_study_habits\""
  },
  {
    "id": 15,
    "question": "Why audit class imbalance when fail rate is 10%?",
    "shortAnswer": "Dummy 'All Pass' gets 90% accuracy cleanly while helping zero failing students.",
    "explanation": "Dummy 'All Pass' gets 90% accuracy cleanly while helping zero failing students.",
    "hint": "Check minority PR-AUC & F2.",
    "level": "Intermediate",
    "codeExample": "# Topic 7: Student performance prediction\n# Key Takeaway Check\nrule_check = \"pr_auc + f2\""
  },
  {
    "id": 16,
    "question": "How should predicted probabilities calibrate over semesters?",
    "shortAnswer": "Verify Brier / calibration curve so `60% risk` reflects true historical outcomes.",
    "explanation": "Verify Brier / calibration curve so `60% risk` reflects true historical outcomes.",
    "hint": "Platt scaling on validation batch.",
    "level": "Intermediate",
    "codeExample": "# Topic 7: Student performance prediction\n# Key Takeaway Check\nrule_check = \"brier_score\""
  },
  {
    "id": 17,
    "question": "What privacy protection governs academic records?",
    "shortAnswer": "De-identify student names/IDs during modeling; restrict mentor dashboard access by course roster.",
    "explanation": "De-identify student names/IDs during modeling; restrict mentor dashboard access by course roster.",
    "hint": "Role-based minimal visibility.",
    "level": "Intermediate",
    "codeExample": "# Topic 7: Student performance prediction\n# Key Takeaway Check\nrule_check = \"rbac_anonymize\""
  },
  {
    "id": 18,
    "question": "Why inspect residual errors across first-generation vs continuing-gen learners?",
    "shortAnswer": "Checks whether model systematic errors harm unfamiliar incoming cohorts unfairly.",
    "explanation": "Checks whether model systematic errors harm unfamiliar incoming cohorts unfairly.",
    "hint": "Audit subgroup error parity.",
    "level": "Advanced",
    "codeExample": "# Topic 7: Student performance prediction\n# Key Takeaway Check\nrule_check = \"subgroup_mae\""
  },
  {
    "id": 19,
    "question": "Why track 4-week moving Quiz trend (`Quiz_3 - Quiz_1`)?",
    "shortAnswer": "Distinguishes improving slow starters from rapidly burning-out early peaks.",
    "explanation": "Distinguishes improving slow starters from rapidly burning-out early peaks.",
    "hint": "Slope captures trajectory direction.",
    "level": "Advanced",
    "codeExample": "# Topic 7: Student performance prediction\n# Key Takeaway Check\nrule_check = \"delta_quiz\""
  },
  {
    "id": 20,
    "question": "What breaks NLP automated essay grading unfairly?",
    "shortAnswer": "Length bias (`long rambling answers score higher`) and vocabulary skew against regional dialect fluency.",
    "explanation": "Length bias (`long rambling answers score higher`) and vocabulary skew against regional dialect fluency.",
    "hint": "Audit rubric alignment & human verify.",
    "level": "Advanced",
    "codeExample": "# Topic 7: Student performance prediction\n# Key Takeaway Check\nrule_check = \"human_review_essays\""
  },
  {
    "id": 21,
    "question": "When should institution dashboards hide raw numeric ranks from students?",
    "shortAnswer": "Showing bottom-10% alarm badges directly to peers induces anxiety without mentor framing.",
    "explanation": "Showing bottom-10% alarm badges directly to peers induces anxiety without mentor framing.",
    "hint": "Route alerts privately via mentors.",
    "level": "Advanced",
    "codeExample": "# Topic 7: Student performance prediction\n# Key Takeaway Check\nrule_check = \"advisor_portal_only\""
  },
  {
    "id": 22,
    "question": "How does multicollinearity (`Total_Marks ~ Quiz1 + Quiz2 + QuizAvg`) affect OLS beta weights?",
    "shortAnswer": "Inflates variance flipping signs arbitrarily unless redundant totals drop or Ridge `L2` stabilizes weights.",
    "explanation": "Inflates variance flipping signs arbitrarily unless redundant totals drop or Ridge `L2` stabilizes weights.",
    "hint": "Apply Ridge or non-redundant slices.",
    "level": "Advanced",
    "codeExample": "# Topic 7: Student performance prediction\n# Key Takeaway Check\nrule_check = \"Ridge_L2\""
  },
  {
    "id": 23,
    "question": "Why log historical intervention outcomes cleanly?",
    "shortAnswer": "Future retrains need tags showing which at-risk learners received bridge tutoring (`treatment confounding`)!",
    "explanation": "Future retrains need tags showing which at-risk learners received bridge tutoring (`treatment confounding`)!",
    "hint": "Track mentored flag carefully.",
    "level": "Advanced",
    "codeExample": "# Topic 7: Student performance prediction\n# Key Takeaway Check\nrule_check = \"log_intervention_A_B\""
  },
  {
    "id": 24,
    "question": "What KPI measures true EdTech success at semester end?",
    "shortAnswer": "Net cohort pass-rate improvement in mentored treatment vs historical/control baseline.",
    "explanation": "Net cohort pass-rate improvement in mentored treatment vs historical/control baseline.",
    "hint": "Real student graduation outcomes.",
    "level": "Advanced",
    "codeExample": "# Topic 7: Student performance prediction\n# Key Takeaway Check\nrule_check = \"retention_lift\""
  },
  {
    "id": 25,
    "question": "Summarize Student Performance ML cleanly:",
    "shortAnswer": "Early Week-4 formative behaviors + Section standardization + Batch holdout + Empowering mentoring.",
    "explanation": "Early Week-4 formative behaviors + Section standardization + Batch holdout + Empowering mentoring.",
    "hint": "Predict early to help kindly.",
    "level": "Advanced",
    "codeExample": "# Topic 7: Student performance prediction\n# Key Takeaway Check\nrule_check = \"early_habits + support\""
  }
];

export default questions;
