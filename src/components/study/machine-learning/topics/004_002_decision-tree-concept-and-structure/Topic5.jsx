import React from "react";
import DtTopicShell from "../../decision-tree/DtTopicShell";
import labCode from "./topic5_files/leaf_node_lab.py?raw";
import noteText from "./topic5_files/topic5_note.txt?raw";
import questions from "./topic5_files/topic5_questions.js";

const TOPIC_DATA = {
  "topicIndex": 5,
  "title": "Leaf node",
  "badgeCategory": "Tree Anatomy 4 • Terminal Verdict Buckets",
  "heroSummary": "A Leaf Node (`Terminal Node`) is the final destination at the end of a root-to-leaf path—performing zero further splits and directly emitting the model's prediction (`Class Vote` / `Probability` / `Numeric Mean`).",
  "kpis": [
    {
      "label": "Outgoing Branches",
      "value": "ZERO (Terminal)",
      "sub": "Stops dividing permanently"
    },
    {
      "label": "Output (Class)",
      "value": "Majority Class + P(c)",
      "sub": "Mode & empirical confidence"
    },
    {
      "label": "Output (Regr.)",
      "value": "Leaf Mean ŷ",
      "sub": "Piecewise flat prediction"
    },
    {
      "label": "Ideal Health",
      "value": "Pure Yet Populated",
      "sub": "Beware `n=1` outlier leaves!"
    }
  ],
  "whatWhyHowWhen": [
    {
      "heading": "What Is a Leaf Node?",
      "body": "The terminal node (`children == None`) at the bottom of a branch path. Every incoming training or test example eventually rests inside ONE unique Leaf that assigns its final verdict."
    },
    {
      "heading": "Why Aren't All Leaf Nodes 100% Pure in Well-Tuned Trees?",
      "body": "Real-world datasets hold irreducible overlap & label noise! Trying to force EVERY Leaf down to `[10 PASS, 0 FAIL]` creates deep brittle `n=1` leaves (`severe overfitting`), whereas `[18 PASS, 1 FAIL]` (`95%` confident) generalizes wonderfully!"
    },
    {
      "heading": "How Does a Leaf Compute Classification Probability (`predict_proba`)?",
      "body": "Simply divides class count inside that leaf by leaf population `n_L`: a leaf with `[16 PASS, 4 FAIL]` outputs `P(PASS) = 0.80, P(FAIL) = 0.20` and predicts `PASS`!"
    },
    {
      "heading": "When Should a Leaf Node Hold `min_samples_leaf >= 5`?",
      "body": "Always enforce sensible minimum leaf population (`min_samples_leaf=5..20`) on noisy tabular data so probability estimates stay statistically stable rather than memorizing individual rows."
    }
  ],
  "metaphors": [
    {
      "icon": "🏷️",
      "title": "Final Shipping Bin at a Sorting Center",
      "text": "Parcels ride chutes down branches until landing inside one final labeled destination bin (`Kolkata North`, `Howrah`)—zero switches beyond the bin!"
    },
    {
      "icon": "📊",
      "title": "Micro-Poll Inside One Bucket",
      "text": "Even if a leaf holds `[9 Yes, 1 No]`, it predicts `Yes` with `90%` empirical confidence—no false `100%` arrogance!"
    },
    {
      "icon": "🧱",
      "title": "Constant-Height Tile in Regression",
      "text": "In regression trees, every leaf behaves like a flat roof tile predicting its exact mean `₹` price across that rectangle."
    }
  ],
  "comparisonTable": {
    "headers": [
      "Leaf State",
      "Example Class Counts",
      "Majority Prediction",
      "Empirical Prob",
      "Diagnostic Assessment"
    ],
    "rows": [
      [
        "Healthy Pure Leaf",
        "`[18 PASS, 0 FAIL]`",
        "`PASS`",
        "`1.00`",
        "Ideal crisp separation if `n` stays healthy!"
      ],
      [
        "Healthy Impure (Regularized)",
        "`[18 PASS, 2 FAIL]`",
        "`PASS`",
        "`0.90`",
        "Excellent noisy-world generalization (`min_samples_leaf` stopped noise split)!"
      ],
      [
        "Ambiguous Mixed Leaf",
        "`[11 PASS, 10 FAIL]`",
        "`PASS`",
        "`0.52`",
        "Features exhausted or stopped early by shallow `max_depth`"
      ],
      [
        "Overfit Memorized Leaf",
        "`[0 PASS, 1 FAIL]`",
        "`FAIL`",
        "`1.00` (fragile!)",
        "Dangerous 1-sample leaf memorizing noise! Prune!"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Terminal Verdict (`argmax` / `mean`)",
      "definition": "Final class or scalar regression value cached cleanly inside each Leaf.",
      "relevance": "Zero computation needed at leaf hit!"
    },
    {
      "term": "`min_samples_leaf`",
      "definition": "Hyperparameter banning any split that leaves fewer than `M` observations inside a child leaf.",
      "relevance": "Top single parameter smoothing noisy probability spikes!"
    },
    {
      "term": "Pure Leaf (`Impurity = 0`)",
      "definition": "Leaf holding training observations from strictly one single class (`[11 FAIL, 0 PASS]`).",
      "relevance": "Goal of splits, balanced against leaf size."
    },
    {
      "term": "Leaf Density / Population (`n_L`)",
      "definition": "Exact count of training records routed into Leaf `L`.",
      "relevance": "Confidence reliability indicator."
    }
  ],
  "studioMode": "anatomy",
  "formulas": [
    {
      "name": "Leaf Class Probability Vector",
      "equation": "P(y = c | Leaf L) = N_{L, c} / N_L",
      "notes": "Sum across all classes equals 1.0."
    },
    {
      "name": "Leaf Entropy / Gini Impurity",
      "equation": "Gini(L) = 1 − Σ_c P(c | L)²",
      "notes": "Pure leaf `[18, 0]` gives `1 - 1^2 = 0.000`."
    },
    {
      "name": "Regression Leaf MSE Loss",
      "equation": "MSE(L) = (1 / N_L) Σ_{i ∈ L} (y_i − ȳ_L)²",
      "notes": "Predicts constant scalar average `ȳ_L` cleanly."
    },
    {
      "name": "Laplace-Smoothed Leaf Probability (Small N Guard)",
      "equation": "P_smooth(c | L) = (N_{L, c} + 1) / (N_L + K_classes)",
      "notes": "Avoids misleading 100.0% certainty on tiny `n_L = 1` leaves!"
    }
  ],
  "caseStudies": [
    {
      "location": "Barrackpore Coding Academy",
      "title": "Why Stopping at `[18 PASS, 1 FAIL]` Beat Splitting Further",
      "detail": "Chasing that 1 odd outlier (`student fell sick on exam day`) required 2 extra noisy splits on BirthMonth—stopping left clean `95%` trust!"
    },
    {
      "location": "Kolkata FinTech Loan Risk",
      "title": "Calibrating Decision Cutoffs From Impure Leaves",
      "detail": "A leaf holding `[30 Repaid, 10 Defaulted]` (`25% default probability`) triggered automatic loan Rejection under conservative `20%` risk policy—even though `Majority` was Repaid!"
    },
    {
      "location": "Howrah Housing Valuation",
      "title": "Flat Staircase Warning on Extreme Penthouse",
      "detail": "Max observed leaf mean was `₹1.4 Crore`; unseen `₹5 Crore` palace still fell cleanly into that top `₹1.4 Cr` leaf!"
    },
    {
      "location": "Shyamnagar E-Commerce Churn",
      "title": "Using `min_samples_leaf=25` for Stable Confidence",
      "detail": "Raising `min_samples_leaf` eliminated wild `0% / 100%` probability swings in weekly churn dashboards."
    }
  ],
  "pitfalls": [
    "Assuming a Leaf MUST output `100%` pure single class to be valid (`well-pruned trees often stop gracefully at 85%–95% purity!`).",
    "Allowing `n_L = 1` leaves in production classification models (`extreme variance & terrible probability calibration!`).",
    "Forgetting that `predict()` always uses `0.50` majority vote in binary leaves, even when business cost favors `0.25` via `predict_proba()`!",
    "Counting a Leaf Node toward `max_depth` splits—Leaves don't split further."
  ],
  "bestPractices": [
    "Always inspect leaf sample counts (`value = [n_0, n_1]`) alongside majority labels.",
    "Set `min_samples_leaf >= 5` (or 1–2% of dataset size) as a baseline regularizer on tabular tasks.",
    "Use `predict_proba(X)` when false positives vs false negatives carry asymmetric rupee/safety costs.",
    "Convert Leaves cleanly into explicit numbered Business Personas or Rule Tables."
  ],
  "hintPrompt": "Check the Leaf holding `[18 PASS, 1 FAIL]` in our Topic 0 simulator! Why does `predict_proba` emit `94.7%` confidence rather than `100%`?",
  "diagnosticQuestions": [
    {
      "id": 1,
      "scenario": "A terminal Leaf holds `[35 Safe Loans, 15 Default Loans]`. What does `.predict()` vs `.predict_proba()[:, 1]` output for this leaf?",
      "options": [
        {
          "label": "A",
          "text": "`.predict()` outputs `Safe (0)` by majority (`35 > 15`), while `predict_proba(Default)` returns `0.30` (`15 / 50`)!"
        },
        {
          "label": "B",
          "text": "Outputs `Default (1)` and `0.70`"
        },
        {
          "label": "C",
          "text": "Refuses to predict until split further"
        },
        {
          "label": "D",
          "text": "Outputs `0.50 / 0.50` tie"
        }
      ],
      "correct": "A",
      "explanation": "Default hard threshold cuts at 50%, while exact empirical class counts populate `predict_proba`!"
    },
    {
      "id": 2,
      "scenario": "If an unpruned tree builds 300 Leaves where `120` leaves hold only `n = 1` training row (`[1, 0]`), what diagnosis applies immediately?",
      "options": [
        {
          "label": "A",
          "text": "Severe Overfitting (`memorized noise in isolated singletons`—raise `min_samples_leaf` or prune!)"
        },
        {
          "label": "B",
          "text": "Severe Underfitting—increase depth further"
        },
        {
          "label": "C",
          "text": "Optimal probability calibration"
        },
        {
          "label": "D",
          "text": "Missing root node"
        }
      ],
      "correct": "A",
      "explanation": "Micro-leaves of size 1 represent pure variance memorization."
    }
  ],
  "labFileName": "leaf_node_lab.py",
  "teacherNote": "Focus carefully on Leaf node (Tree Anatomy 4 • Terminal Verdict Buckets). Notice how Decision Trees keep native INR and percentage units readable without StandardScaler, always conserve sample counts across branches, and require regularizing depth or pruning ccp_alpha to stop memorizing noise. Step through the attached Python lab line by line before advancing."
};

const Topic5 = () => (
  <DtTopicShell
    {...TOPIC_DATA}
    labCode={labCode}
    noteText={noteText}
    questions={questions}
  />
);

export default Topic5;
