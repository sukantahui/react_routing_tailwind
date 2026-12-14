import React from "react";
import OverfitTopicShell from "../../overfit-underfit/OverfitTopicShell";
import labCode from "./topic2_files/underfitting_lab.py?raw";
import noteText from "./topic2_files/topic2_note.txt?raw";
import { questions } from "./topic2_files/topic2_questions.js";

const TOPIC_DATA = {
  "topicIndex": 2,
  "title": "Underfitting",
  "badgeCategory": "High Bias Failure • Rigid Model Misses True Signal",
  "heroSummary": "Underfitting strikes when a model lacks sufficient expressive capacity (or carries excessive regularization / poor features) to capture even the dominant underlying relationship inside training data—exhibiting poor accuracy equally on BOTH Training and Testing partitions.",
  "kpis": [
    {
      "label": "Symptom",
      "value": "Train ~ Test (Low)",
      "sub": "62% Train & 61% Test"
    },
    {
      "label": "Error Profile",
      "value": "High Bias",
      "sub": "Systematically wrong shape"
    },
    {
      "label": "Trap Mistake",
      "value": "More Rows Won't Fix!",
      "sub": "Both already converged low"
    },
    {
      "label": "Fix Direction",
      "value": "Boost Capacity / Signal",
      "sub": "Depth, nonlinearity, lower penalty"
    }
  ],
  "whatWhyHowWhen": [
    {
      "heading": "What Does Underfitting Look Like Empirically?",
      "body": "Unlike overfitting (which gleams on `X_train` and fails on `X_test`), an underfitted model performs poorly **everywhere**—failing to score cleanly even on the exact training rows it just studied (`Train Acc = 64%, Test Acc = 63%`)!"
    },
    {
      "heading": "Why Is Underfitting Sometimes Confused With Inherent Problem Difficulty?",
      "body": "When Train & Test sit identically at `65%`, beginners often guess 'Data is too noisy, nothing works!'—yet checking a Decision Tree (`depth 4`) or Polynomial Degree `2–3` suddenly shoots BOTH Train & Test cleanly up to `91%`!"
    },
    {
      "heading": "How Do We Diagnose Underfitting vs Irreducible Noise?",
      "body": "Compare against a more flexible benchmark (`Random Forest / GBDT / MLP` or engineered interactions). If a richer model easily breaks the `65%` ceiling on CV while keeping a small Train-Val gap, your initial model was unequivocally **underfitting**!"
    },
    {
      "heading": "When Do Disciplined Engineers Intentionally Trigger Mild Underfitting?",
      "body": "Over-regularizing (`alpha = 100.0`, `max_depth = 1`, dropping critical columns during hasty feature pruning, or halting gradient training at epoch 2) directly induces High-Bias underfitting."
    }
  ],
  "metaphors": [
    {
      "icon": "📐",
      "title": "Measuring a Winding River With One Straight Ruler",
      "text": "A rigid single wooden plank (`Linear Regression`) lays stiffly across river bends (`True Signal`)—missing left banks, center currents, AND right banks consistently on BOTH maps (`Train` & `Test`)!"
    },
    {
      "icon": "🐢",
      "title": "Governor Speed Limiter Locked at 20 km/h",
      "text": "Cranking Ridge `alpha = 5000` or locking `max_depth = 1` prevents the car from even accelerating up normal highway hills—zero overfitting risk, terrible arrival time!"
    },
    {
      "icon": "🕶️",
      "title": "Blurry Eyeglasses (`High Bias`)",
      "text": "Training more hours wearing blurry lenses won't clear street signs—you must switch to sharper optics (`nonlinear features / depth`) first!"
    }
  ],
  "comparisonTable": {
    "headers": [
      "Diagnostic Sign",
      "Underfitting (`High Bias`)",
      "Overfitting (`High Variance`)",
      "Remedy Verification"
    ],
    "rows": [
      [
        "Training Error",
        "**High** (Bad fit even in-sample!)",
        "Very Low / Near 0",
        "Check `score(X_train, y_train)` vs domain goal"
      ],
      [
        "Testing Error",
        "**Equally High** (Small Train-Test Gap)",
        "High (Large Train-Test Gap)",
        "Check `return_train_score=True`"
      ],
      [
        "Response to 5x More Identical Rows",
        "**Zero Help** (Stays flat at same low ceiling)",
        "Improves Test slowly upward (`narrows gap`)",
        "Verify using `learning_curve`"
      ],
      [
        "Action on Regularization (`lambda`)",
        "**REDUCE** `lambda` (`less penalty`)",
        "**INCREASE** `lambda` (`more penalty`)",
        "Sweep `lambda` downward cleanly"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Structural High Bias",
      "definition": "Systematic prediction error occurring because assumed hypothesis family (line, depth-1 stump) cannot approximate true functional form.",
      "relevance": "Core cause behind underfitting."
    },
    {
      "term": "Over-Regularization",
      "definition": "Setting penalties (`alpha`, `ccp_alpha`, `min_samples_leaf`, `dropout`) so aggressive that valid predictive patterns vanish.",
      "relevance": "Very common self-inflicted underfitting bug!"
    },
    {
      "term": "Feature Starvation",
      "definition": "Missing nonlinear ratios, interactions, domain features, or important input attributes needed to separate classes.",
      "relevance": "Requires domain feature engineering, not just bigger deep nets."
    },
    {
      "term": "Under-Training / Premature Stop",
      "definition": "Halting iterative SGD/Adam/Boosting optimization far before reaching loss convergence (`e.g. max_iter=5`).",
      "relevance": "Always check `ConvergenceWarning` and loss curves!"
    }
  ],
  "studioMode": "complexity",
  "formulas": [
    {
      "name": "Underfitting Metric Signature",
      "equation": "Train_Score ≈ CV_Val_Score << Target_SLA   (Gap ~ 0%–2%)",
      "notes": "Low parity exposes insufficient model power or missing input features."
    },
    {
      "name": "Excess Shrinkage Bias Limit",
      "equation": "lim_{lam -> inf} w_Ridge = 0   =>   y_hat = mean(y_train)   (Constant Stump!)",
      "notes": "Extreme regularization collapses all slopes to zero, ignoring every feature `X`."
    },
    {
      "name": "Learning Curve Bias Ceiling",
      "equation": "lim_{N -> inf} Error_train(N) = lim_{N -> inf} Error_val(N) = Bias^2 + sigma^2 >> sigma^2",
      "notes": "Proves mathematically why gathering more rows fails to cure High Bias."
    },
    {
      "name": "Decision Stump Bottleneck",
      "equation": "Depth = 1  ->  Max 2 Terminal Regions  (Strict 1-Feature Partition)",
      "notes": "Impossible to model multi-factor (`AND / XOR`) business logic cleanly."
    }
  ],
  "caseStudies": [
    {
      "location": "Kolkata Ride-Surge Pricing",
      "title": "Linear `Deg 1` Underfit Rush-Hour Dual Peaks",
      "detail": "Morning (`9 AM`) and Evening (`6 PM`) spikes form double peaks; Linear regression across Hour-of-Day averaged a flat line (`R2 = 0.08`) until cyclical/tree features jumped `R2` to `0.86`!"
    },
    {
      "location": "Durgapur Student Dropout Flagging",
      "title": "Over-Pruned `min_samples_leaf=150` Collapsed Cohort",
      "detail": "With `280` total training students, setting `min_samples_leaf=150` made EVERY split invalid (`cannot leave 150 in both children!`), turning tree into constant root majority!"
    },
    {
      "location": "Bengaluru Logistic Regression Convergence Trap",
      "title": "`max_iter=10` & Unscaled Inputs Induced False High Bias",
      "detail": "Without `StandardScaler`, Gradient Descent barely moved along steep unscaled INR vs Age contours in 10 steps (`leaving Train=58%, Test=57%`!). Scaling + `max_iter=1000` shot accuracy to 89%!"
    },
    {
      "location": "E-Commerce Fraud Screening",
      "title": "Missing `Amount / Avg_30d` Ratio Starved Depth-2 Tree",
      "detail": "Raw transaction amount looked identical between CEOs and thieves; adding `Txn_to_Avg_Ratio` unlocked clean high-precision separation immediately."
    }
  ],
  "pitfalls": [
    "Assuming 'Small Train-Test gap (`64% vs 63%`) means my model is great & converged!' (`ignores absolute accuracy floor!`).",
    "Paying to collect 5x more training samples when a `learning_curve` already flatlines at `64%`.",
    "Blindly setting `min_samples_leaf = 0.6` (`impossible split > 50%!`) forcing scikit-learn to return a 1-node root stump!",
    "Ignoring `sklearn ConvergenceWarning: lbfgs failed to converge` (`leaving optimizer half-trained = artificial underfit!`)."
  ],
  "bestPractices": [
    "Always benchmark flexible capacity (`e.g. GBDT / Poly Deg 3 / unpruned quick probe`) briefly to establish what signal ceiling actually exists inside `X`!",
    "Fix convergence/scaling warnings (`StandardScaler` + adequate `max_iter` / `learning_rate`) BEFORE concluding a linear model fails.",
    "Lower excessive regularization penalties (`reduce Ridge alpha, increase C, raise max_depth`).",
    "Engineer meaningful nonlinear interactions & ratios (`x1 * x2`, `x1 / x2`, cyclical hours, target domain flags)."
  ],
  "hintPrompt": "Inside the SVG studio below, select `Deg 1 (Linear Line)`: observe how rigid straight geometry cuts straight across the wave—both Train (`74%`) and Test (`73%`) miss heavily (`High Bias`)!",
  "diagnosticQuestions": [
    {
      "id": 1,
      "scenario": "A student runs `DecisionTreeClassifier(max_depth=5, min_samples_leaf=120)` on `200` training rows (`Stratified 5-Fold`), obtaining constant `55.0%` Train & `55.0%` Val (`predicting majority class everywhere`). Why?",
      "options": [
        {
          "label": "A",
          "text": "Because NO split of `200` rows can put `>= 120` rows into BOTH left and right leaves (`120 + 120 = 240 > 200`), forcing an underfit single-root constant stump!"
        },
        {
          "label": "B",
          "text": "Because `max_depth=5` is far too deep for 200 rows (`overfitting!`)."
        },
        {
          "label": "C",
          "text": "Because `Stratified` folds need `StandardScaler`."
        },
        {
          "label": "D",
          "text": "Because `DecisionTreeClassifier` refuses even numbers like `200`."
        }
      ],
      "correct": "A",
      "explanation": "Every legal binary split requires `2 * min_samples_leaf` samples at minimum; over-aggressive leaf constraints trigger total underfitting."
    },
    {
      "id": 2,
      "scenario": "Your Ridge classifier (`alpha=500`) sits at `Train F1 = 0.61`, `CV Val F1 = 0.60`. Meanwhile a quick `alpha=0.1` check hits `Train F1 = 0.90, Val F1 = 0.88`. What was causing the `0.60` score?",
      "options": [
        {
          "label": "A",
          "text": "Severe **Underfitting from Over-Regularization (`alpha=500`)** crushing feature weights nearly to zero!"
        },
        {
          "label": "B",
          "text": "Severe Overfitting requiring `alpha=5000`."
        },
        {
          "label": "C",
          "text": "Target data leakage inside `alpha=0.1`."
        },
        {
          "label": "D",
          "text": "Too few samples in Test split."
        }
      ],
      "correct": "A",
      "explanation": "Lowering excessive regularization released the weights cleanly onto real signal, lifting BOTH Train & Validation accuracy together."
    }
  ],
  "labFileName": "underfitting_lab.py",
  "teacherNote": "When BOTH Training and Testing scores sit embarrassingly low together, put the pruning shears away! You have **Underfitting (High Bias)**—don't try fixing it by cutting depth further or buying duplicate rows!"
};

export default function Topic2() {
  return (
    <OverfitTopicShell
      {...TOPIC_DATA}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
