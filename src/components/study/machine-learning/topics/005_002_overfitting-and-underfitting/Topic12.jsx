import React from "react";
import OverfitTopicShell from "../../overfit-underfit/OverfitTopicShell";
import labCode from "./topic12_files/worked_example_1_detecting_overfitting_in_a_decision_tree_lab.py?raw";
import noteText from "./topic12_files/topic12_note.txt?raw";
import { questions } from "./topic12_files/topic12_questions.js";

const TOPIC_DATA = {
  "topicIndex": 12,
  "title": "Worked Example 1: Detecting overfitting in a decision tree",
  "badgeCategory": "Forensic Walkthrough • Diagnosing & Fixing a Broken Tree Model",
  "heroSummary": "Follow a complete forensic audit detecting severe overfitting inside an existing Decision Tree model (`Train = 100%, Test = 67%, 58 tiny leaves on N=180`): inspect structural bloat (`get_depth`, `get_n_leaves`, `N/leaves = 3.1`), verify biased MDI vs Test Permutation Importance, sweep pruning repairs via CV, and restore unseen Test accuracy cleanly!",
  "kpis": [
    {
      "label": "Broken Baseline",
      "value": "100% Tr / 67% Te",
      "sub": "Gap = +33% Overfit!"
    },
    {
      "label": "Structural Flag",
      "value": "3.1 Rows / Leaf",
      "sub": "58 fragmented leaves"
    },
    {
      "label": "Audit Fix",
      "value": "Depth + Leaf + Drop ID",
      "sub": "Pruned to 6 clean leaves"
    },
    {
      "label": "Fixed Performance",
      "value": "88% Tr / 86% Te",
      "sub": "+19% Test Lift!"
    }
  ],
  "whatWhyHowWhen": [
    {
      "heading": "What Multi-Signal Evidence Confirms Decision Tree Overfitting in Worked Example 1?",
      "body": "1) **Performance Audit**: `Train Acc = 100.0%` vs `CV / Test Acc = 67.2%` (`+32.8% gap!`); 2) **Structural Bloat Check**: `depth = 11`, `n_leaves = 58` over just `180` training rows (`3.1 rows/leaf`); 3) **Permutation vs MDI Check**: a noisy `RandomID_Code` column seized 28% MDI credit internally while contributing `<= 0%` on unseen Permutation Importance!"
    },
    {
      "heading": "Why Run Structural Audits (`get_depth, get_n_leaves, permutation`) Alongside Train-vs-Test Checks?",
      "body": "Metrics alone prove *that* overfitting happened; structural & permutation diagnostics expose **HOW** it happened (`tiny leaf count + noise column splits`) so you repair the exact root cause cleanly!"
    },
    {
      "heading": "How Does Step-by-Step Repair Proceed Without Touching Sealed `X_test`?",
      "body": "1) Drop useless `RandomID_Code` flagged by Validation Permutation (`+7% CV lift`); 2) Sweep `(max_depth, min_samples_leaf)` across 5-Fold Stratified CV (`pick depth=3, min_samples_leaf=10 -> 6 leaves, 30 rows/leaf`); 3) Confirm once cleanly on sealed `X_test` (`jumping ~67% -> ~86%+`!)."
    },
    {
      "heading": "When Should This Forensic Overfitting Checklist Run Automatically?",
      "body": "On EVERY tree prototype before presentation or deployment (`Train - Val > 6%` OR `N_train / n_leaves < 10` OR high CV `± Std` triggers immediate pruning + feature audit!)."
    }
  ],
  "metaphors": [
    {
      "icon": "🔬",
      "title": "4-Step Medical Diagnostic Lab",
      "text": "Temperature (`Train vs Test Gap`) spots fever -> Blood panel (`n_leaves, rows/leaf`) confirms infection -> X-Ray (`Permutation vs MDI`) locates culprit ID column -> Targeted medicine (`Prune + Drop`) restores health!"
    },
    {
      "icon": "⚖️",
      "title": "Before vs After Tree Footprint",
      "text": "Before: 58 sprawling brittle twigs barely averaging 3 rows each! After: 6 sturdy trunk rules backed by ~30 rows each!"
    },
    {
      "icon": "🚫",
      "title": "Never Treat Sealed Test as Scratchpad",
      "text": "Even during forensic debugging, run your repair sweeps cleanly on **5-Fold CV**, unlocking `X_test` ONLY to verify the final repaired model!"
    }
  ],
  "comparisonTable": {
    "headers": [
      "Audit Metric",
      "Unpruned Broken Tree (`v1`)",
      "Diagnosed Culprit",
      "Pruned + Cleaned Tree (`v2`)"
    ],
    "rows": [
      [
        "Train vs Test Accuracy",
        "`100.0%` vs `67.2%` (`+32.8%` gap)",
        "Noise memorization",
        "`88.9%` vs `86.7%` (`+2.2%` tight parity!)"
      ],
      [
        "Tree Depth & Leaf Count",
        "`Depth = 11`, `Leaves = 58`",
        "Unbounded `max_depth=None`",
        "`Depth = 3`, `Leaves = 6`"
      ],
      [
        "Avg Training Rows / Leaf",
        "`3.1` rows/leaf",
        "`min_samples_leaf = 1`",
        "`30.0` rows/leaf (`10x stronger support!`)"
      ],
      [
        "`RandomID_Code` Attribution",
        "MDI = `26%` (False signal!) / Perm = `-1%`",
        "High-cardinality distractor left in `X`",
        "Dropped cleanly -> zero wasted splits"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Leaf-Density Red Flag (`N_train / n_leaves`)",
      "definition": "Drops under `~5–8` whenever CART shreds training data into near-singleton boxes.",
      "relevance": "Fastest 1-line structural check detecting CART overfitting immediately."
    },
    {
      "term": "False MDI Attribution Trap",
      "definition": "Unpruned trees route thousands of noise/ID cuts, letting useless columns rack up 20%–30% biased training Gini importance.",
      "relevance": "Test Permutation Importance unmasks dead columns reliably."
    },
    {
      "term": "Pre-Repair Baseline Snapshot",
      "definition": "Recording `v1`'s exact Train/CV/Test + `n_leaves` stats before fixing (`proves quantitative improvement cleanly`).",
      "relevance": "Essential engineering accountability practice."
    },
    {
      "term": "Post-Repair Certification",
      "definition": "Single-pass scoring of repaired `v2` against untouched sealed `X_test` (`confirming real generalization recovery`).",
      "relevance": "Proves repair solved actual production vulnerability."
    }
  ],
  "studioMode": "treeDepth",
  "formulas": [
    {
      "name": "Leaf Support Diagnostic Ratio",
      "equation": "Support_Ratio = N_train / dt.get_n_leaves()   (v1: 180/58 = 3.1  vs  v2: 180/6 = 30.0)",
      "notes": "Aim cleanly >= 10–20 samples per terminal rule on tabular datasets."
    },
    {
      "name": "Overfitting Gap Reduction",
      "equation": "Gap_Reduction = (Train_v1 - Val_v1) - (Train_v2 - Val_v2)",
      "notes": "Shrinking `+33%` gap cleanly down to `+2%` WHILE raising `Val` from `67% -> 87%` confirms success!"
    },
    {
      "name": "Noise-Split Permutation Audit",
      "equation": "Perm_Drop_val(col) <= 0  AND  MDI_train(col) > 0.10   =>   REMOVE NOISE COLUMN!",
      "notes": "Mathematical smoking gun exposing high-cardinality noise overfitting."
    },
    {
      "name": "Brier Calibration Recovery",
      "equation": "Brier_v1 (singleton 0/1 extremes) >> Brier_v2 (smooth 30-row leaf probs)",
      "notes": "Repaired trees stop making 100% wrong guarantees."
    }
  ],
  "caseStudies": [
    {
      "location": "Student Enrollment Classifier Audit",
      "title": "Diagnosed `AccountHash` Split Leak Inside Depth-11 Tree",
      "detail": "Student presented `100%` Train score initially; checking `n_leaves=58` & `Perm_Drop` immediately pinpointed `AccountHash` stealing noisy cuts (`repaired Test: 67% -> 86%+`)."
    },
    {
      "location": "Kolkata Hospital Readmission Fix",
      "title": "`min_samples_leaf=1 -> 12` Raised Calibration & Recall Together",
      "detail": "Singleton overfit tails vanished, lifting unseen PR-AUC cleanly across all 5 Stratified folds."
    },
    {
      "location": "Retail Promo Response Audit",
      "title": "Checking Leaf Counts Caught Overfitting Even When Depth Looked Safe (`depth=5`)",
      "detail": "`depth=5` still permitted `29` fragile leaves on tiny `N=110` rows (`3.7 rows/leaf`)—adding `min_samples_leaf=10` cut leaves to `8` cleanly."
    },
    {
      "location": "Automated Tree-Health Unit Check",
      "title": "CI Alert Fired When `rows_per_leaf < 8`",
      "detail": "Automated check stopped unpruned regression commit before model registry promotion."
    }
  ],
  "pitfalls": [
    "Repairing strictly by lowering `max_depth=2` WITHOUT removing `RandomID` noise (`ID can still win Depth 1–2 cuts if unlucky!`).",
    "Calling an overfit repair successful if `Test` dropped `67% -> 60%` (`closing gap by inducing underfitting!`).",
    "Using `dt.feature_importances_` on the broken overfit tree to delete features (`false MDI credits noisy continuous cols above real binary flags!`).",
    "Iterating repairs by peeking at `X_test` instead of 5-Fold CV."
  ],
  "bestPractices": [
    "Run ALL THREE diagnostics together: `(Train vs CV Gap)`, `(Depth + Leaves + Rows/Leaf)`, AND `(Val Permutation vs Train MDI)`.",
    "Always inspect top 2 levels of `export_text(dt)` manually—if a noisy ID sits near depth 0 or 1, drop it upfront!",
    "Tune `(max_depth, min_samples_leaf, ccp_alpha)` on CV until both accuracy rises AND leaf support `>= 10–25` holds.",
    "Document Before/After table explicitly before final Test release."
  ],
  "hintPrompt": "Toggle `max_depth = None` vs `max_depth = 3` in the Tree Depth Inspector below to mimic Worked Example 1's Before (`62 leaves, 3.2 rows/leaf, 100% Tr / 71.5% Te`) vs After (`7 leaves, 28.6 rows/leaf, 88.5% Tr / 87.0% Te`) forensic recovery!",
  "diagnosticQuestions": [
    {
      "id": 1,
      "scenario": "In Worked Example 1, a broken CART tree (`N_train=180`) prints: `Train=100%, CV=67%, Leaves=58`, AND `RandomID` ranks #2 in `dt.feature_importances_` while scoring `-0.015` in held-out `permutation_importance`. What TWO actions diagnose and fix it cleanly?",
      "options": [
        {
          "label": "A",
          "text": "1) Drop `RandomID` immediately (`exposed by negative Permutation drop`); 2) Constrain `max_depth` & `min_samples_leaf` via 5-Fold CV (`raising avg rows/leaf cleanly from 3.1 -> >=10`)!"
        },
        {
          "label": "B",
          "text": "Keep `RandomID` because #2 MDI proves utility, and raise `max_depth` to `20`."
        },
        {
          "label": "C",
          "text": "Apply `StandardScaler()` to `RandomID` so `feature_importances_` scales evenly."
        },
        {
          "label": "D",
          "text": "Drop the target column `y`."
        }
      ],
      "correct": "A",
      "explanation": "Permutation exposes noisy continuous distractors that fool raw MDI, while leaf/depth caps halt singleton branching."
    },
    {
      "id": 2,
      "scenario": "Suppose after pruning, `Train` drops `100% -> 89%` while `CV` climbs `67% -> 86%` (`leaves: 58 -> 7`). Why is the slight `11%` drop in *Training* accuracy actually a **massive victory**?",
      "options": [
        {
          "label": "A",
          "text": "Because the eliminated `11%` on Training consisted strictly of **memorized noise & outlier flaws**, freeing the tree to jump `+19%` on genuinely unseen Validation data!"
        },
        {
          "label": "B",
          "text": "Actually a failure—`Train` must always remain >= 99%."
        },
        {
          "label": "C",
          "text": "Because `7` leaves means the model stopped learning early (`underfit`)."
        },
        {
          "label": "D",
          "text": "Only because `X_train` lost 11% of its rows."
        }
      ],
      "correct": "A",
      "explanation": "Surrendering fake training accuracy on irreducible label jitter restores high out-of-sample generalization."
    }
  ],
  "labFileName": "worked_example_1_detecting_overfitting_in_a_decision_tree_lab.py",
  "teacherNote": "Worked Example 1 gives you a repeatable forensic routine: **Measure Gap -> Check Leaves/Row Support -> Unmask Noise via Permutation -> Clean & Constrain on CV -> Verify Sealed Test Once!**"
};

export default function Topic12() {
  return (
    <OverfitTopicShell
      {...TOPIC_DATA}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
