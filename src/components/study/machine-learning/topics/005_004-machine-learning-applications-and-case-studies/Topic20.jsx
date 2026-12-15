import React from "react";
import ApplicationsTopicShell from "../../applications/ApplicationsTopicShell";
import labCode from "./topic20_files/mini_project_lab.py?raw";
import noteText from "./topic20_files/topic20_note.txt?raw";
import { questions } from "./topic20_files/topic20_questions.js";

const TOPIC_DATA = {
  "topicIndex": 20,
  "title": "Mini Project",
  "badgeCategory": "Capstone Integration • Full Production Blueprint, Multi-Model CV, Cutoff, Fairness & Drift",
  "heroSummary": "Your Module 5 Capstone **Mini Project** integrates every production skill into ONE verified engineering pipeline: **Framing & Sealed Temporal Test -> Leakage-Free 5-Fold CV Model Showdown (`Dummy vs Scaled LogReg vs Stump`) -> 1-SE Champion Selection -> Bayes Cost Cutoff -> Subgroup Fairness Audit -> Shadow PSI Monitor**!",
  "kpis": [
    {
      "label": "Gate 1",
      "value": "Sealed Future Test",
      "sub": "Locked before any EDA/Fit!"
    },
    {
      "label": "Gate 2",
      "value": "Fair CV Showdown",
      "sub": "Dummy vs LogReg vs Tree"
    },
    {
      "label": "Gate 3",
      "value": "Economics + Fairness",
      "sub": "Bayes tau* & DI >= 0.80"
    },
    {
      "label": "Gate 4",
      "value": "Model Card + PSI",
      "sub": "Ship safe + monitor drift"
    }
  ],
  "whatWhyHowWhen": [
    {
      "tag": "WHAT",
      "heading": "What Deliverable Checklist Defines a Complete Capstone ML Project?",
      "body": "Unlike university notebooks ending with `print(accuracy_score)`, your production Mini Project ships **5 mandatory engineering artifacts**: 1) Sealed Future Split + Leakage Audit; 2) Fair Paired 5-Fold CV Comparison (`Dummy + 2+ Diverse Models ± Std`); 3) Bayes Profit Threshold `tau*`; 4) Fairness Slice Report (`DI & ΔTPR`); 5) PSI Drift + Model Card!",
      "bulletPoints": [
        "Must clearly outperform Naive Heuristic & Dummy baseline across CV ± Std",
        "Serialized self-contained Pipeline (no raw unscored script assumptions)",
        "Complete Model Card & Fallback Rule documented cleanly"
      ]
    },
    {
      "tag": "WHY",
      "heading": "Why Integrated Capstone Verification Matters for Real Interviews & Industry",
      "body": "Recruiters & tech leads rarely ask candidates to re-derive K-Means loops—they judge whether you catch **target leaks, missing scaler pipelines, naive 0.50 cutoffs, subgroup disparate impact (`DI < 0.80`), and post-launch PSI drift** coherently in ONE system!",
      "bulletPoints": [
        "Proves mastery across Validation (`005_001`), Bias-Variance (`005_002`), Selection (`005_003`), & Case Governance (`005_004`)",
        "Transforms raw modeling code into defensible engineering portfolios",
        "Prepares students cleanly for real corporate ML code reviews"
      ]
    },
    {
      "tag": "HOW",
      "heading": "How the 6-Step Capstone Execution Protocol Runs Sequentially",
      "body": "Step 1: Define domain cost ratio (`C_FP vs C_FN`) & seal future Test holdout; Step 2: Strip post-event leaks & benchmark Baseline Floor; Step 3: Tune diverse Pipelines via shared 5-Fold CV; Step 4: Select simplest/fastest winner within `1 SE`; Step 5: Optimize `tau*`, refit full Train Pool -> Test ONCE + run `DI >= 0.80` Audit; Step 6: Package Pipeline + PSI threshold check!"
    },
    {
      "tag": "WHEN",
      "heading": "When a Mini Project Earns 'Production Ready' Release Sign-Off",
      "body": "Release passes strictly when: Test Profit > Baseline, Latency < SLA, Subgroup `DI >= 0.80` & `|ΔTPR|` narrow, Calibration Brier clean, Model Card drafted, and Fallback Circuit Breaker verified."
    }
  ],
  "metaphors": [
    {
      "title": "Solo Aviation Checkride vs Memorizing Cloud Diagrams",
      "text": "Passing Module 5 isn't reciting `accuracy = (TP+TN)/N`—your Mini Project proves you fly pre-flight checks, crosswind splits, cost instruments, and emergency fallback landings cleanly!"
    },
    {
      "title": "One Unbroken Chain of Evidence",
      "text": "Zero weak links: sealing X_test stops leakage, Pipeline stops skew, 1-SE stops bloat, Bayes tau* unlocks profit, DI protects people, and PSI protects longevity."
    }
  ],
  "comparisonTable": {
    "title": "Student Toy Notebook vs Capstone Production Mini Project",
    "headers": [
      "Checkpoint",
      "Typical Beginner Submission",
      "Module 5 Production Mini Project"
    ],
    "rows": [
      [
        "Splitting & Leakage",
        "`scaler.fit_transform(X_all)` -> Random Split",
        "Temporal Seal + Zero Post-Event Columns + Fold-Isolated Scaling"
      ],
      [
        "Model Selection",
        "Run 1 default model, keep if Accuracy > 85%",
        "Dummy Floor vs Scaled LogReg vs Tree (`PR-AUC ± Std` + `1-SE` Rule)"
      ],
      [
        "Threshold & Business Value",
        "Fixed `0.50` probability cutoff blindly",
        "Derived `tau* = C_FP/(C_FP+C_FN)` proving positive Net Profit"
      ],
      [
        "Governance & Monitoring",
        "Zero fairness check, zero drift monitor, zero docs",
        "Four-Fifths `DI >= 0.80` Audit + PSI Alert Gate + Model Card"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "End-to-End Sign-Off Checklist",
      "definition": "Pre-release gate verifying Beat-Baseline, 1-SE Parsimony, Calibration, Fairness (`DI`), SLA Latency, & Rollback.",
      "relevance": "Defines true engineering readiness."
    },
    {
      "term": "Pipeline Serialization",
      "definition": "Saving complete preprocessing + tuned model + calibrated cutoff together inside one deployable artifact.",
      "relevance": "Guarantees zero inference skew."
    },
    {
      "term": "Pre-Mortem Audit",
      "definition": "Team exercise imagining why the launched project failed catastrophically 6 months later to spot missing guards upfront.",
      "relevance": "Uncovers proxy & concept drift risks."
    },
    {
      "term": "Capstone Defense",
      "definition": "Presenting metrics, error analysis slices, cost justification, and Model Card limits crisply to reviewers.",
      "relevance": "Mirrors real ML design review."
    }
  ],
  "studioMode": "lifecycle",
  "formulas": [
    {
      "name": "Full Production Sign-Off Gate",
      "equation": "Ship iff: CV_Win > Rule_Base  AND  Latency <= SLA  AND  DI >= 0.80  AND  PSI_Mon_Ready",
      "note": "Unifies predictive lift, speed, ethics, and operational resilience in one pass!"
    },
    {
      "name": "1-SE Selection + Final Refit Rule",
      "equation": "Pick simplest model inside [Best_CV - SE] -> Refit 100% Train_Pool -> Certify ONCE on Sealed X_test",
      "note": "Balances Occam's Razor against single-shot uncontaminated test certification."
    }
  ],
  "caseStudies": [
    {
      "domain": "Capstone Blueprint (Credit + Retention Hybrid)",
      "title": "Full 6-Gate Pipeline Passed All Assertions in Pure NumPy",
      "detail": "Benchmarked Majority Dummy, Threshold Rule, Scaled Ridge-Logistic (`1-SE` winner), and verified sealed holdout Net Profit + `DI >= 0.80` + Live PSI.",
      "outcome": "Zero leakage, reproducible artifacts, and executive-ready ROI + fairness certification."
    },
    {
      "domain": "Interview Portfolio Showcase",
      "title": "Turning Kaggle Tables Into Real Production Architecture Repos",
      "detail": "Candidates adding a concise Model Card, Fairness Slice Table, Cost Cutoff Curve, & Drift Monitor stand out immediately in interviews.",
      "outcome": "Demonstrates senior systems judgment cleanly over pure syntax."
    }
  ],
  "pitfalls": [
    "Tuning threshold `tau*` OR hyperparameters directly against the final Sealed Test set (`backtracking bias`).",
    "Forgetting to include `Dummy / Simple Rule Baseline` inside the comparison leaderboard.",
    "Claiming 'Zero Bias' without reporting actual computed Subgroup `DI` and `ΔTPR` numbers."
  ],
  "bestPractices": [
    "Follow all 6 Gates sequentially inside one clean script (`Temporal Seal -> CV Leaderboard -> 1-SE -> Bayes Cutoff -> Fairness DI -> PSI Monitor`).",
    "Write automated Python assertions checking `DI >= 0.80`, `Profit > Baseline`, and `PSI < 0.10` before shipping!",
    "Pair code with a clear 1-page Model Card explaining boundaries and fallback rules."
  ],
  "hintPrompt": "Inspect the Governance & Drift Studio below AND run Topic 20's full 6-Gate Capstone `mini_project_lab.py` to see every Module 5 checkpoint pass in one script!",
  "diagnosticQuestions": [
    {
      "id": "t20_d1",
      "scenario": "During your Mini Project defense, a reviewer asks why you shipped Regularized Logistic (`CV PR-AUC = 0.84 ± 0.015, 0.04ms, full Reason Codes`) over 500-Tree Ensemble (`0.848 ± 0.016, 14ms`). Best answer?",
      "options": [
        {
          "label": "A",
          "text": "1-SE Rule! `+0.008` gap sits comfortably inside 1 Standard Error noise while Logistic runs 350x faster with exact transparent Reason Codes"
        },
        {
          "label": "B",
          "text": "Because Random Forests only work on integers"
        },
        {
          "label": "C",
          "text": "Because you didn't install matplotlib"
        },
        {
          "label": "D",
          "text": "Because Logistic Regression gets 100% Training Accuracy"
        }
      ],
      "correct": "A",
      "explanation": "Statistically tied models within `1 SE` always favor the simpler, faster, auditable family."
    },
    {
      "id": "t20_d2",
      "scenario": "Which single checklist sequence represents the ONLY leak-free Capstone workflow?",
      "options": [
        {
          "label": "A",
          "text": "Seal Temporal X_test -> 5-Fold Pipeline CV Showdown -> 1-SE Winner + Bayes tau* -> Refit Train_Pool -> Certify ONCE on X_test + Fairness/PSI audit"
        },
        {
          "label": "B",
          "text": "Scale X_all -> Select top 10 features on X_all -> GridSearch directly on X_test -> Deploy fold 1"
        },
        {
          "label": "C",
          "text": "Drop `Dummy` baseline -> Optimize 0.50 cutoff Accuracy -> Ignore DI & PSI"
        },
        {
          "label": "D",
          "text": "Train on future months -> Test backwards on past months"
        }
      ],
      "correct": "A",
      "explanation": "Every transformation, tune, threshold, and fairness test stays strictly isolated prior to one-shot final holdout certification."
    }
  ],
  "labFileName": "mini_project_lab.py",
  "teacherNote": "Congratulations on reaching the Module 5 Capstone! Combine technical rigor (`leak-free CV, 1-SE, calibration`), commercial clarity (`Bayes profit, WAPE/PR-AUC`), ethical stewardship (`DI, privacy, appeal`), and operational resilience (`PSI, Kill-Switch`)."
};

export default function Topic20() {
  return (
    <ApplicationsTopicShell
      {...TOPIC_DATA}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
