import React from "react";
import ClsEvalTopicShell from "../../cls-eval/ClsEvalTopicShell";
import labCode from "./topic9_files/recall_lab.py?raw";
import noteText from "./topic9_files/topic9_note.txt?raw";
import questions from "./topic9_files/topic9_questions.js";

const TOPIC_DATA = {
  "topicIndex": 9,
  "title": "Recall",
  "badgeCategory": "Detection Coverage • Completeness, Sensitivity & Imbalance Invariance",
  "heroSummary": "Recall (also called Sensitivity or True Positive Rate) measures detection completeness: 'Out of ALL genuine Positive instances existing in reality (`TP + FN`), what fraction did our model actually catch (`TP / (TP + FN)`)?' Missing true events drives Recall down—making it critical in medical diagnosis, fraud defense, and safety monitoring.",
  "kpis": [
    {
      "label": "Core Formula",
      "value": "TP / (TP + FN)",
      "sub": "Caught / All Real Positives"
    },
    {
      "label": "Medical Synonym",
      "value": "Sensitivity / TPR",
      "sub": "P(Pred=1 | Actual=1)"
    },
    {
      "label": "Miss Complement",
      "value": "1 − Recall = FNR",
      "sub": "False Negative Rate"
    },
    {
      "label": "Skew Property",
      "value": "Invariant to N_neg",
      "sub": "Unchanged by added TNs!"
    }
  ],
  "whatWhyHowWhen": [
    {
      "heading": "What Is Recall?",
      "body": "Recall measures how comprehensively a classifier captures actual positive cases: dividing `TP` by total Actual Positives (`TP + FN`), reading horizontally across Row 1 (`Actual = 1`) of sklearn's Confusion Matrix!"
    },
    {
      "heading": "Why Can't Recall Be Used Without Checking Precision?",
      "body": "A reckless classifier predicting `Predicted = 1` for EVERY single user achieves `FN = 0` -> **100.0% Recall** (`TP/(TP+0)`), yet sounds false alarms on 100% of honest users! Always balance Recall with Precision or F1."
    },
    {
      "heading": "How Do We Boost Recall & What Happens to Specificity?",
      "body": "Lower cutoff `τ` (`0.50 -> 0.25`) or apply `class_weight='balanced'` so borderline suspects are flagged positively. Lowering `τ` pushes borderline items into Predicted=1, raising Recall (`TPR`) while risking more `FP`s (lowering Precision & Specificity)."
    },
    {
      "heading": "When Should Recall Dominate Precision?",
      "body": "Prioritize Recall (`>= 90–98%`) whenever missing an event is severely costlier than a mild follow-up alert: cancer biopsy pre-screens, suicidal crisis detection, ₹1,00,000 wire theft detection, defective brake inspections, and student dropout alerts."
    }
  ],
  "metaphors": [
    {
      "icon": "🕸️",
      "title": "Fine-Mesh Fishing Net Coverage",
      "text": "If 50 prized Hilsa fish swim in the Hooghly pond (`TP + FN = 50`) and your net catches 45 (`TP = 45`), Recall = `45/50 = 90%`—regardless of how much driftwood (FP) tags along!"
    },
    {
      "icon": "🔬",
      "title": "Airport Baggage X-Ray First Screen",
      "text": "Better to flag 3 harmless umbrellas for hand search (`FP`) than let 1 forbidden lithium bomb board unchecked (`FN`) -> airport screeners tune sky-high Recall first!"
    },
    {
      "icon": "↔️",
      "title": "Row-Wise Reality Percentage",
      "text": "Think horizontally along the `Actual = 1` row: out of every 100 true sick/fraud cases walking in, how many walked out caught?"
    }
  ],
  "comparisonTable": {
    "headers": [
      "Change Applied",
      "Effect on Recall (TPR)",
      "Effect on Precision (PPV)",
      "Effect on Specificity (TNR)"
    ],
    "rows": [
      [
        "Lower Threshold τ (0.50 -> 0.20)",
        "Increases (fewer FNs)",
        "Usually Drops (more FPs)",
        "Drops (more FPs)"
      ],
      [
        "Raise Threshold τ (0.50 -> 0.85)",
        "Drops (more FNs)",
        "Usually Increases (fewer FPs)",
        "Increases (fewer FPs)"
      ],
      [
        "Predict All = 1 Dummy",
        "100.0% (Fake!)",
        "Equals tiny base Prevalence",
        "0.0% (Total false alarm!)"
      ],
      [
        "Better Discriminating Features",
        "Increases!",
        "Increases Simultaneously!",
        "Increases Simultaneously!"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Sensitivity / Hit Rate",
      "definition": "Clinical/radar synonyms for Recall (`TP / (TP + FN)`).",
      "relevance": "Standard term on medical & ROC plots (`TPR`)."
    },
    {
      "term": "Actual Positive Support",
      "definition": "Fixed ground-truth count `P = TP + FN`.",
      "relevance": "Recall denominator—never varies with model choice."
    },
    {
      "term": "Prevalence Invariance of Recall",
      "definition": "`TP / (TP + FN)` cancels `P(1)` in conditional `P(Pred=1 | Actual=1)`, staying stable if negative population scales.",
      "relevance": "Wait: whereas Precision shifts wildly when N_neg multiplies, Sensitivity/Recall holds steady!"
    },
    {
      "term": "Recall@K",
      "definition": "Fraction of ALL relevant items retrieved within top K ranked recommendations.",
      "relevance": "Crucial for search/RAG retrieval evaluation."
    }
  ],
  "studioMode": "confusion",
  "formulas": [
    {
      "name": "Recall Definition",
      "equation": "Recall = TP / (TP + FN) = P(Predicted = 1 | Actual = 1)",
      "notes": "Complement of Miss Rate (`FNR = 1 - Recall`)."
    },
    {
      "name": "Conservation Link to FNR",
      "equation": "Recall + FNR = 1.000   (i.e. TP/(TP+FN) + FN/(TP+FN) = 1)",
      "notes": "85% Recall directly means 15% of actual positives slipped past!"
    },
    {
      "name": "Recall@Threshold Cutoff Monotonicity",
      "equation": "τ_low ≤ τ_high  ⇒  Recall(τ_low) ≥ Recall(τ_high)",
      "notes": "Recall ALWAYS behaves monotonically non-increasing as threshold τ climbs!"
    },
    {
      "name": "F2 Score (Recall-Heavy Harmonic)",
      "equation": "F_2 = (5 · Precision · Recall) / (4 · Precision + Recall)",
      "notes": "Selects models prioritizing Recall cleanly without letting Precision fall to zero."
    }
  ],
  "caseStudies": [
    {
      "location": "Jadavpur Dengue Triage",
      "title": "100% Sensitivity Dummy Caught by Specificity",
      "detail": "Labelling every fever patient Positive hit 100% Recall (`FN=0`) yet jammed hospital beds (`Specificity=0%`); tuning `τ=0.30` balanced `94% Recall` with `84% Specificity`."
    },
    {
      "location": "Barrackpore Tuition Student Risk",
      "title": "Why Lowering `τ` From 0.50 to 0.30 Saved 9 Dropouts",
      "detail": "At `τ=0.50`, Recall was only `55%` (missing 9 at-risk students!). Lowering to `0.30` boosted Recall to `90%` so early remedial guidance reached almost everyone."
    },
    {
      "location": "Kolkata Legal Compliance Audit",
      "title": "Fixed Sensitivity Across Branches",
      "detail": "Unlike Precision (which fluctuated between small and large bank branches), Fraud Detector Recall stayed consistently around `88%` across every branch size."
    },
    {
      "location": "Naihati Railway Signal Alert",
      "title": "Monitor `Recall = 1.00` Constraint With Cost Cap",
      "detail": "Optimizing `Precision subject to Recall >= 0.98` found the tightest safety operating point cleanly."
    }
  ],
  "pitfalls": [
    "Computing Recall using Predicted Positives `(TP+FP)` instead of Real Positives `(TP+FN)`!",
    "Reporting `Recall = 100%` proudly when a model simply predicts Positive on almost everything (`Precision = 5%`).",
    "Forgetting that Recall IS monotonic across τ while Precision is NOT always strictly monotonic.",
    "Passing `y_pred, y_true` in reverse to `recall_score()`, silently getting Precision instead!"
  ],
  "bestPractices": [
    "Report **Recall alongside Precision** (and `F1` / `F2`) on every evaluation summary.",
    "Verify `Recall(τ)` decreases smoothly across rising thresholds `0.1 -> 0.9` as a quick code check.",
    "Inspect missing cases (`FN = (y_true==1) & (y_pred==0)`) to uncover domain edge cases missed by features.",
    "Check both **TPR (Recall)** and **TNR (Specificity)** when generalizing diagnostic tests across hospitals of varying prevalence."
  ],
  "hintPrompt": "Notice an amazing mathematical contrast: when test disease prevalence shifts from 20% to 1%, **Precision** plunges sharply—why do **Recall (Sensitivity)** and **Specificity** stay practically unchanged?",
  "diagnosticQuestions": [
    {
      "id": 1,
      "scenario": "Among `50` actual fraudulent UPI claims (`y_true=1`), the engine blocked `41` (`TP=41`) and approved `9` (`FN=9`), while wrongly flagging `14` normal users (`FP=14`). What is Recall?",
      "options": [
        {
          "label": "A",
          "text": "41 / (41 + 9) = 41 / 50 = 82.0%"
        },
        {
          "label": "B",
          "text": "41 / (41 + 14) = 74.5%"
        },
        {
          "label": "C",
          "text": "9 / 50 = 18.0%"
        },
        {
          "label": "D",
          "text": "41 / 64 = 64.1%"
        }
      ],
      "correct": "A",
      "explanation": "Recall divides TP by Real Actual Positives (`TP + FN = 41 + 9 = 50`) -> 82.0%."
    },
    {
      "id": 2,
      "scenario": "How can a useless classifier achieve `100.0%` Recall on ANY dataset without learning a single pattern?",
      "options": [
        {
          "label": "A",
          "text": "Simply predict Positive (`1`) for every single test input (`FN = 0` -> `Recall = 100%`, Precision drops to prevalence!)"
        },
        {
          "label": "B",
          "text": "Predict Negative (`0`) for every input"
        },
        {
          "label": "C",
          "text": "Set threshold τ = 1.0"
        },
        {
          "label": "D",
          "text": "Only predict 1 confident case"
        }
      ],
      "correct": "A",
      "explanation": "Flagging everyone produces zero False Negatives (`100%` Recall) at the price of flooding False Positives."
    }
  ],
  "labFileName": "recall_lab.py",
  "teacherNote": "Have Swadeep compare the two classic curve axes side-by-side: **ROC** plots `Recall (TPR)` on **Y** vs `FPR` on X, whereas **PR Curve** plots `Precision` on Y vs `Recall` on **X**!"
};

export default function Topic9() {
  return (
    <ClsEvalTopicShell
      {...TOPIC_DATA}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
