import React from "react";
import OverfitTopicShell from "../../overfit-underfit/OverfitTopicShell";
import labCode from "./topic9_files/reducing_underfitting_lab.py?raw";
import noteText from "./topic9_files/topic9_note.txt?raw";
import { questions } from "./topic9_files/topic9_questions.js";

const TOPIC_DATA = {
  "topicIndex": 9,
  "title": "Reducing underfitting",
  "badgeCategory": "Remediation Playbook • Unlocking Capacity & Feature Signal",
  "heroSummary": "Reducing Underfitting means empowering an overly constrained or feature-starved model to capture real structure inside data: increasing model capacity (`polynomial powers, deeper trees, hidden layers, smaller KNN k`), lowering over-aggressive penalties (`smaller alpha / larger C`), engineering domain ratios & interactions, fixing convergence/scaling, or upgrading to Nonlinear Boosted Ensembles.",
  "kpis": [
    {
      "label": "Lever 1",
      "value": "Raise Capacity",
      "sub": "Depth, Poly, Hidden Units"
    },
    {
      "label": "Lever 2",
      "value": "Ease Penalties",
      "sub": "Lower alpha/dropout, up C"
    },
    {
      "label": "Lever 3",
      "value": "Feature Engineering",
      "sub": "Ratios, squares, crosses"
    },
    {
      "label": "Lever 4",
      "value": "Fix Training Loop",
      "sub": "Scale, lr, more epochs"
    }
  ],
  "whatWhyHowWhen": [
    {
      "heading": "What Concrete Actions Reduce High-Bias Underfitting Safely?",
      "body": "1) **Switch to a richer model family** (`Linear -> Polynomial / RBF SVM / Random Forest / GBDT`); 2) **Relax heavy regularization** (`lower Ridge alpha`, `lower ccp_alpha`, raise `max_depth` & lower `min_samples_leaf`); 3) **Engineer nonlinear & domain interaction features** (`BMI = Weight / Height^2`, `EMI / Income`, `x^2`, cyclical sin/cos hour); 4) **Fix optimization & preprocessing bugs** (`StandardScaler` + sufficient `max_iter` / `epochs`, `add_indicator=True`); 5) **Train Gradient Boosting** sequentially to chip away Bias!"
    },
    {
      "heading": "Why Is 'Adding More Identical Training Data' Missing From This List?",
      "body": "Because gathering 10x more samples cannot turn a straight 2-weight line into a parabola! Extra data reduces Variance (`overfitting`), **never High Bias** (`unless new data carries brand-new informative features/columns!`)."
    },
    {
      "heading": "How Does Feature Engineering Cure Underfitting Even Inside Fast Simple Linear Models?",
      "body": "Feeding explicit nonlinear transformations (`x^2`, `log(Income)`, `Age * RiskFlag`, `Debt / Income`) inside a fast interpretable Logistic/Ridge model unlocks full curved separation while preserving blazing `O(d)` speed and transparent coefficients!"
    },
    {
      "heading": "When Should You Stop Pushing Capacity Higher While Reducing Underfitting?",
      "body": "Keep watching **Validation / CV Score**! Lift capacity, add engineered features, or ease penalties ONLY until Validation peaks (`before Train shoots cleanly past Val into Overfitting!`)."
    }
  ],
  "metaphors": [
    {
      "icon": "🔧",
      "title": "Upgrading From Hand-Saw to Curve Jigsaw",
      "text": "No matter how hard you push a rigid straight hand-saw (`Deg 1`), cutting smooth circles (`y = x1^2 + x2^2`) requires switching to a flexible curve blade (`Poly / Tree / Boosting`)."
    },
    {
      "icon": "🧂",
      "title": "Unlocking Hidden Ingredients (`Feature Engineering`)",
      "text": "Giving a chef strictly `Distance` and `Time` separately makes straight thresholds struggle; handing `Speed = Distance / Time` unlocks exact separation cleanly!"
    },
    {
      "icon": "🔓",
      "title": "Taking Off Excess Training Weights (`Easing alpha`)",
      "text": "When `alpha = 500` pinned a runner's ankles together (`60% Train, 59% Test`), loosening the leash down to `alpha = 0.05` lets BOTH Training AND Test jump up cleanly together!"
    }
  ],
  "comparisonTable": {
    "headers": [
      "Intervention Fixing Underfit",
      "Example Code Change",
      "Bias Effect",
      "Caution Guardrail"
    ],
    "rows": [
      [
        "Nonlinear Model Upgrade",
        "`LogisticRegression` -> `HistGradientBoostingClassifier`",
        "Slashes structural High Bias immediately",
        "Tune depth/learning_rate via CV cleanly"
      ],
      [
        "Polynomial / Basis Expansion",
        "Add `PolynomialFeatures(2..3)` + `StandardScaler`",
        "Lets fast linear model trace curves & crosses",
        "Pair with mild L2 `Ridge` when `d` grows wide!"
      ],
      [
        "Relax Over-Regularization",
        "`alpha: 100 -> 0.1` (`or Logistic C: 0.01 -> 5.0`)",
        "Allows coefficients / tree splits to reach signal",
        "Stop easing once `CV Score` peaks cleanly"
      ],
      [
        "Domain Ratio Engineering",
        "Add `Loan / Income`, `Click / Impression`, `log(Price)`",
        "Exposes true multiplicative boundaries cleanly",
        "Compute domain ratios statelessly (`no leakage`)"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Basis Expansion (`Phi(X)`)",
      "definition": "Mapping raw features into nonlinear spaces (`x^2`, `x_i * x_j`, RBF kernels, splines, log transforms) before fitting linear estimators.",
      "relevance": "Eliminates linear structural bias smoothly cleanly."
    },
    {
      "term": "Boosting Capacity Scaling",
      "definition": "Sequentially adding additive weak trees (`GradientBoosting`, `XGBoost`) explicitly targeting underfit errors left by prior rounds.",
      "relevance": "Direct algorithmic cure against structural bias on tabular problems."
    },
    {
      "term": "Optimizer Tuning (`Scaling + Epochs + LR`)",
      "definition": "Standardizing feature units + allowing enough gradient steps cleanly (`zero ConvergenceWarning`) before blaming model family.",
      "relevance": "Unlocks stuck SGD/Logistic baselines cleanly."
    },
    {
      "term": "Signal Enrichment (`New Feature Sources`)",
      "definition": "Acquiring informative previously omitted predictors (`e.g. combining Credit Bureau + Bank Cashflow`).",
      "relevance": "Lowers the Bayes Error Ceiling itself alongside Bias!"
    }
  ],
  "studioMode": "regularization",
  "formulas": [
    {
      "name": "Feature Interaction Expansion (`2D Degree 2`)",
      "equation": "Phi([x1, x2]) = [ 1, x1, x2, x1^2, x1*x2, x2^2 ]",
      "notes": "Unlocks arbitrary ellipses, parabolas, hyperbolas, AND XOR (`x1 * x2`) inside Linear Models!"
    },
    {
      "name": "Boosting Additive Bias Collapse",
      "equation": "F_m(x) = F_{m-1}(x) + eta * h_m(x)   (fits negative loss residuals each round)",
      "notes": "Systematically reduces training & validation bias step by step until early stopping!"
    },
    {
      "name": "Penalty Inverse Relation (`Logistic / SVC`)",
      "equation": "Increase C  (e.g. 0.01 -> 1.0 -> 10.0)   OR   Decrease alpha  (100 -> 0.1)",
      "notes": "Increases model freedom to fit real data structure!"
    },
    {
      "name": "Underfitting Cure Check",
      "equation": "Success iff: Both Train_Score ↑  AND  CV_Val_Score ↑  cleanly together!",
      "notes": "Both lines rise together as Bias shrinks cleanly!"
    }
  ],
  "caseStudies": [
    {
      "location": "Kolkata FinTech Loan Underwriting",
      "title": "Adding `Loan_to_Income` Ratio Lifted Shallow Tree `75% -> 89%`",
      "detail": "Raw `LoanAmt` and `Income` forced axis trees into noisy multi-staircase cuts (`High Bias at depth=3`); adding `Loan_to_Income` unlocked one razor-sharp split lifting CV +14%!"
    },
    {
      "location": "Chennai Manufacturing Defect Vision",
      "title": "Releasing Heavy `Dropout(0.75)` & Training `15 -> 80` Epochs Solved Underfit",
      "detail": "ResNet head was stuck at `68% Train / 67% Val`; trimming Dropout `0.75 -> 0.2` and scaling cosine LR schedules lifted Val to `95%` cleanly."
    },
    {
      "location": "Bengaluru Energy Time Forecasting",
      "title": "Encoding `sin(2*pi*hr/24)` & `cos(2*pi*hr/24)` Fixed Clock Continuity",
      "detail": "Treating Hour `0..23` linearly broke midnight (`23 -> 0` distance looked huge!), causing linear underfitting cleanly fixed by cyclical `sin/cos` encoding."
    },
    {
      "location": "Siliguri Retail Demand (`Linear -> GBDT`)",
      "title": "Gradient Boosting Resolved Non-Additive Promo Interactions",
      "detail": "Linear baseline missed that Weekend Discounts multiplied 3x only on Snacks (`Train 71% / Val 70%`); switching to `HistGradientBoosting` lifted Val cleanly to `87%`."
    }
  ],
  "pitfalls": [
    "Trying to reduce underfitting by gathering 5x more identical rows instead of adding capacity or features.",
    "Unleashing infinite complexity (`Deg 12` or `max_depth=None`) blindly and overshooting straight into extreme Overfitting!",
    "Adding `PolynomialFeatures(3)` over `40` raw features (`12,341` columns!) cleanly crashing memory OR overfitting (`start with Deg=2 on key features + Ridge!`).",
    "Forgetting to tune `C` UPWARD (`vs alpha DOWNWARD`) when easing regularization in sklearn `LogisticRegression / SVC`."
  ],
  "bestPractices": [
    "Start with clean diagnostic validation: scale features + fix `ConvergenceWarning` FIRST before assuming complex architecture is required.",
    "Try high-ROI **Domain Features & Ratios** (`x1/x2`, `x1*x2`, cyclical `sin/cos`, `log1p`) alongside moderate basis expansion (`Deg 2`).",
    "Release heavy penalties gradually (`alpha: 100 -> 10 -> 1 -> 0.1`, `depth: 2 -> 4 -> 6`, `k: 51 -> 15 -> 7`) monitoring CV Mean & Train gap every step.",
    "Use **Gradient Boosting (`LightGBM / XGBoost / HistGradientBoosting`)** cleanly with early stopping when manual interactions get tedious."
  ],
  "hintPrompt": "Inside the Regularization Penalty Studio below, start from Over-Penalized `λ = 50.0` (`60.5%` Test Acc = Crushed Null Hypothesis) and step LEFT toward `λ = 5.00 -> 0.50`—watch BOTH Train (`61% -> 89%`) AND Test (`60.5% -> 88.2%`) surge upward cleanly!",
  "diagnosticQuestions": [
    {
      "id": 1,
      "scenario": "A student wants to cure Underfitting inside `SVC(kernel='rbf', C=0.01, gamma=0.001)`. Which adjustment **REDUCES** underfitting (increases flexibility)?",
      "options": [
        {
          "label": "A",
          "text": "**Increase `C`** (`e.g. 0.01 -> 1.0 -> 10`) and/or **increase `gamma`** (`e.g. 0.001 -> 0.1`) via CV (`softens stiff margin`)"
        },
        {
          "label": "B",
          "text": "Decrease `C` down to `0.0001`"
        },
        {
          "label": "C",
          "text": "Decrease `gamma` further to `1e-7`"
        },
        {
          "label": "D",
          "text": "Double `n_splits` in `StratifiedKFold`"
        }
      ],
      "correct": "A",
      "explanation": "Higher `C` penalizes margin violations harder (less bias), and higher `gamma` lets RBF curvature trace sharper contours."
    },
    {
      "id": 2,
      "scenario": "Why does adding just ONE clean domain ratio (`Weight_kg / Height_m^2 = BMI`) often cure underfitting inside a `max_depth=2` Decision Tree better than deepening to `max_depth=8`?",
      "options": [
        {
          "label": "A",
          "text": "A curved multiplicative boundary (`Weight / Height^2`) requires dozens of jagged staircase cuts by axis-aligned trees, whereas precomputing `BMI` gives a **single exact depth-1 straight split** (`low bias + tiny variance!`)!"
        },
        {
          "label": "B",
          "text": "Because division deletes outliers cleanly from training sets."
        },
        {
          "label": "C",
          "text": "Because Decision Trees run faster strictly on ratios < 50."
        },
        {
          "label": "D",
          "text": "Because `Height` alone cannot be read by Gini impurity."
        }
      ],
      "correct": "A",
      "explanation": "Expressing true domain relationships directly lets shallow trees separate diagonals effortlessly with minimal variance."
    }
  ],
  "labFileName": "reducing_underfitting_lab.py",
  "teacherNote": "Curing Underfitting is about releasing unnecessary handcuffs cleanly—check optimizer convergence first, add intuitive domain ratios or quadratic terms second, relax crushing penalties third, and ALWAYS stop right when Validation tops out!"
};

export default function Topic9() {
  return (
    <OverfitTopicShell
      {...TOPIC_DATA}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
