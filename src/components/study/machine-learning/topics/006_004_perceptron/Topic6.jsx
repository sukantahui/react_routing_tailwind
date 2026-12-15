import React from "react";
import PerceptronTopicShell from "../../perceptron/PerceptronTopicShell";
import labCode from "./topic6_files/perceptron_output_lab.py?raw";
import noteText from "./topic6_files/topic6_note.txt?raw";
import questions from "./topic6_files/topic6_questions.js";

const topicData = {
  "topicIndex": 6,
  "title": "Perceptron output",
  "badgeCategory": "Inference • Binary Labels {0, 1}, Bipolar {-1, +1}, Signed Logit z & Margin Decision",
  "heroSummary": "The **Perceptron Output (`ŷ`)** transforms raw signed net input `z = w·x + b` into a crisp binary decision label (`{0, 1}` or `{-1, +1}`). Distinguishing raw unbounded **`decision_function` scores `z`** from discrete thresholded **`predict()` labels `ŷ`** is critical for multiclass One-vs-Rest tie-breaking and ROC ranking!",
  "kpis": [
    {
      "label": "Heaviside Range",
      "value": "ŷ ∈ {0, 1}",
      "sub": "Default boolean classification"
    },
    {
      "label": "Bipolar Range",
      "value": "ŷ ∈ {-1, +1}",
      "sub": "Margin inequality y·z > 0"
    },
    {
      "label": "Confidence Proxy",
      "value": "z / ||w||₂",
      "sub": "Signed Euclidean distance"
    },
    {
      "label": "Multiclass OvR",
      "value": "argmax_k z_k",
      "sub": "Picks highest raw logit z"
    }
  ],
  "whatWhyHowWhen": [
    {
      "tag": "WHAT",
      "heading": "Crisp Binary Labels vs. Continuous Signed Decision Scores",
      "body": "Every forward pass produces **two informative quantities**: the continuous raw affine score **`z = w·x + b`** (`decision_function`) and the discrete threshold output **`ŷ = 1 if z >= 0 else 0`** (`predict`). Notice `ŷ` discards *how far* `x` lies from the separating hyperplane, whereas normalized `z / ||w||` preserves exact spatial distance!",
      "bulletPoints": [
        "Exact boundary hit `z = 0` follows closed convention `ŷ = 1` (`or +1`).",
        "Two points with `z = +0.02` and `z = +18.4` BOTH output `ŷ = 1`, yet differ hugely in confidence.",
        "`predict_proba()` does NOT natively exist in hard Perceptrons (`unlike LogisticRegression`)."
      ]
    },
    {
      "tag": "WHY",
      "heading": "Why Raw Decision Scores Matter for ROC Curves & Multiclass Ties",
      "body": "Imagine extending binary Perceptrons to **3 classes (`Cat, Dog, Bird`)** via 3 separate Perceptrons (**One-vs-Rest**). If BOTH `Cat` (`z_cat = +0.2`) AND `Dog` (`z_dog = +4.1`) output `ŷ = 1`, binary outputs tie uselessly `[1, 1, 0]`! Ranking via raw continuous scores (`argmax z_k`) picks **`Dog (+4.1)`** unambiguously!",
      "bulletPoints": [
        "Multiclass linear classifiers (`LinearSVC`, `sklearn Perceptron`) break ties using `argmax_k (w_k · x + b_k)`!",
        "Sweeping threshold `tau` on `z >= tau` builds smooth **ROC / Precision-Recall** curves.",
        "Hard binary `0/1` alone yields only ONE point on the ROC curve."
      ]
    },
    {
      "tag": "HOW",
      "heading": "Switching Cleanly Between `{0, 1}`, `{-1, +1}`, & Calibrated Probabilities",
      "body": "In Python: `y_01 = (z >= 0).astype(int)`; `y_bip = np.where(z >= 0, 1, -1)`. Should downstream risk engines demand calibrated probabilities `P(y=1 | x) in (0, 1)`, wrap fitted linear classifiers inside **Platt Scaling (`CalibratedClassifierCV`)** or train **Logistic Regression** directly!",
      "bulletPoints": [
        "Avoid blindly feeding raw Perceptron `z` into `1 / (1 + e^-z)` without temperature calibration (`unbounded ||w|| distorts probability slope!`).",
        "Normalize `z / ||w||_2` when comparing distance across separately trained models.",
        "Check label convention consistency (`{0,1}` vs `{-1,+1}`) before computing `(y - ŷ)`."
      ]
    },
    {
      "tag": "WHEN",
      "heading": "Choosing Binary Hard Output vs. Continuous Ranking Output",
      "body": "Return discrete **`ŷ in {0, 1}`** for hardware digital triggers, boolean logic emulation, or accuracy counting. Expose continuous **`z = decision_function(X)`** whenever ranking search results, thresholding fraud alerts dynamically, or resolving One-vs-Rest multiclass collisions!",
      "bulletPoints": [
        "Boolean actuation / relays -> discrete `{0, 1}`.",
        "Top-K ranking, ROC-AUC, OvR multiclass -> raw `z = w·x + b`.",
        "Calibrated money/medical risk -> Logistic Regression or Platt-calibrated `z`."
      ]
    }
  ],
  "metaphors": [
    {
      "title": "Pass/Fail Stamp vs. Exact Exam Percentage",
      "text": "Discrete `ŷ in {0, 1}` is a Pass/Fail ink stamp (treats `50.1%` and `99.9%` identically). Continuous score `z` is the underlying exam score letting you rank Top-10 scholarships!"
    },
    {
      "title": "Three Judges Shout 'YES!' (`One-vs-Rest` Argmax)",
      "text": "When three classifiers all hold up YES (`1`) signs simultaneously, picking the judge shouting loudest (`highest w_k · x + b_k`) cleanly breaks every collision."
    }
  ],
  "comparisonTable": {
    "title": "Perceptron Output Representations Compared",
    "headers": [
      "Output Mode",
      "Formula",
      "Value Domain",
      "Key Capability / Catch"
    ],
    "rows": [
      [
        "Heaviside `{0, 1}`",
        "`1` if `z >= 0` else `0`",
        "`{0, 1}`",
        "Standard logic / sklearn binary fit"
      ],
      [
        "Bipolar `{-1, +1}`",
        "`+1` if `z >= 0` else `-1`",
        "`{-1, +1}`",
        "Symmetric margin `y * z >= 0`"
      ],
      [
        "Raw Decision Score `z`",
        "`w · x + b`",
        "`(-inf, +inf)`",
        "Enables `OvR argmax`, ROC-AUC ranking"
      ],
      [
        "Signed Unit Distance",
        "`(w · x + b) / ||w||_2`",
        "`(-inf, +inf)`",
        "Scale-invariant Euclidean distance to boundary"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Net Input / Logit (`z`)",
      "definition": "Unthresholded affine sum `w·x + b` returned by `decision_function(X)`.",
      "relevance": "Used for ranking & OvR ties."
    },
    {
      "term": "Hard Classification (`ŷ`)",
      "definition": "Discrete class integer (`0/1` or `-1/+1`) after applying threshold activation.",
      "relevance": "Direct categorical label output."
    },
    {
      "term": "One-vs-Rest (OvR)",
      "definition": "Training `K` independent binary Perceptrons cleanly predicting class `k` vs all non-`k` classes.",
      "relevance": "Scales binary unit to K classes."
    },
    {
      "term": "Decision Function",
      "definition": "Real-valued score array measuring signed separation orthogonal to hyperplane (`scaled by ||w||`).",
      "relevance": "Required for ROC curves."
    },
    {
      "term": "Platt Scaling",
      "definition": "Post-hoc sigmoid regression mapping raw linear margins `z` onto calibrated `(0, 1)` probabilities.",
      "relevance": "Adds probabilities to non-prob models."
    },
    {
      "term": "On-Boundary Point",
      "definition": "Sample evaluating strictly to `z = w·x + b == 0.0`.",
      "relevance": "Follows inclusive `>= 0 -> 1` convention."
    }
  ],
  "studioMode": "gate",
  "formulas": [
    {
      "name": "Multiclass One-vs-Rest Decision Rule",
      "equation": "y_hat_multi = argmax_{k in 1..K} ( w_k^T x + b_k )",
      "note": "Scores directly compete across K parallel hyperplane evaluators."
    },
    {
      "name": "Normalized Margin Confidence",
      "equation": "dist_signed(x) = (w^T x + b) / ||w||_2",
      "note": "Invariant even when `(w, b)` scales cleanly by arbitrary constant `c > 0`."
    }
  ],
  "caseStudies": [
    {
      "domain": "Multiclass Digit Recognition (`0..9` OvR Perceptrons)",
      "title": "10 Parallel Perceptrons Resolving Dual Positive Triggers",
      "detail": "Digit `'8'` triggers positive scores in both the `'8'`-detector (`z = +5.4`) and `'3'`-detector (`z = +0.8`); `argmax z_k` selects `'8'` cleanly instead of tying.",
      "outcome": "Classic linear benchmark (~88-91% MNIST linear separability before MLPs/CNNs)."
    },
    {
      "domain": "ROC-AUC Evaluation Trap in scikit-learn",
      "title": "Passing `predict()` Instead of `decision_function()` to `roc_auc_score`",
      "detail": "Evaluating `roc_auc_score(y, model.predict(X))` evaluates one threshold corner, whereas `model.decision_function(X)` sweeps every threshold across `z` cleanly.",
      "outcome": "Accurate threshold-independent model ranking."
    }
  ],
  "pitfalls": [
    "Expecting `Perceptron().predict_proba(X)` to exist in scikit-learn (`raises AttributeError—use decision_function or CalibratedClassifierCV!`).",
    "Comparing raw `w·x + b` across two separate epochs/models WITHOUT dividing by `||w||` (`larger ||w|| inflates z artificially!`).",
    "Leaving `y = {-1, +1}` vs `{0, 1}` confused when computing confusion matrices or update deltas."
  ],
  "bestPractices": [
    "Always call `decision_function(X)` (NOT binary `predict(X)`) when computing ROC-AUC or Precision-Recall curves.",
    "Normalize class margins via `(w·x + b) / ||w||` if logging spatial confidence metrics over training.",
    "Wrap `Perceptron` inside `CalibratedClassifierCV` (`or swap to LogisticRegression`) whenever true calibrated risk probabilities are required."
  ],
  "hintPrompt": "If Class A Perceptron outputs `z_A = +1.0` (`||w_A|| = 10`) and Class B outputs `z_B = +0.8` (`||w_B|| = 1`), which boundary is geometrically FURTHER from point `x` in Euclidean space (`z / ||w||`)?",
  "diagnosticQuestions": [
    {
      "id": "perc6_q1",
      "scenario": "How does scikit-learn's `Perceptron` predict among `K = 4` classes during `.predict(X)`?",
      "options": [
        {
          "label": "A",
          "text": "Fits 4 One-vs-Rest linear boundaries and selects `argmax_k (w_k · x + b_k)`"
        },
        {
          "label": "B",
          "text": "Outputs fractional Softmax probabilities directly from step functions"
        },
        {
          "label": "C",
          "text": "Refuses multiclass problems permanently (`ValueError`)"
        },
        {
          "label": "D",
          "text": "Selects whichever binary detector returns `0` first"
        }
      ],
      "correct": "A",
      "explanation": "One-vs-Rest trains one hyperplane per class and picks whichever class scores highest along `decision_function`!"
    },
    {
      "id": "perc6_q2",
      "scenario": "Why should you pass `model.decision_function(X)` instead of `model.predict(X)` into `roc_auc_score`?",
      "options": [
        {
          "label": "A",
          "text": "Continuous signed logits `z` enable sweeping all classification thresholds cleanly, whereas binary `predict()` flattens ranking info into `{0, 1}`"
        },
        {
          "label": "B",
          "text": "`predict()` returns complex numbers"
        },
        {
          "label": "C",
          "text": "`decision_function()` scales outputs uniformly inside `[0, 1]`"
        },
        {
          "label": "D",
          "text": "`roc_auc_score` crashes on binary integers"
        }
      ],
      "correct": "A",
      "explanation": "Threshold-sweeping ranking metrics need continuous scores rather than hard binary `0/1` values."
    }
  ],
  "labFileName": "perceptron_output_lab.py",
  "teacherNote": "Hammer home why **`z = w·x + b` (`decision_function`) > discrete `ŷ`** whenever you need **ranking, ROC curves, or multiclass OvR resolution**, and why **dividing by `||w||`** turns `z` into real Euclidean meters!"
};

export default function Topic6() {
  return (
    <PerceptronTopicShell
      {...topicData}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
