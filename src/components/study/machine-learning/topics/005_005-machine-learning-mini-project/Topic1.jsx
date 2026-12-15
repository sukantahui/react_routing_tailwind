import React from "react";
import MiniProjectTopicShell from "../../miniproject/MiniProjectTopicShell";
import labCode from "./topic1_files/dataset_selection_lab.py?raw";
import noteText from "./topic1_files/topic1_note.txt?raw";
import { questions } from "./topic1_files/topic1_questions.js";

const TOPIC_DATA = {
  "topicIndex": 1,
  "title": "Dataset selection",
  "badgeCategory": "Stage 2 • Provenance, Target Validity, Sample Size, Temporal Span & Bias Screen",
  "heroSummary": "Selecting the right dataset determines whether your Mini Project solves a genuine problem or recycles toy artifacts: check **Outcome Authenticity (`not deterministic synthetic rules`)**, **Temporal & Subgroup Coverage**, **Signal Columns Available Pre-Cutoff**, and **Ethical Provenance**.",
  "kpis": [
    {
      "label": "Check 1",
      "value": "Row Depth & Grain",
      "sub": "Verify N >> features p"
    },
    {
      "label": "Check 2",
      "value": "Time & Group Keys",
      "sub": "Enable real splits!"
    },
    {
      "label": "Check 3",
      "value": "Pre-Cutoff Columns",
      "sub": "True predictors exist?"
    },
    {
      "label": "Check 4",
      "value": "Provenance Audit",
      "sub": "Zero synthetic rule traps"
    }
  ],
  "whatWhyHowWhen": [
    {
      "tag": "WHAT",
      "heading": "What Separates High-Value Project Datasets From Dead-End CSVs?",
      "body": "Great benchmark or institutional datasets retain rich pre-cutoff behavioral/measurement columns (`e.g. transaction history, property specs, lab schedules`), clear timestamps or entity IDs for Group/Time splits, authentic noise (`not 100% trivial rule generated`), and documented license/privacy safety.",
      "bulletPoints": [
        "Avoid toy CSVs with purely 4 leaked IDs or synthetic 100% linearly separable rules",
        "Confirm enough positive minority events (`>= 100 positives` for stable CV folds)",
        "Verify whether key predictors genuinely pre-date outcome events"
      ]
    },
    {
      "tag": "WHY",
      "heading": "Why Bad Dataset Choice Dooms Even Perfect ML Code",
      "body": "Picking a dataset missing timestamps (`cannot validate future drift`), lacking real signal-to-noise (`random target stocks`), or hiding biased historical labels ensures either zero learning OR untrustworthy 99% illusion!",
      "bulletPoints": [
        "`N < 50` tiny tables explode fold Standard Error (`can't prove model superiority`)",
        "Datasets containing purely aggregated annual ratios mask monthly shocks",
        "Scraped unconsented PII violates institutional data governance"
      ]
    },
    {
      "tag": "HOW",
      "heading": "How the 5-Point Dataset Vetting Scorecard Works",
      "body": "Score candidate datasets 1–5 on: 1) **Relevance to Charter (`features pre-event?`)**; 2) **Sample Power (`N >= 500`, `minority >= 80`)**; 3) **Split Integrity (`Date / Group_ID column present?`)**; 4) **Demographic Coverage**; 5) **Clean License/Privacy (`no leaked raw PII`)**."
    },
    {
      "tag": "WHEN",
      "heading": "When Synthetic Augmentation Cannot Substitute Missing Real Data",
      "body": "Synthetic generators help test Python software mechanics cleanly, yet final capstone claims must distinguish verified statistical behavior on real empirical collections from pure toy simulations."
    }
  ],
  "metaphors": [
    {
      "title": "Selecting Fresh Ingredients Before Firing the Stove",
      "text": "Michelin technique cannot rescue spoiled vegetables (`biased historical labels`) or cardboard cutouts (`trivial deterministic toy rules`)."
    },
    {
      "title": "Counting Events, Not Just Total Megabytes",
      "text": "A 100,000-row table containing only `40` positive fraud cases behaves statistically like a **tiny 40-positive sample** (`huge F1 fold variance!`)."
    }
  ],
  "comparisonTable": {
    "title": "Toy / Broken Dataset Red Flags vs Strong Mini Project Dataset",
    "headers": [
      "Criterion",
      "Weak CSV Choice (Avoid)",
      "Strong Capstone Dataset"
    ],
    "rows": [
      [
        "Split Structure",
        "Omitted time & entity IDs (`only shuffled rows`)",
        "Includes `Transaction_Date` or `Student_ID / Household_ID`"
      ],
      [
        "Target Realism",
        "Deterministic rule (`Pass iff Marks>=50` with Marks in X!)",
        "Noisy real outcome measured post-observation cutoff"
      ],
      [
        "Minority Sample Count",
        "`12` total positives (`1.2 CV SE chaos!`)",
        "`150+` genuine minority events across folds"
      ],
      [
        "Provenance",
        "Anonymous unlabeled scraper dump lacking metadata",
        "Documented collection origin, year, column units & ethics note"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Effective Sample Size",
      "definition": "Governed by rare minority class count `N_minority` rather than giant majority background count.",
      "relevance": "Sets real CV variance limits."
    },
    {
      "term": "Synthetic Determinism Trap",
      "definition": "Toy CSVs where `y` was computed from simple Excel arithmetic over `X` (`giving fake 100% accuracy`).",
      "relevance": "Invalidates real ML comparison."
    },
    {
      "term": "Column Unit Ambiguity",
      "definition": "Undocumented headers (`'income'`, `'dur'`) lacking INR/USD or Months/Years scale clarity.",
      "relevance": "Must inspect schema metadata first."
    },
    {
      "term": "Data Provenance",
      "definition": "Verified origin trail specifying who collected rows, when, why, and who was left out.",
      "relevance": "Required for Section 2 of reports."
    }
  ],
  "studioMode": "scoping",
  "formulas": [
    {
      "name": "Effective Fold Minority Rule-of-Thumb",
      "equation": "N_minority_per_fold = N_positives / K >= 20  (i.e. N_pos >= 100 for 5-Fold CV)",
      "note": "Fewer than 15 positives per validation fold causes wild AUC/F1 swing across splits!"
    },
    {
      "name": "Feature-to-Row Overfit Risk Ratio",
      "equation": "Ratio = p_features / N_train  (aim < 0.05 before strong Regularization/Selection)",
      "note": "Wide tiny tables (`p = 200, N = 150`) overfit severely without strict regularization."
    }
  ],
  "caseStudies": [
    {
      "domain": "University Capstone Screening",
      "title": "Rejecting a Synthetic 100%-Linear Toy CSV Ahead of Time",
      "detail": "Student found a small CSV where `'Eligible'` equaled `(Income > 50k AND Score > 70)` identically (`all algorithms hit 100.0%`).",
      "outcome": "Switched to real messy housing/credit benchmarks containing authentic noise (`showing genuine Ridge vs RF trade-offs`)."
    },
    {
      "domain": "Medical Data Vetting",
      "title": "Spotting Undocumented Cohort Merge Bias (`2 Distinct Clinics Concatenated`)",
      "detail": "EDA before selection spotted Clinic A coded negative test `-1` while Clinic B coded missing `-1` (`conflicting semantics!`).",
      "outcome": "Harmonized codes cleanly or documented clinic separation in Dataset Selection report."
    }
  ],
  "pitfalls": [
    "Choosing a dataset with `100,000` rows but only `18` minority positives (`huge test instability`).",
    "Selecting time-dependent stock/weather datasets lacking date timestamps completely.",
    "Blindly downloading unverified CSVs with mystery abbreviations (`col_v1..col_v12`) impossible to explain in presentation."
  ],
  "bestPractices": [
    "Audit minority count (`N_pos >= 100`), temporal/group keys, column units, and provenance upfront.",
    "Document target formulation, time window, and known sampling exclusions inside your Dataset Card.",
    "Run a 30-second `Constant Dummy + 1-Rule Check` to confirm the task isn't pure white noise or deterministic Excel."
  ],
  "hintPrompt": "Check the Dataset Selection criteria inside Studio Mode (`scoping`)—note how every valid domain dataset retains pre-cutoff predictors plus an explicit time/group key!",
  "diagnosticQuestions": [
    {
      "id": "mp1_d1",
      "scenario": "You compare Dataset Alpha (`50,000 rows, 15 fraud positives`) vs Dataset Beta (`4,000 rows, 420 fraud positives`). Which yields FAR tighter, more reliable 5-Fold CV PR-AUC uncertainty?",
      "options": [
        {
          "label": "A",
          "text": "Dataset Beta (`420 positives -> ~84 per fold vs merely 3 positives per fold in Alpha!`)"
        },
        {
          "label": "B",
          "text": "Dataset Alpha unconditionally because 50k > 4k"
        },
        {
          "label": "C",
          "text": "Both share identical Standard Error"
        },
        {
          "label": "D",
          "text": "Dataset Alpha if StandardScaler runs"
        }
      ],
      "correct": "A",
      "explanation": "Classification precision-recall variance tracks minority positive counts per fold, not background majority volume."
    },
    {
      "id": "mp1_d2",
      "scenario": "Why avoid a toy CSV where `Approved = (Salary >= 40000 and Score >= 650)` deterministically with zero real-world noise?",
      "options": [
        {
          "label": "A",
          "text": "Trivial 2-line deterministic IF-ELSE rules leave zero meaningful ML trade-offs, calibration nuance, or generalization comparison"
        },
        {
          "label": "B",
          "text": "Trees crash on exact linear rules"
        },
        {
          "label": "C",
          "text": "Python rejects integer salaries"
        },
        {
          "label": "D",
          "text": "Stratified CV loops forever"
        }
      ],
      "correct": "A",
      "explanation": "Deterministic spreadsheet formulas are solved by 1 line of code—real ML problems contain genuine uncertainty."
    }
  ],
  "labFileName": "dataset_selection_lab.py",
  "teacherNote": "Choosing a real, noise-bearing dataset with valid pre-cutoff signals, clear unit names, time/group split columns, and `100+` minority samples saves weeks of wasted debugging."
};

export default function Topic1() {
  return (
    <MiniProjectTopicShell
      {...TOPIC_DATA}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
