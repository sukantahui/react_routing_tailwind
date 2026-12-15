/**
 * Topic 16: Example Project 2: Student Performance Prediction
 * 25 Mini Project Viva, Defense & Interview Questions
 * Author: Sukanta Hui | Coder & AccoTax | Barrackpore
 */

export const questions = [
  {
    "id": 1,
    "question": "Why did `tau = 0.28` vastly improve F2-Score over default `0.50` on Batch 2025?",
    "shortAnswer": "At ~20% failure prevalence, 0.50 cuts too conservatively (`misses struggling learners`); lowering cutoff aligns directly with supportive advising.",
    "explanation": "At ~20% failure prevalence, 0.50 cuts too conservatively (`misses struggling learners`); lowering cutoff aligns directly with supportive advising.",
    "hint": "Match cutoff to base rate & cost.",
    "level": "Basic",
    "codeExample": "# Topic 16: Example Project 2: Student Performance Prediction\n# Key Takeaway Check\nrule_check = \"tau_0.28_for_f2\""
  },
  {
    "id": 2,
    "question": "Why check `assert np.all(w < 0)` immediately post-training in Project 2?",
    "shortAnswer": "Verifies all three academic inputs (`Attendance, Labs, Quiz`) lower failure odds cleanly rather than suffering leaked sign inversion.",
    "explanation": "Verifies all three academic inputs (`Attendance, Labs, Quiz`) lower failure odds cleanly rather than suffering leaked sign inversion.",
    "hint": "Monotonic polarity sanity.",
    "level": "Basic",
    "codeExample": "# Topic 16: Example Project 2: Student Performance Prediction\n# Key Takeaway Check\nrule_check = \"verify_negative_w\""
  },
  {
    "id": 3,
    "question": "Why strip demographics (`Rural/Metro` status) from training inputs YET still check Rural vs Metro TPR at evaluation?",
    "shortAnswer": "Protected identity never predicts student capability, yet checking post-hoc parity guarantees rural learners aren't underserved!",
    "explanation": "Protected identity never predicts student capability, yet checking post-hoc parity guarantees rural learners aren't underserved!",
    "hint": "Audit without profiling.",
    "level": "Basic",
    "codeExample": "# Topic 16: Example Project 2: Student Performance Prediction\n# Key Takeaway Check\nrule_check = \"audit_without_feature\""
  },
  {
    "id": 4,
    "question": "Why use `section-normalized Quiz1 Z-scores` (`quiz1_z`) across classes?",
    "shortAnswer": "Eliminates harsh vs generous grading curve variations across distinct teaching assistants.",
    "explanation": "Eliminates harsh vs generous grading curve variations across distinct teaching assistants.",
    "hint": "Within-section standardization.",
    "level": "Basic",
    "codeExample": "# Topic 16: Example Project 2: Student Performance Prediction\n# Key Takeaway Check\nrule_check = \"z_within_section\""
  },
  {
    "id": 5,
    "question": "What breaks if a Batch 2024 student retaking two courses slips across Train & Validation folds?",
    "shortAnswer": "Leaks personal attendance/work habits unless enforced via `GroupKFold(Student_ID)`.",
    "explanation": "Leaks personal attendance/work habits unless enforced via `GroupKFold(Student_ID)`.",
    "hint": "Group splits protect validity.",
    "level": "Basic",
    "codeExample": "# Topic 16: Example Project 2: Student Performance Prediction\n# Key Takeaway Check\nrule_check = \"GroupKFold(Student_ID)\""
  },
  {
    "id": 6,
    "question": "Why compute **`Top-30 Advisor Recall`** alongside F2?",
    "shortAnswer": "Translates abstract classification quality directly into finite human mentor office hours weekly.",
    "explanation": "Translates abstract classification quality directly into finite human mentor office hours weekly.",
    "hint": "Matches real staffing ceiling.",
    "level": "Basic",
    "codeExample": "# Topic 16: Example Project 2: Student Performance Prediction\n# Key Takeaway Check\nrule_check = \"recall_top_30\""
  },
  {
    "id": 7,
    "question": "What causes `Intervention Confounding` in Batch 2026 training if Batch 2025 mentored cohorts aren't tagged?",
    "shortAnswer": "Mentored struggling learners who recovered cleanly look like low-risk passes unless `was_mentored` flag logs the treatment!",
    "explanation": "Mentored struggling learners who recovered cleanly look like low-risk passes unless `was_mentored` flag logs the treatment!",
    "hint": "Log intervention treatment flags.",
    "level": "Basic",
    "codeExample": "# Topic 16: Example Project 2: Student Performance Prediction\n# Key Takeaway Check\nrule_check = \"log_mentor_treatment\""
  },
  {
    "id": 8,
    "question": "How would you frame individual advisor messages cleanly using Project 2 outputs?",
    "shortAnswer": "Rank negative `w_j * z_j` push drivers to output `'Recommended check-in: 2 missed Week-3 labs & low attendance'`.",
    "explanation": "Rank negative `w_j * z_j` push drivers to output `'Recommended check-in: 2 missed Week-3 labs & low attendance'`.",
    "hint": "Constructive concrete triggers.",
    "level": "Basic",
    "codeExample": "# Topic 16: Example Project 2: Student Performance Prediction\n# Key Takeaway Check\nrule_check = \"advisor_reason_strings\""
  },
  {
    "id": 9,
    "question": "Why avoid displaying bottom-risk numeric probabilities publicly inside student portals?",
    "shortAnswer": "Avoids anxiety and self-fulfilling discouragement (`route early prompts supportively via faculty`).",
    "explanation": "Avoids anxiety and self-fulfilling discouragement (`route early prompts supportively via faculty`).",
    "hint": "Supportive private delivery.",
    "level": "Intermediate",
    "codeExample": "# Topic 16: Example Project 2: Student Performance Prediction\n# Key Takeaway Check\nrule_check = \"mentor_facing_alerts\""
  },
  {
    "id": 10,
    "question": "Could a shallow `Decision Tree` match Logistic inside Project 2?",
    "shortAnswer": "Compare cleanly on identical 5-Fold CV; when linear additive habits tie/win within `1 SE`, keep Logistic for smooth scores!",
    "explanation": "Compare cleanly on identical 5-Fold CV; when linear additive habits tie/win within `1 SE`, keep Logistic for smooth scores!",
    "hint": "Check Tree vs Logistic on CV.",
    "level": "Intermediate",
    "codeExample": "# Topic 16: Example Project 2: Student Performance Prediction\n# Key Takeaway Check\nrule_check = \"1_se_compare\""
  },
  {
    "id": 11,
    "question": "What makes missing `Quiz_1 = NaN` (`student absent`) critical to encode via `MissingIndicator`?",
    "shortAnswer": "Skipping Quiz 1 signals high risk—replacing silently with `0` Z-mean hides the absence completely.",
    "explanation": "Skipping Quiz 1 signals high risk—replacing silently with `0` Z-mean hides the absence completely.",
    "hint": "Preserve missing quiz flag.",
    "level": "Intermediate",
    "codeExample": "# Topic 16: Example Project 2: Student Performance Prediction\n# Key Takeaway Check\nrule_check = \"missed_quiz_flag\""
  },
  {
    "id": 12,
    "question": "Why freeze Batch 2024 `mu, sd` cleanly before scoring Batch 2025?",
    "shortAnswer": "Prevents future batch difficulty curves from altering baseline standardization backwards.",
    "explanation": "Prevents future batch difficulty curves from altering baseline standardization backwards.",
    "hint": "Frozen Transform on Batch 2025.",
    "level": "Intermediate",
    "codeExample": "# Topic 16: Example Project 2: Student Performance Prediction\n# Key Takeaway Check\nrule_check = \"frozen_scaler_2025\""
  },
  {
    "id": 13,
    "question": "How can Project 2 detect Covid-like remote-learning shifts in Week 4 (`Drift Check`)?",
    "shortAnswer": "Monitor Week-4 `Attendance / LMS` **PSI** comparing incoming Batch 2026 against Batch 2024 baseline!",
    "explanation": "Monitor Week-4 `Attendance / LMS` **PSI** comparing incoming Batch 2026 against Batch 2024 baseline!",
    "hint": "Check Week-4 PSI annually.",
    "level": "Intermediate",
    "codeExample": "# Topic 16: Example Project 2: Student Performance Prediction\n# Key Takeaway Check\nrule_check = \"week4_psi_check\""
  },
  {
    "id": 14,
    "question": "Why benchmark explicitly against `Attendance < 70%` heuristic?",
    "shortAnswer": "Demonstrates ML fuses `Attendance + Labs + Quiz` cleanly better than single spreadsheet rules.",
    "explanation": "Demonstrates ML fuses `Attendance + Labs + Quiz` cleanly better than single spreadsheet rules.",
    "hint": "Prove uplift past rules.",
    "level": "Intermediate",
    "codeExample": "# Topic 16: Example Project 2: Student Performance Prediction\n# Key Takeaway Check\nrule_check = \"beat_att_rule\""
  },
  {
    "id": 15,
    "question": "When should Project 2 switch from Binary Risk to Continuous Marks Regression?",
    "shortAnswer": "Only when administrative merit/scholarship boards need `0–100` numeric estimates (`evaluate MAE ± marks`).",
    "explanation": "Only when administrative merit/scholarship boards need `0–100` numeric estimates (`evaluate MAE ± marks`).",
    "hint": "Framing follows product decision.",
    "level": "Intermediate",
    "codeExample": "# Topic 16: Example Project 2: Student Performance Prediction\n# Key Takeaway Check\nrule_check = \"mae_when_scores_needed\""
  },
  {
    "id": 16,
    "question": "How should missing `Attendance` on late transfer students (`enrolled Week 3`) be handled gracefully?",
    "shortAnswer": "Exclude immature `<2 weeks enrolled` cold-start transfers cleanly toward human onboarding check-in rather than penalizing missing weeks!",
    "explanation": "Exclude immature `<2 weeks enrolled` cold-start transfers cleanly toward human onboarding check-in rather than penalizing missing weeks!",
    "hint": "Handle late enrollees separately.",
    "level": "Intermediate",
    "codeExample": "# Topic 16: Example Project 2: Student Performance Prediction\n# Key Takeaway Check\nrule_check = \"cold_start_transfers\""
  },
  {
    "id": 17,
    "question": "Why fix `L2 = 0.05` via CV across Batch 2024 instead of guessing unregularized weights?",
    "shortAnswer": "Balances small-cohort noise cleanly across 240 students.",
    "explanation": "Balances small-cohort noise cleanly across 240 students.",
    "hint": "Validated shrinkage tuning.",
    "level": "Intermediate",
    "codeExample": "# Topic 16: Example Project 2: Student Performance Prediction\n# Key Takeaway Check\nrule_check = \"cv_tuned_l2\""
  },
  {
    "id": 18,
    "question": "What privacy safeguard protects archived academic CSV tables inside student Git repos?",
    "shortAnswer": "Strip raw names, roll numbers, and Aadhaar/emails—publishing purely anonymized features (`student_hash`).",
    "explanation": "Strip raw names, roll numbers, and Aadhaar/emails—publishing purely anonymized features (`student_hash`).",
    "hint": "Zero PII leaks in repos.",
    "level": "Advanced",
    "codeExample": "# Topic 16: Example Project 2: Student Performance Prediction\n# Key Takeaway Check\nrule_check = \"anonymize_repo_csv\""
  },
  {
    "id": 19,
    "question": "What is the #1 limitation to state candidly at Project 2's close?",
    "shortAnswer": "`Early warning measures engagement risk cleanly yet excludes unrecorded external emergencies (`illness, family crisis`), requiring empathetic human mentor inquiry.`",
    "explanation": "`Early warning measures engagement risk cleanly yet excludes unrecorded external emergencies (`illness, family crisis`), requiring empathetic human mentor inquiry.`",
    "hint": "Honest human context limit.",
    "level": "Advanced",
    "codeExample": "# Topic 16: Example Project 2: Student Performance Prediction\n# Key Takeaway Check\nrule_check = \"human_empathy_note\""
  },
  {
    "id": 20,
    "question": "Why audit Precision (`~40–60%`) beside Recall (`~80%`) at `tau=0.28`?",
    "shortAnswer": "Confirms mentor slots aren't flooded 90% with low-risk false alarms (`Alert Fatigue`).",
    "explanation": "Confirms mentor slots aren't flooded 90% with low-risk false alarms (`Alert Fatigue`).",
    "hint": "Watch mentor time efficiency.",
    "level": "Advanced",
    "codeExample": "# Topic 16: Example Project 2: Student Performance Prediction\n# Key Takeaway Check\nrule_check = \"prec_prevents_fatigue\""
  },
  {
    "id": 21,
    "question": "How do `Learning Curves` help a department decide whether to gather data from 5 more colleges?",
    "shortAnswer": "If Batch 2024 Train vs Val F2 flattens together, focus on richer Week-4 telemetry (`IDE debug logs`); if Val climbs steeply, gather more campuses!",
    "explanation": "If Batch 2024 Train vs Val F2 flattens together, focus on richer Week-4 telemetry (`IDE debug logs`); if Val climbs steeply, gather more campuses!",
    "hint": "Diagnose Bias vs Variance.",
    "level": "Advanced",
    "codeExample": "# Topic 16: Example Project 2: Student Performance Prediction\n# Key Takeaway Check\nrule_check = \"learning_curve_guide\""
  },
  {
    "id": 22,
    "question": "Why test single-row API payloads (`att=0.55, labs=0.40, quiz=None`) before launching campus dashboards?",
    "shortAnswer": "Verifies LMS missing-quiz records impute safely cleanly without server crashes.",
    "explanation": "Verifies LMS missing-quiz records impute safely cleanly without server crashes.",
    "hint": "Defensive unit testing.",
    "level": "Advanced",
    "codeExample": "# Topic 16: Example Project 2: Student Performance Prediction\n# Key Takeaway Check\nrule_check = \"test_null_quiz_api\""
  },
  {
    "id": 23,
    "question": "Can unsupervised K-Means on `[Attendance, Labs, Quiz]` complement Project 2?",
    "shortAnswer": "Identifies helpful coaching cohorts (`Silent Strugglers` vs `Quiz-Anxious Regulars`) cleanly for tailored study workshops!",
    "explanation": "Identifies helpful coaching cohorts (`Silent Strugglers` vs `Quiz-Anxious Regulars`) cleanly for tailored study workshops!",
    "hint": "Tailor workshop curriculum.",
    "level": "Advanced",
    "codeExample": "# Topic 16: Example Project 2: Student Performance Prediction\n# Key Takeaway Check\nrule_check = \"coaching_clusters\""
  },
  {
    "id": 24,
    "question": "Why never tweak `tau = 0.28 -> 0.31` AFTER viewing Batch 2025 results?",
    "shortAnswer": "Maintains strict single-shot holdout integrity (`tune thresholds solely on CV out-of-fold probabilities`).",
    "explanation": "Maintains strict single-shot holdout integrity (`tune thresholds solely on CV out-of-fold probabilities`).",
    "hint": "Never tune on Sealed Batch.",
    "level": "Advanced",
    "codeExample": "# Topic 16: Example Project 2: Student Performance Prediction\n# Key Takeaway Check\nrule_check = \"tune_tau_on_oof\""
  },
  {
    "id": 25,
    "question": "Summarize Example Project 2 cleanly:",
    "shortAnswer": "Week-4 Behavioral Cutoff -> Batch 2025 Seal -> Scaled Logistic (`tau=0.28`) Beats Rule -> Negative Sign Check + Rural/Metro Parity.",
    "explanation": "Week-4 Behavioral Cutoff -> Batch 2025 Seal -> Scaled Logistic (`tau=0.28`) Beats Rule -> Negative Sign Check + Rural/Metro Parity.",
    "hint": "Compassionate rigorous EdTech.",
    "level": "Advanced",
    "codeExample": "# Topic 16: Example Project 2: Student Performance Prediction\n# Key Takeaway Check\nrule_check = \"week4_f2_parity\""
  }
];

export default questions;
