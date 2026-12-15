/**
 * Topic 1: ML applications in education
 * 25 Domain Viva, Exam & Interview Questions
 * Author: Sukanta Hui | Coder & AccoTax | Barrackpore
 */

export const questions = [
  {
    "id": 1,
    "question": "Why do Week-12 scores invalidate Week-4 dropout warnings?",
    "shortAnswer": "Week-12 exams occur after intervention windows close (`target time leak`).",
    "explanation": "Week-12 exams occur after intervention windows close (`target time leak`).",
    "hint": "Enforce feature timestamp cutoff.",
    "level": "Basic",
    "codeExample": "# Topic 1: ML applications in education\n# Key Takeaway Check\nrule_check = \"feat_date <= week_4\""
  },
  {
    "id": 2,
    "question": "Why is Recall@K preferred over Accuracy in tutoring?",
    "shortAnswer": "Faculty can only counsel K students weekly, so ranking at-risk students at the top governs impact.",
    "explanation": "Faculty can only counsel K students weekly, so ranking at-risk students at the top governs impact.",
    "hint": "Evaluate top K captured risks.",
    "level": "Basic",
    "codeExample": "# Topic 1: ML applications in education\n# Key Takeaway Check\nrule_check = \"TP_topK / Total_Pos\""
  },
  {
    "id": 3,
    "question": "What prevents duplicate student leakage across semesters?",
    "shortAnswer": "Group splitting ensuring all rows of one Student_ID stay in either Train or Validation.",
    "explanation": "Group splitting ensuring all rows of one Student_ID stay in either Train or Validation.",
    "hint": "Use GroupKFold on Student_ID.",
    "level": "Basic",
    "codeExample": "# Topic 1: ML applications in education\n# Key Takeaway Check\nrule_check = \"groups=df['student_id']\""
  },
  {
    "id": 4,
    "question": "How can educational models amplify inequality unfairly?",
    "shortAnswer": "Using parental income, zip code, or category proxies reduces expectations on marginalized students.",
    "explanation": "Using parental income, zip code, or category proxies reduces expectations on marginalized students.",
    "hint": "Drop demographic/geo proxies.",
    "level": "Basic",
    "codeExample": "# Topic 1: ML applications in education\n# Key Takeaway Check\nrule_check = \"behavioral_signals_only\""
  },
  {
    "id": 5,
    "question": "What is Knowledge Tracing?",
    "shortAnswer": "Predicting whether a learner masters concept C given sequential attempt history.",
    "explanation": "Predicting whether a learner masters concept C given sequential attempt history.",
    "hint": "Adapts next practice item difficulty.",
    "level": "Basic",
    "codeExample": "# Topic 1: ML applications in education\n# Key Takeaway Check\nrule_check = \"P(Mastered_t)\""
  },
  {
    "id": 6,
    "question": "Why prefer interpretable rules/Logistic models for school boards?",
    "shortAnswer": "Teachers trust concrete triggers (`3 missed labs`) vastly more than black-box probabilities.",
    "explanation": "Teachers trust concrete triggers (`3 missed labs`) vastly more than black-box probabilities.",
    "hint": "Expose top negative contributors.",
    "level": "Basic",
    "codeExample": "# Topic 1: ML applications in education\n# Key Takeaway Check\nrule_check = \"feature_attribution\""
  },
  {
    "id": 7,
    "question": "What is a Self-Fulfilling Prophecy risk in EdTech?",
    "shortAnswer": "Labeling learners as 'probable dropouts' lowers instructor expectations and reduces support.",
    "explanation": "Labeling learners as 'probable dropouts' lowers instructor expectations and reduces support.",
    "hint": "Present risk solely as actionable mentor outreach.",
    "level": "Basic",
    "codeExample": "# Topic 1: ML applications in education\n# Key Takeaway Check\nrule_check = \"support_tier\""
  },
  {
    "id": 8,
    "question": "Why evaluate cohort-over-cohort (2024 -> 2025)?",
    "shortAnswer": "Syllabi, remote tools, and grading curves change annually between incoming batches.",
    "explanation": "Syllabi, remote tools, and grading curves change annually between incoming batches.",
    "hint": "Test on latest chronological batch.",
    "level": "Basic",
    "codeExample": "# Topic 1: ML applications in education\n# Key Takeaway Check\nrule_check = \"train<2025, test==2025\""
  },
  {
    "id": 9,
    "question": "What makes attendance streaks stronger than cumulative averages?",
    "shortAnswer": "Recent consecutive absences detect sudden life/motivation drops faster.",
    "explanation": "Recent consecutive absences detect sudden life/motivation drops faster.",
    "hint": "Engineer rolling 14-day windows.",
    "level": "Intermediate",
    "codeExample": "# Topic 1: ML applications in education\n# Key Takeaway Check\nrule_check = \"absences_last_14d\""
  },
  {
    "id": 10,
    "question": "What baseline should any EdTech risk model beat?",
    "shortAnswer": "Simple rule: Attendance < 75% OR Assignment Avg < 40%.",
    "explanation": "Simple rule: Attendance < 75% OR Assignment Avg < 40%.",
    "hint": "Must justify ML added complexity.",
    "level": "Intermediate",
    "codeExample": "# Topic 1: ML applications in education\n# Key Takeaway Check\nrule_check = \"rule_baseline_recall@k\""
  },
  {
    "id": 11,
    "question": "Why normalize marks across different instructors?",
    "shortAnswer": "One professor's 65% equals another's 82% (`grader leniency variance`).",
    "explanation": "One professor's 65% equals another's 82% (`grader leniency variance`).",
    "hint": "Standardize within course section (`z-score`).",
    "level": "Intermediate",
    "codeExample": "# Topic 1: ML applications in education\n# Key Takeaway Check\nrule_check = \"z_course_marks\""
  },
  {
    "id": 12,
    "question": "How do EdTech chatbots misuse generative AI vs classic ML?",
    "shortAnswer": "Classic ML outputs reproducible calibrated risk triage; open chat hallucination can mislead students.",
    "explanation": "Classic ML outputs reproducible calibrated risk triage; open chat hallucination can mislead students.",
    "hint": "Separate triage scoring from tutoring text.",
    "level": "Intermediate",
    "codeExample": "# Topic 1: ML applications in education\n# Key Takeaway Check\nrule_check = \"calibrated_pd\""
  },
  {
    "id": 13,
    "question": "Why track post-intervention recovery instead of static accuracy?",
    "shortAnswer": "Goal is changing predicted outcomes (`preventing fails`), not watching true positives fail!",
    "explanation": "Goal is changing predicted outcomes (`preventing fails`), not watching true positives fail!",
    "hint": "Track treated cohort pass lift.",
    "level": "Intermediate",
    "codeExample": "# Topic 1: ML applications in education\n# Key Takeaway Check\nrule_check = \"pass_rate_after_mentor\""
  },
  {
    "id": 14,
    "question": "What is cold-start in Day-1 admissions models?",
    "shortAnswer": "Absence of LMS engagement history forces over-reliance on past board exam scores.",
    "explanation": "Absence of LMS engagement history forces over-reliance on past board exam scores.",
    "hint": "Wait until Week-3 engagement telemetry.",
    "level": "Intermediate",
    "codeExample": "# Topic 1: ML applications in education\n# Key Takeaway Check\nrule_check = \"wait_for_behavioral_signals\""
  },
  {
    "id": 15,
    "question": "Why calibrate dropout probabilities?",
    "shortAnswer": "Allows prioritization tiers (`High >0.60`, `Medium 0.30..0.60`) accurately.",
    "explanation": "Allows prioritization tiers (`High >0.60`, `Medium 0.30..0.60`) accurately.",
    "hint": "Verify low Brier/Log-Loss.",
    "level": "Intermediate",
    "codeExample": "# Topic 1: ML applications in education\n# Key Takeaway Check\nrule_check = \"CalibratedClassifierCV\""
  },
  {
    "id": 16,
    "question": "What privacy law protects student datasets?",
    "shortAnswer": "Strict anonymization, role access controls, & FERPA/DPDP consent policies.",
    "explanation": "Strict anonymization, role access controls, & FERPA/DPDP consent policies.",
    "hint": "Strip names/roll numbers cleanly.",
    "level": "Intermediate",
    "codeExample": "# Topic 1: ML applications in education\n# Key Takeaway Check\nrule_check = \"hash(student_id)\""
  },
  {
    "id": 17,
    "question": "Why shouldn't unsupervised K-Means automatically assign student grades?",
    "shortAnswer": "Clusters reflect arbitrary feature scale patterns rather than transparent mastery rubrics.",
    "explanation": "Clusters reflect arbitrary feature scale patterns rather than transparent mastery rubrics.",
    "hint": "Grades require explicit rubric criteria.",
    "level": "Intermediate",
    "codeExample": "# Topic 1: ML applications in education\n# Key Takeaway Check\nrule_check = \"human_rubric\""
  },
  {
    "id": 18,
    "question": "What triggers model drift in EdTech?",
    "shortAnswer": "Shift from offline to online exams, AI coding aid adoption, or new LMS grading weights.",
    "explanation": "Shift from offline to online exams, AI coding aid adoption, or new LMS grading weights.",
    "hint": "Check annual PSI & calibration.",
    "level": "Advanced",
    "codeExample": "# Topic 1: ML applications in education\n# Key Takeaway Check\nrule_check = \"psi_yearly_audit\""
  },
  {
    "id": 19,
    "question": "How do early-warning alerts balance False Positives?",
    "shortAnswer": "Extra mentor emails are cheap compared to losing a semester (`C_FN >> C_FP`).",
    "explanation": "Extra mentor emails are cheap compared to losing a semester (`C_FN >> C_FP`).",
    "hint": "Tune low cutoff tau* cleanly.",
    "level": "Advanced",
    "codeExample": "# Topic 1: ML applications in education\n# Key Takeaway Check\nrule_check = \"tau* = C_fp/(C_fp+C_fn)\""
  },
  {
    "id": 20,
    "question": "Why exclude final drop-course administrative flags?",
    "shortAnswer": "Administrative drop status IS the outcome or follows the student's decision.",
    "explanation": "Administrative drop status IS the outcome or follows the student's decision.",
    "hint": "Audit timestamp strictly.",
    "level": "Advanced",
    "codeExample": "# Topic 1: ML applications in education\n# Key Takeaway Check\nrule_check = \"drop_flag != feature\""
  },
  {
    "id": 21,
    "question": "What KPI proves adaptive homework helps?",
    "shortAnswer": "Randomized A/B comparison of topic mastery gain over equal study hours.",
    "explanation": "Randomized A/B comparison of topic mastery gain over equal study hours.",
    "hint": "Measure learning efficiency gain.",
    "level": "Advanced",
    "codeExample": "# Topic 1: ML applications in education\n# Key Takeaway Check\nrule_check = \"delta_post_minus_pre\""
  },
  {
    "id": 22,
    "question": "Why separate Engagement metrics from Ability metrics?",
    "shortAnswer": "Strong students occasionally skip optional forums; missing graded labs warns louder.",
    "explanation": "Strong students occasionally skip optional forums; missing graded labs warns louder.",
    "hint": "Inspect feature splits separately.",
    "level": "Advanced",
    "codeExample": "# Topic 1: ML applications in education\n# Key Takeaway Check\nrule_check = \"graded_miss_vs_clicks\""
  },
  {
    "id": 23,
    "question": "When should automated plagiarism detectors NOT auto-fail students?",
    "shortAnswer": "Statistical bursts have high False Positives on non-native English writing (`C_FP severe`).",
    "explanation": "Statistical bursts have high False Positives on non-native English writing (`C_FP severe`).",
    "hint": "Human faculty review mandatory.",
    "level": "Advanced",
    "codeExample": "# Topic 1: ML applications in education\n# Key Takeaway Check\nrule_check = \"advisory_only\""
  },
  {
    "id": 24,
    "question": "Why audit gender & regional parity in placement scores?",
    "shortAnswer": "Prevent historical placement gaps from filtering capable diverse graduates.",
    "explanation": "Prevent historical placement gaps from filtering capable diverse graduates.",
    "hint": "Check Disparate Impact >= 0.80.",
    "level": "Advanced",
    "codeExample": "# Topic 1: ML applications in education\n# Key Takeaway Check\nrule_check = \"DI = P_B / P_A\""
  },
  {
    "id": 25,
    "question": "Summarize an ethical EdTech ML pledge:",
    "shortAnswer": "Predict strictly early modifiable behaviors to empower mentorship cleanly—never stereotype permanently.",
    "explanation": "Predict strictly early modifiable behaviors to empower mentorship cleanly—never stereotype permanently.",
    "hint": "Human agency + transparency first.",
    "level": "Advanced",
    "codeExample": "# Topic 1: ML applications in education\n# Key Takeaway Check\nrule_check = \"intervene_to_help\""
  }
];

export default questions;
