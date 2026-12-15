import React from "react";
import MiniProjectTopicShell from "../../miniproject/MiniProjectTopicShell";
import labCode from "./topic16_files/example_project_2_student_performance_prediction_lab.py?raw";
import noteText from "./topic16_files/topic16_note.txt?raw";
import { questions } from "./topic16_files/topic16_questions.js";

const TOPIC_DATA = {
  "topicIndex": 16,
  "title": "Example Project 2: Student Performance Prediction",
  "badgeCategory": "Complete Capstone 2 • Formative Cutoff, Recall@K & F2, Student Group Split & Rural Parity",
  "heroSummary": "Execute Complete Capstone Project 2 (**Student Performance Prediction**): freezing strictly **Week-4 Behavioral Inputs** (`zero post-midterm leaks, zero socio-economic proxies`), guarding `Student_ID` & `Batch 2025` boundaries, beating `Att < 70%` Rule via Scaled Logistic `F2`, and certifying **Rural/Metro Equal Opportunity TPR**!",
  "kpis": [
    {
      "label": "Feature Cutoff",
      "value": "Week 4 Logs",
      "sub": "Attendance, Labs & Quiz1"
    },
    {
      "label": "Metric",
      "value": "F2 + Recall@Top-K",
      "sub": "Fits advisor capacity slots"
    },
    {
      "label": "Split Guard",
      "value": "Group + Year 2025",
      "sub": "Zero repeat IDs across splits"
    },
    {
      "label": "Ethics Check",
      "value": "TPR Subgroup Parity",
      "sub": "Audit Rural vs Metro fairly"
    }
  ],
  "whatWhyHowWhen": [
    {
      "tag": "WHAT",
      "heading": "What Complete Pipeline Executes in Example Project 2?",
      "body": "Goal: Identify struggling students early in Week 4 (`Final < 50`, ~19% minority rate) before drop deadlines pass cleanly. Compare **Attendance < 70% Rule** vs **Uncalibrated Stump** vs **5-Fold Scaled Logistic (`tau = 0.28`)**, optimizing **F2-Score & Recall@Top-25%**, then certify on untouched Batch 2025 alongside Equal Opportunity TPR parity!",
      "bulletPoints": [
        "Behavioral inputs solely: Week-4 Attendance, Lab Timeliness, Section-Normalized Quiz1",
        "Explicitly preserves missed quiz indicator (`never silent median erasure`)",
        "Audits Rural vs Metro True Positive Recall on final Sealed Cohort"
      ]
    },
    {
      "tag": "WHY",
      "heading": "Why Naive 0.50 Cutoffs & Midterm Columns Destroy EdTech Utility",
      "body": "Predicting failure from Week-12 scores achieves empty perfection (`too late to help anyone!`), while 0.50 cutoffs on ~19% failing classes miss half of struggling learners (`low Recall` -> failing advisors cleanly)."
    },
    {
      "tag": "HOW",
      "heading": "How Behavioral Weights, Threshold Tau* & Equity Audit Work Together",
      "body": "1) Lock Batch 2025 (`n=120`) upfront; 2) Tune Logistic `L2` inside 5-Fold Stratified CV across Batch 2024 (`mu/sd` fold-isolated!); 3) Select cutoff `tau = 0.28` aligned to advisor slots (`Recall@Top-25%` + `F2`); 4) Verify negative domain signs (`all w < 0`), test ONCE on Batch 2025, & check Rural vs Metro parity!"
    },
    {
      "tag": "WHEN",
      "heading": "When Score Regression (`MAE in marks`) Joins Early-Warning Classification",
      "body": "Whenever scholarship honors boards request continuous final percentage prediction (`±5 marks MAE`), run a companion Ridge model alongside the protective counselor triage alert."
    }
  ],
  "metaphors": [
    {
      "title": "Coach Checking Sprint Splits at Lap 1 Rather Than Timing Finish Line Crashes",
      "text": "Early Week-4 attendance & lab punctuality let tutors adjust study pacing months before final exam results print!"
    },
    {
      "title": "Constructive Lab Drivers Instead of Cold Numeric Scores",
      "text": "`'3 missed coding labs (-1.1) + Quiz1 below cohort mean (-0.7)'` equips compassionate advising instead of stigmatizing students."
    }
  ],
  "comparisonTable": {
    "title": "Example Project 2 Evaluation on Sealed Batch 2025",
    "headers": [
      "Candidate / Policy",
      "Batch 2025 F2-Score",
      "Test Recall",
      "Counselor Utility"
    ],
    "rows": [
      [
        "Simple Rule (`Att < 70%`)",
        "Lower (`~0.50–0.58`)",
        "Misses attenders skipping labs",
        "1-column trigger misses multi-signal risk"
      ],
      [
        "Scaled Logistic (`Default 0.50`)",
        "Moderate (`sub-optimal cutoff`)",
        "Under-captures minority failures",
        "Too conservative for supportive outreach"
      ],
      [
        "**Scaled Logistic (`tau = 0.28`, L2 Tuned)**",
        "**Highest F2 (`>= 0.78`)**",
        "**Highest Recall (`>= 80%`)**",
        "Balanced advisor workload + Rural/Metro Parity!"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Advisor Capacity Recall@K",
      "definition": "Share of all true at-risk students ranked inside top K urgent mentor consultation slots.",
      "relevance": "Links model directly to weekly staffing."
    },
    {
      "term": "Formative Week-4 Cutoff",
      "definition": "Restricting predictors solely to low-stakes early engagement logs before midterm drop windows close.",
      "relevance": "Guarantees genuine actionable foresight."
    },
    {
      "term": "Equal Opportunity Check",
      "definition": "Auditing `|TPR_Rural - TPR_Metro|` on held-out cohort proving disadvantaged groups receive equal support reach.",
      "relevance": "Prevents silent campus blind spots."
    },
    {
      "term": "Section Z-Normalization",
      "definition": "Standardizing internal quiz marks per teaching section to eliminate harsh vs lenient grader bias.",
      "relevance": "Ensures cross-section fairness."
    }
  ],
  "studioMode": "showcase",
  "formulas": [
    {
      "name": "Triage Utility Metric (`F2`) & Recall",
      "equation": "F2 = (5 * Prec * Rec) / (4 * Prec + Rec)   (Recall weighted 4x Prec!)",
      "note": "Matches EdTech cost balance (`missing struggling student >> extra 10-min mentor hello`)."
    },
    {
      "name": "Domain Monotonicity Sanity Verification",
      "equation": "Assert( w_attendance < 0  AND  w_lab_timeliness < 0  AND  w_quiz1_z < 0 )",
      "note": "Stronger engagement MUST strictly reduce failure probability!"
    }
  ],
  "caseStudies": [
    {
      "domain": "Project 2 Showcase Walkthrough",
      "title": "Pure-NumPy Pipeline Achieved >80% Batch 2025 Recall With Clean Subgroup Parity",
      "detail": "Trained on Batch 2024 behavioral ratios (`zero demographics, strict L2 tuning`), evaluated once on Batch 2025.",
      "outcome": "Surpassed Naive Attendance Rule F2 cleanly while flagging specific lab/quiz reasons for mentors."
    },
    {
      "domain": "Privacy-First Reporting",
      "title": "Masked Student Identities Inside GitHub Showcase Deck",
      "detail": "Replaced real roll numbers & names with synthetic hashed IDs cleanly prior to public repo publish.",
      "outcome": "Full institutional DPDP compliance."
    }
  ],
  "pitfalls": [
    "Including cumulative end-semester attendance or remedial tutorial counts inside Week-4 inputs.",
    "Feeding parental occupation, home locality, or caste into predictor arrays.",
    "Presenting default `0.50` threshold Recall without testing counselor capacity cutoffs (`Recall@K / F2`)."
  ],
  "bestPractices": [
    "Audit pre-cutoff timestamps (`<= Week 4`), use `GroupKFold(Student_ID)` + `Batch 2025` temporal holdout.",
    "Check monotonic domain weight signs (`w < 0`) and Rural/Metro Equal Opportunity parity.",
    "Deliver positive supportive triggers solely to mentoring staff, keeping peer portals pressure-free."
  ],
  "hintPrompt": "Select `Project 2: Student Early-Warning` inside Example Showcase Studio and execute `example_project_2_student_performance_prediction_lab.py` end-to-end!",
  "diagnosticQuestions": [
    {
      "id": "mp16_d1",
      "scenario": "If you confirm `w_att = -1.4, w_labs = -1.1, w_quiz1 = -0.8` inside Example Project 2, what confirms your model learned genuine domain sanity?",
      "options": [
        {
          "label": "A",
          "text": "All weights are strictly **negative**: higher attendance, timely labs, & higher quiz marks monotonically reduce failure risk cleanly!"
        },
        {
          "label": "B",
          "text": "Because negative weights force Training Loss to zero"
        },
        {
          "label": "C",
          "text": "Because logistic weights must always be negative"
        },
        {
          "label": "D",
          "text": "Because it deletes minority rural learners"
        }
      ],
      "correct": "A",
      "explanation": "Domain polarity sanity verifies the model didn't invert signs through multicollinearity or leakage."
    },
    {
      "id": "mp16_d2",
      "scenario": "Why benchmark Example Project 2 using **Recall@Top-25% + F2** over bare Accuracy on an ~18% failure rate class?",
      "options": [
        {
          "label": "A",
          "text": "Constant `'All Pass'` gets 82% Accuracy while capturing 0 at-risk learners; F2 & Recall@K measure real mentor intervention capture!"
        },
        {
          "label": "B",
          "text": "Accuracy fails on binary classification"
        },
        {
          "label": "C",
          "text": "F2 optimizes housing RMSE"
        },
        {
          "label": "D",
          "text": "Recall@K ignores missing labs"
        }
      ],
      "correct": "A",
      "explanation": "Imbalanced supportive screening demands minority capture metrics aligned to counselor slot limits."
    }
  ],
  "labFileName": "example_project_2_student_performance_prediction_lab.py",
  "teacherNote": "Example Project 2 proves ethical EdTech design: behavioral Week-4 inputs solely, Batch + Student_ID isolation, advisor-tuned `F2 / Recall@K`, negative sign sanity, and equal support parity across rural & metro students!"
};

export default function Topic16() {
  return (
    <MiniProjectTopicShell
      {...TOPIC_DATA}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
