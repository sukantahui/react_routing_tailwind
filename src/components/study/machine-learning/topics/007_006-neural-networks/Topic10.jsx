import React from "react";
import NeuralNetTopicShell from "../../neural-networks/NeuralNetTopicShell";
import labCode from "./topic10_files/prediction_argmax_threshold_calibration_lab.py?raw";
import noteText from "./topic10_files/topic10_notes.txt?raw";
import questions from "./topic10_files/topic10_faqs.json";

const TOPIC_DATA = {
  "topicIndex": 10,
  "title": "Prediction",
  "badgeCategory": "Inference Pipeline • Logits -> Probabilities, Threshold Tuning, Argmax & Calibration",
  "heroSummary": "**Prediction (`Inference`)** converts final Output logits `z` into concrete decisions—reading **raw continuous targets** (`Regression`), comparing **calibrated probabilities against business-tuned thresholds `tau`** (`Binary Fraud / Medical Triage` instead of blind `0.5`!), taking **`argmax_k p_k`** (`Multi-Class`), and checking **Calibration + Deterministic Eval Mode**!",
  "kpis": [
    {
      "label": "Regression Readout",
      "value": "y_hat = z_out",
      "sub": "Inverse-transform back if target y was scaled!"
    },
    {
      "label": "Binary Rule",
      "value": "p >= tau (default 0.5)",
      "sub": "Lower tau=0.2 catches rare cancer/fraud cases!"
    },
    {
      "label": "Multi-Class Rule",
      "value": "argmax(p) == argmax(z)",
      "sub": "Monotonic exp skips Softmax when only label needed"
    },
    {
      "label": "Confidence Check",
      "value": "Probability Calibration",
      "sub": "Ensure predicted 80% accuracy truly hits 80%!"
    }
  ],
  "whatWhyHowWhen": [
    {
      "tag": "WHAT",
      "heading": "Decoding Model Logits Across Task Modes Into Actionable Decisions",
      "body": "After Forward Propagation produces final layer pre-activations `z^(L)`, **Prediction** applies the final readout protocol: **(1) Regression**: emit continuous scalar `y_hat = z` (remembering to **undo any training target normalization** `y_hat * sd_y + mu_y`!); **(2) Binary**: emit probability `p = sigma(z)`, classifying `1` iff **`p >= threshold tau`**; **(3) Multi-Class**: select top winning category **`argmax_k z_k`** (while outputting full Softmax probabilities whenever confidence scores or rejection abstention are needed!).",
      "bulletPoints": [
        "Notice **`argmax(softmax(z))` strictly equals `argmax(z)`**—saving expensive `exp()` operations at ultra-low-latency CPU inference when only predicted class index is required!",
        "Binary **`p >= 0.5`** strictly equals raw logit threshold **`z >= 0.0`**."
      ]
    },
    {
      "tag": "WHY",
      "heading": "Why Default `tau = 0.5` Threshold Often Fails Real Medical & Fraud Decisions (`Cost Skew`)",
      "body": "Suppose your cancer detector outputs predicted tumor probability `p = 0.28` (`logit -0.94`). Blindly locking **`threshold tau = 0.5`** outputs **Healthy (`0`)**! Yet missing an actual malignant tumor (`False Negative` costing a human life!) hurts **`20x–50x` worse** than running a secondary biopsy scan (`False Positive`). Lowering threshold cleanly on validation ROC/PR curves (`e.g. tau = 0.15`) rockets **Recall** dynamically WITHOUT retraining a single weight!",
      "bulletPoints": [
        "**Imbalanced Class Trap**: on `99% Negative / 1% Positive` fraud, Accuracy hits `99%` predicting `0` everywhere—threshold tuning optimizes **F1 / Expected Cost** cleanly!",
        "**Confidence Threshold / Rejection (`max p < 0.60 -> Defer to Human` )**: Softmax lets high-stakes pipelines abstain cleanly on ambiguous samples!"
      ]
    },
    {
      "tag": "HOW",
      "heading": "Inference Checklist: Eval Mode, Saved Scaler Pipeline & Probability Calibration",
      "body": "Deploying real Prediction endpoints requires **one atomic serialized artifact (`Scaler + Model Weights + Threshold tau`)**: apply EXACT frozen training preprocessing `(x_new - mu_train) / sd_train`, run forward pass strictly in **`eval() + no_grad()`**, apply calibrated Softmax/Sigmoid (`applying Temperature Scaling T*` on overconfident deep nets if probabilities skew toward `0.9999`), and compare against tuned `tau`!",
      "bulletPoints": [
        "**Overconfidence Trap (`Temperature Scaling`)**: modern deep networks often minimize cross-entropy by pushing logits huge (`99.9%` confidence even when wrong `10%` of the time!)—tuning scalar `T > 1` on validation restores calibrated odds without touching accuracy!",
        "Always test **Deterministic Inference (`predict(x) twice returns identical bit outputs`)**."
      ]
    },
    {
      "tag": "WHEN",
      "heading": "Evaluating Discrete Predictions (`Accuracy / F1`) vs. Continuous Confidence (`AUC / LogLoss`)",
      "body": "Separate **Model Quality (`Ranking Probability Score -> ROC-AUC, PR-AUC, LogLoss, MAE`)** from **Decision Policy (`Threshold tau -> Precision, Recall, Business Cost`)**! Select best weights using probability metrics cleanly across epochs, THEN pick optimal decision cutoff `tau*` on validation set!",
      "bulletPoints": [
        "Never report training accuracy as deployment prediction expectation (`evaluate strictly on unseen Holdout Test`).",
        "For **Multi-Label Predictions**, each independent Sigmoid applies its own `tau_k` (`an image can simultaneously predict ['Dog', 'Park']`!)."
      ]
    }
  ],
  "metaphors": [
    {
      "title": "Weather Forecast (`75% Rain Probability`) vs. Umbrella Action (`Threshold tau`)",
      "text": "A well-calibrated neural net predicts **75% rain probability (`p`)** regardless of what coat you wear. Carrying an expensive camera outdoors lowers your personal umbrella threshold (`tau = 0.15`), while walking across a parking lot sets `tau = 0.80`—same calibrated prediction, smarter cost-aware threshold!"
    }
  ],
  "comparisonTable": {
    "title": "Prediction Decoding Rules & Inference Verification Matrix",
    "headers": [
      "Task Type",
      "Output Readout Rule",
      "Threshold / Calibration Note",
      "Latency / Bug Guard"
    ],
    "rows": [
      [
        "**Continuous Regression**",
        "`y_hat = z_out` (unscaled back)",
        "Inverse target scale `y*sd + mu` if standardized",
        "Verify unbounded `Identity` head (`never Sigmoid!`)"
      ],
      [
        "**Binary Classifier**",
        "`p = sigma(z)` -> `1` iff `p >= tau`",
        "Tune `tau` (`e.g. 0.25`) on Val F1 / Cost matrix!",
        "Exact shortcut: `p >= 0.5 <=> z >= 0.0`"
      ],
      [
        "**Multi-Class (`1 of K`)**",
        "`c* = argmax_k p_k == argmax_k z_k`",
        "Temperature scale `z / T` if overconfident",
        "Can skip `Softmax` if strictly predicting class index"
      ],
      [
        "**Multi-Label (`Tags`)**",
        "`tag_k = 1` iff `sigma(z_k) >= tau_k`",
        "0, 1, or ALL tags can simultaneously fire!",
        "Never pass logits through `Softmax`!"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Decision Threshold (tau)",
      "definition": "Cutoff probability (default 0.5, dynamically tunable) turning continuous Sigmoid confidence into discrete positive/negative decisions.",
      "relevance": "Balances Precision vs Recall for asymmetric real-world costs without retraining."
    },
    {
      "term": "Argmax Decoding",
      "definition": "Selecting the single class index maximizing logit/probability score across K mutually exclusive categories.",
      "relevance": "Equally satisfied by raw logits z or Softmax probabilities p."
    },
    {
      "term": "Probability Calibration",
      "definition": "Property where samples predicted at confidence ~p truly occur empirically with frequency ~p.",
      "relevance": "Modern deep nets frequently over-push logits and benefit from Temperature Scaling."
    },
    {
      "term": "Preprocessing Coupling",
      "definition": "Enforcing exact frozen train mean/std/encoder transforms onto single production samples before prediction.",
      "relevance": "Zero-leakage guarantee preventing sudden scale skew failures at deployment."
    }
  ],
  "studioMode": "prediction",
  "formulas": [
    {
      "name": "Cost-Optimal Binary Bayes Decision Threshold & Argmax Logit Identity",
      "equation": "Threshold Cost Rule: tau* = C_FP / (C_FP + C_FN)     |     Multi-Class Shortcut:  argmax_k softmax(z)_k  ==  argmax_k z_k",
      "note": "When missing a positive (`C_FN = 19`) costs **19x** a false alarm (`C_FP = 1`), optimal threshold drops cleanly to **`tau* = 1 / (1 + 19) = 0.05`!**"
    }
  ],
  "caseStudies": [
    {
      "domain": "Asymmetric Cost Threshold Optimization (`tau = 0.50` vs `Cost-Optimal tau* = 0.10`)",
      "title": "Slashing Total Medical/Fraud Expected Loss by `65%+` Via Threshold Tuning Alone!",
      "detail": "Evaluating calibrated classifier probabilities across `1,000` imbalanced samples (`10%` positives, False Negative penalty `15x` False Positive penalty): rigid `tau = 0.50` misses dangerous borderline positives (`p in [0.15..0.48]`) inflating total penalty steeply, whereas optimal Bayes cutoff **`tau* = 1 / (1 + 15) = 0.0625`** cuts real cost cleanly with **zero weight changes!**",
      "outcome": "Separates raw model prediction (`p`) clearly from threshold decision policy (`tau`)."
    }
  ],
  "pitfalls": [
    "Deploying weights trained on `StandardScaler` inputs while forgetting to standardize incoming live prediction inputs cleanly (`predicts garbage immediately!`).",
    "Locking **`tau = 0.50` rigidly** when False Negatives cost 20x False Positives (`e.g. fraud, oncology screening`).",
    "Assuming raw **Softmax `0.98` probability** from an uncalibrated deep network strictly equals 98% true empirical accuracy without checking reliability/Temperature calibration!"
  ],
  "bestPractices": [
    "Serialize **`scaler + model weights + tuned threshold tau`** together as one atomic inference bundle.",
    "Always compute validation ROC/PR and tune cost-aware threshold `tau` on held-out Validation data.",
    "Skip `exp()` Softmax cleanly during hard-label CPU inference when `argmax(z)` suffices."
  ],
  "hintPrompt": "Suppose missing an urgent ICU alert costs **`C_FN = $9,000`** while triggering a false nursing check costs **`C_FP = $1,000`**. Using Bayes optimal decision threshold **`tau* = C_FP / (C_FP + C_FN)`**, at what minimum calibrated probability `p` should your neural alert fire positive (`instead of blind 0.50`)?",
  "diagnosticQuestions": [
    {
      "id": "nn10_q1",
      "scenario": "You trained an 8-class classifier and only need the single predicted top category index for 10,000 edge requests per second. Can you safely call argmax(z) directly without Softmax?",
      "options": [
        {
          "label": "A",
          "text": "No, Softmax frequently reverses class order"
        },
        {
          "label": "B",
          "text": "Yes! Softmax exp(z_k)/sum is strictly monotonic increasing, so argmax(softmax(z)) ALWAYS equals argmax(z) cleanly while skipping expensive exponentials!"
        },
        {
          "label": "C",
          "text": "Only when biases equal 0"
        },
        {
          "label": "D",
          "text": "Only for binary classes"
        }
      ],
      "correct": "B",
      "explanation": "Monotonic normalization preserves ranking strictly; compute Softmax only when calibrated probability values themselves are needed."
    },
    {
      "id": "nn10_q2",
      "scenario": "Your network was trained on Z-scored features (mean=50, std=10), and at deployment a user inputs raw `x = 50` directly WITHOUT applying saved scaler `(x - 50)/10`. What happens?",
      "options": [
        {
          "label": "A",
          "text": "No difference at all"
        },
        {
          "label": "B",
          "text": "Weights expecting input ~ 0.0 instead receive 50.0, blowing up Layer 1 sums cleanly and emitting wrong predictions!"
        },
        {
          "label": "C",
          "text": "Sigmoid fixes scaling automatically"
        },
        {
          "label": "D",
          "text": "Bias adjusts live by itself"
        }
      ],
      "correct": "B",
      "explanation": "Production prediction pipelines must transform incoming inputs identically with saved training preprocessing statistics."
    }
  ],
  "teacherNote": "Verify ALL THREE prediction laws inside `Topic 10 Lab`: **(1) Exact `argmax(z) == argmax(softmax(z))` across 500 random batches**, **(2) Cost-Optimal Threshold `tau* = 1/16 = 0.0625` Slashing Imbalanced Loss vs `0.50`**, AND **(3) Temperature Scaling `T > 1` Cutting Overconfidence Calibration Error!**"
};

export default function Topic10() {
  return (
    <NeuralNetTopicShell
      {...TOPIC_DATA}
      labCode={labCode}
      labFileName="prediction_argmax_threshold_calibration_lab.py"
      noteText={noteText}
      questions={questions}
    />
  );
}
