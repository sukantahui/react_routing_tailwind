import React from "react";
import DtPracticeTopicShell from "../../dt-practice/DtPracticeTopicShell";
import labCode from "./topic3_files/prediction_lab.py?raw";
import noteText from "./topic3_files/topic3_note.txt?raw";
import { questions } from "./topic3_files/topic3_questions.js";

const TOPIC_DATA = {
  "topicIndex": 3,
  "title": "Prediction",
  "badgeCategory": "Inference Engine • predict(), predict_proba(), Cutoff Tuning & .apply()",
  "heroSummary": "Once fitted, `predict()` routes unseen samples down `dt.tree_` in blazing `O(depth)` time—emitting discrete majority labels (`predict`), exact leaf empirical fractions (`predict_proba` supporting custom business risk thresholds!), or leaf IDs (`apply`) with clamped flat bounds.",
  "kpis": [
    {
      "label": "Hard Vote",
      "value": "dt.predict(X_te)",
      "sub": "Default > 0.50 cutoff"
    },
    {
      "label": "Soft Odds",
      "value": "dt.predict_proba(X_te)",
      "sub": "Empirical leaf class share"
    },
    {
      "label": "Thresholding",
      "value": "p[:, 1] >= tau",
      "sub": "Align cutoff with costs!"
    },
    {
      "label": "Leaf Routing",
      "value": "dt.apply(X_te)",
      "sub": "Returns terminal leaf IDs"
    }
  ],
  "whatWhyHowWhen": [
    {
      "heading": "What Happens Inside `dt.predict(x_new)`?",
      "body": "Starting strictly at Node `0` (Root), evaluates `x_new[feature[0]] <= threshold[0]`: jumps immediately to `children_left` (`True`) or `children_right` (`False`) down 1 path until hitting sentinel `-1` (`Leaf`), returning that Leaf's majority vote cleanly!"
    },
    {
      "heading": "Why Is `predict_proba()` Superior to Blind `predict()` on Medical & Credit Risk?",
      "body": "`predict()` hardcodes cutoff `>= 0.50`. In banking or oncology, a Leaf holding `[70% Safe, 30% Default]` predicts `'Safe'` under `0.50`—yet `predict_proba()` reveals **`30%` risk**, letting your policy reject whenever `P(Default) >= 0.20`!"
    },
    {
      "heading": "How Does `DecisionTree` Handle Extreme Out-of-Range Unseen Test Values (`e.g. ₹1 Crore Income` vs `max train ₹90k`)?",
      "body": "Unlike polynomials shooting upward to infinity, trees compare `1,00,00,000 <= t` (`False`), route safely into the top-right outer Leaf, and output that outer Leaf's bounded training prediction (`flat bounded clamping`)."
    },
    {
      "heading": "When Should We Use `dt.apply()` or `dt.decision_path()`?",
      "body": "`dt.decision_path(X)` returns the sparse binary mask highlighting EVERY ancestor node visited by sample `X` (powers automated explanation logs!); `dt.apply(X)` outputs exact leaf IDs (`enabling downstream Leaf-OneHot encoding`)."
    }
  ],
  "metaphors": [
    {
      "icon": "🚦",
      "title": "Pinball Routing Down Fixed Pegs",
      "text": "Each test input drops into the top slot (`Root`) and bounces cleanly down fixed left/right chutes in microseconds—zero retraining ever!"
    },
    {
      "icon": "🎚️",
      "title": "Risk Slider (`tau`) Over `predict_proba`",
      "text": "Instead of hard-coding `'50/50 Majority Wins'`, sliding cutoff `tau` down to `0.25` catches high-risk alerts earlier without retraining the tree!"
    },
    {
      "icon": "🧱",
      "title": "Flat Terrace Guardrail Against Unseen Extremes",
      "text": "Walking off the top of the staircase stays flat on the top terrace instead of plunging off into unbounded extrapolation."
    }
  ],
  "comparisonTable": {
    "headers": [
      "Prediction Method",
      "Output Type",
      "Best Use Case"
    ],
    "rows": [
      [
        "`dt.predict(X_new)`",
        "1D discrete class (`0 / 1`) or float",
        "Standard `0.50` accuracy / symmetric-cost evaluation"
      ],
      [
        "`dt.predict_proba(X_new)`",
        "2D probabilities `(N, C)` summing `1.0`",
        "ROC-AUC, Precision-Recall curves, cost-adjusted risk cutoffs (`>= tau`)"
      ],
      [
        "`dt.apply(X_new)`",
        "1D terminal Leaf IDs `(N,)`",
        "Grouping records hitting same path / feature engineering"
      ],
      [
        "`dt.decision_path(X_new)`",
        "Sparse `(N, total_nodes)` visit matrix",
        "Generating per-customer compliance audit explanations cleanly!"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Probability Calibration / Fragility",
      "definition": "Unpruned `n=1` leaves emit fake `0.00 / 1.00` probabilities (`poor calibration`); `min_samples_leaf >= 10` restores smooth empirical odds.",
      "relevance": "Check Brier score / reliability curve before setting strict risk cutoffs!"
    },
    {
      "term": "Decision Threshold (`tau`) Tuning",
      "definition": "Predicting Positive iff `predict_proba(X)[:, 1] >= tau` (`e.g. tau = 0.25` for fraud recall).",
      "relevance": "Separates probability ranking from operational decision action!"
    },
    {
      "term": "Flat Extrapolation Clamp",
      "definition": "Any unseen feature exceeding training bounds takes the outermost leaf's constant training label/mean.",
      "relevance": "Protects Classification safely; limits Regression upward trend forecasts!"
    },
    {
      "term": "`decision_path()` Audit Matrix",
      "definition": "Boolean CSR matrix showing exact `[Root -> Internal -> Leaf]` indices traversed by an applicant.",
      "relevance": "Instant compliance trace generator!"
    }
  ],
  "studioMode": "pipeline",
  "formulas": [
    {
      "name": "Empirical Leaf Probability Formula",
      "equation": "predict_proba(x)_c = count(y_train == c  inside matching Leaf L) / n_L",
      "notes": "Verify column index order with `dt.classes_` first!"
    },
    {
      "name": "Cost-Adjusted Prediction Cutoff",
      "equation": "ŷ_custom(x) = 1   iff   predict_proba(x)[:, pos_idx] ≥ τ   (else 0)",
      "notes": "Default `dt.predict` simply uses `τ = 0.50`."
    },
    {
      "name": "Single-Sample Latency Bound",
      "equation": "Comparisons per sample = Path_Length(x) ≤ dt.get_depth()",
      "notes": "Independent of `N_train` size completely!"
    },
    {
      "name": "Piecewise Constant Regression Clamp",
      "equation": "x > max(X_train)  ⇒  ŷ(x) == ŷ(Leaf_{rightmost})",
      "notes": "Zero extrapolation slope outside training hyperbox."
    }
  ],
  "caseStudies": [
    {
      "location": "Kolkata Micro-Finance Desk",
      "title": "Lowering Fraud Alert Cutoff `tau` From `0.50` to `0.25` Saved ₹14L",
      "detail": "Without retraining the tree, shifting `predict_proba[:, Default] >= 0.25` flagged risky `[70% Safe, 30% Default]` leaves immediately for manual officer check!"
    },
    {
      "location": "Barrackpore Medical Clinic",
      "title": "Fixing Overconfident `1.00 / 0.00` Screening Odds",
      "detail": "Raising `min_samples_leaf=1` -> `15` turned spiky `[1/1]` probabilities into calibrated `[13/15 = 0.87]` odds usable by doctors."
    },
    {
      "location": "Compliance Trace API",
      "title": "Returning Human Rules Alongside JSON Verdict via `decision_path`",
      "detail": "Microservice looped over `decision_path(row).indices` printing exact triggered thresholds directly inside customer notices."
    },
    {
      "location": "Shyamnagar Retail Demand Tree",
      "title": "Regression Clamping Caught Holiday Volume Forecast Spike",
      "detail": "Holiday spike 2x above historical max capped flat inside outermost leaf—switched time trends to linear/hybrid boosting cleanly."
    }
  ],
  "pitfalls": [
    "Assuming column `1` of `predict_proba` is ALWAYS positive (`1` or `'PASS'`): check `dt.classes_` (`if target classes are ['FAIL', 'PASS'], col 1 IS 'PASS'; if ['Approved', 'Rejected'], col 1 IS 'Rejected'!!`).",
    "Evaluating `roc_auc_score(y_test, dt.predict(X_test))` using hard `0/1` `predict` instead of continuous `predict_proba(X_test)[:, 1]` (`crushes ROC-AUC granularity cleanly!`).",
    "Calling `predict([[80, 75, 1]])` cleanly (`note 2D double brackets! Single [80, 75, 1] crashes shape checks!`).",
    "Ignoring calibration fragility on small `n=1..3` unpruned leaves."
  ],
  "bestPractices": [
    "Always inspect `dt.classes_` before indexing `predict_proba[:, pos_col]` cleanly.",
    "Supply `predict_proba(X_test)[:, 1]` (continuous scores!) to `roc_auc_score` and Precision-Recall threshold sweeps.",
    "Wrap single observation predictions as `2D` (`[[val1, val2, val3]]` or single-row DataFrame preserving exact training column names!).",
    "Pair `.predict()` with readable reason-path logging via `decision_path()` on regulated domains."
  ],
  "hintPrompt": "Check `predict_proba(Repay)` inside our Live Prediction box above when `CIBIL = 740, Income = ₹25,000`: it drops to `28%` -> `DECLINE`! What if `CIBIL = 650, Collateral = True`? Jumps to `78%` -> `APPROVE (Secured)`!",
  "diagnosticQuestions": [
    {
      "id": 1,
      "scenario": "You fit `DecisionTreeClassifier()` on string targets `['Approved', 'Rejected']`. Which index column in `dt.predict_proba(X)[:, idx]` equals `P(Approved)`?!",
      "options": [
        {
          "label": "A",
          "text": "**Index `0`** (`sklearn sorts classes_ alphabetically: ['Approved', 'Rejected']`, so `idx 0` is `'Approved'` and `idx 1` is `'Rejected'`!)"
        },
        {
          "label": "B",
          "text": "Always Index `1` regardless of strings"
        },
        {
          "label": "C",
          "text": "Whichever class appeared first in row 0"
        },
        {
          "label": "D",
          "text": "`predict_proba` returns 1D vector only"
        }
      ],
      "correct": "A",
      "explanation": "CRITICAL bug trap! Always read `dt.classes_` instead of blindly hardcoding `[:, 1]` on string labels!"
    },
    {
      "id": 2,
      "scenario": "Why should `roc_auc_score(y_test, ...)` pass **`dt.predict_proba(X_test)[:, 1]`** instead of **`dt.predict(X_test)`**?",
      "options": [
        {
          "label": "A",
          "text": "`roc_auc_score` evaluates ranking across ALL probability thresholds `tau ∈ [0, 1]`; hard `0/1` `.predict()` collapses all nuance down to just 1 cutoff point!"
        },
        {
          "label": "B",
          "text": "`.predict()` throws TypeError inside `roc_auc_score`"
        },
        {
          "label": "C",
          "text": "`predict_proba` raises test accuracy automatically"
        },
        {
          "label": "D",
          "text": "Both produce identical exact ROC-AUC values"
        }
      ],
      "correct": "A",
      "explanation": "Continuous leaf probability rankings trace complete ROC curves accurately."
    }
  ],
  "labFileName": "prediction_lab.py"
};

export default function Topic3() {
  return (
    <DtPracticeTopicShell
      {...TOPIC_DATA}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
