import React from "react";
import OverfitTopicShell from "../../overfit-underfit/OverfitTopicShell";
import labCode from "./topic7_files/causes_of_underfitting_lab.py?raw";
import noteText from "./topic7_files/topic7_note.txt?raw";
import { questions } from "./topic7_files/topic7_questions.js";

const TOPIC_DATA = {
  "topicIndex": 7,
  "title": "Causes of underfitting",
  "badgeCategory": "Root Cause Forensics • Why Models Miss Genuine Patterns",
  "heroSummary": "Underfitting happens whenever a learning setup lacks the representational richness, signal inputs, optimization freedom, or convergence steps needed to model true structure—driven by rigid linear shapes, crushing regularization penalties, premature training termination, missing features, or broken preprocessing.",
  "kpis": [
    {
      "label": "Cause 1",
      "value": "Model Too Simple",
      "sub": "Line fitting curved trend"
    },
    {
      "label": "Cause 2",
      "value": "Crushed by Penalty",
      "sub": "Huge alpha / tiny C / leaf cap"
    },
    {
      "label": "Cause 3",
      "value": "Missing Features",
      "sub": "Raw col hides ratio/signal"
    },
    {
      "label": "Cause 4",
      "value": "Failed Convergence",
      "sub": "Few epochs / unscaled GD"
    }
  ],
  "whatWhyHowWhen": [
    {
      "heading": "What Are the 5 Core Causes Behind Underfitting?",
      "body": "1) **Inadequate Model Family** (`Linear Regression` trying to learn circular, XOR, or seasonal U-shaped patterns); 2) **Over-Regularization** (`Ridge alpha=1000`, `max_depth=1`, excessive Dropout `0.85`); 3) **Missing / Unengineered Features** (`raw Income without EMI_to_Income ratio`, dropped categories); 4) **Premature Optimization Stop / Poor Learning Rate** (`max_iter=5` leaving GD unfinished); 5) **Excessive Dimensionality Loss** (`PCA(n_components=1)` wiping out target axes)."
    },
    {
      "heading": "Why Do Broken Preprocessing / Unscaled Gradient Descent Look Identical to Structural Underfitting?",
      "body": "When features span `Age [20..70]` and `Salary [20,000..500,000]` without `StandardScaler`, Gradient Descent (`LogisticRegression / MLP / SVM`) zig-zags sluggishly along narrow steep canyons and terminates early at `60%` Train & `59%` Test—mimicking rigid High Bias!"
    },
    {
      "heading": "How Does Aggressive Over-Pruning Trigger Instant Underfitting?",
      "body": "Setting `ccp_alpha=0.15` or `min_samples_leaf=0.4` (`40%` minimum per child) cuts away genuinely predictive branches until the Decision Tree shrinks down to 1 useless root majority box!"
    },
    {
      "heading": "When Is High Training Error Caused by Unfixable Data Noise Instead of Underfitting?",
      "body": "Always verify with one flexible non-linear model (`HistGradientBoosting` / `RandomForest` / `Poly Deg 4`): if flexible models ALSO fail to rise significantly above your linear baseline on training & CV, labels are genuinely noisy (`Bayes limit`), whereas if flexible models jump cleanly by `+15%`, your original setup suffered true **Underfitting**!"
    }
  ],
  "metaphors": [
    {
      "icon": "🧱",
      "title": "Chiseling a Statue With One Flat Brick (`Rigid Assumptions`)",
      "text": "Linear models possess only straight flat cuts—no matter how many data rows you provide, a flat plane cannot bend around nested circles!"
    },
    {
      "icon": "🛑",
      "title": "Parking Brake Pulled Halfway Up (`Over-Regularization`)",
      "text": "Setting `L2 alpha = 10,000` or `min_samples_leaf = 45%` chokes the engine completely—preventing overfitting by stopping movement altogether!"
    },
    {
      "icon": "🪫",
      "title": "Unplugging the Charger at 12% (`Under-Training`)",
      "text": "Setting `max_iter=5` or `learning_rate=1e-6` halts optimizer learning mid-climb, yielding dismal accuracy everywhere."
    }
  ],
  "comparisonTable": {
    "headers": [
      "Root Cause",
      "Broken Config Example",
      "Hidden Mechanism",
      "Targeted Remedy"
    ],
    "rows": [
      [
        "Over-Simple Architecture",
        "OLS Linear fitting `y = x^2`",
        "Zero curvature parameter in linear equation",
        "Add polynomial features, spline, RBF kernel, or Tree/GBDT"
      ],
      [
        "Over-Regularization",
        "`DecisionTree(max_depth=1)` or `Ridge(alpha=1000)`",
        "Penalties kill valid multi-feature structure",
        "Lower `alpha` / `ccp_alpha`, raise `C` / `max_depth` via CV"
      ],
      [
        "Unscaled / Unconverged Optimizer",
        "`MLP / Logistic` on raw Rupees with `max_iter=20`",
        "Conditioning skew stalls GD before convergence",
        "Add `StandardScaler`, raise `max_iter` / tune `lr`"
      ],
      [
        "Starved Feature Engineering",
        "Dropped categorical strings; omitted interaction ratios",
        "Crucial separation info never reached `X`",
        "OneHotEncode strings; add domain ratios (`x1/x2`, `x1*x2`)"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Structural Specification Error",
      "definition": "Choosing a linear additive functional form when reality follows nonlinear thresholds, cycles, or interactions.",
      "relevance": "Can never be fixed merely by lowering training step size or adding duplicate rows."
    },
    {
      "term": "Premature Stopping / Under-Convergence",
      "definition": "Stopping iterative gradient/boosting updates while training loss is still dropping steeply.",
      "relevance": "Inspect loss-vs-epoch plot and eliminate `ConvergenceWarning` cleanly."
    },
    {
      "term": "Dimensionality Compression Loss",
      "definition": "Aggressive unsupervised reduction (`PCA k=2`) discarding fine separating directions carrying target `y` signal.",
      "relevance": "Always test validation score before & after PCA."
    },
    {
      "term": "Zero-Split Leaf Collapse",
      "definition": "When `min_samples_leaf` (`> 0.5 * N`) or huge `min_impurity_decrease` blocks even the root split, yielding 1 leaf.",
      "relevance": "Verify `dt.get_n_leaves() > 1` cleanly."
    }
  ],
  "studioMode": "biasvar",
  "formulas": [
    {
      "name": "Linear Failure on Quadratic Truth (`Symmetric`)",
      "equation": "Cov(x, x^2) = 0  over [-a, +a]   =>   OLS Linear fit returns exact slope w_1 = 0!",
      "notes": "Mathematically blind to symmetric U-shapes without `x^2` or two tree cuts!"
    },
    {
      "name": "Under-Converged GD Condition",
      "equation": "|| grad L(w_final) ||  >>  0   and   L(epoch t) still falling linearly",
      "notes": "Proves optimizer stopped early rather than lacking model flexibility!"
    },
    {
      "name": "Over-Penalized Tree Splitting Gate",
      "equation": "Gain_max < min_impurity_decrease   OR   min(N_L, N_R) < min_samples_leaf",
      "notes": "Tree freezes into constant root prior."
    },
    {
      "name": "Feature Compression Loss Check",
      "equation": "Explained_Variance_PCA(95%)  !=  Target_Predictive_Signal(y)!",
      "notes": "Low-variance directions in `X` frequently hold high predictive signal for `y`!"
    }
  ],
  "caseStudies": [
    {
      "location": "Kolkata Ride Pricing Analytics",
      "title": "Symmetric Night/Noon Demand Missed by Linear Regression (`w1 = 0`!)",
      "detail": "Centered around 2 PM, temperature/traffic surges asymmetrically and symmetrically (`Cov(x, x^2)=0`), pinning OLS slope flat at `0` until hour-of-day bins & trees boosted `R2` from `0.02` to `0.85`!"
    },
    {
      "location": "Pune Credit Risk Classifier",
      "title": "`lbfgs failed to converge` Left Unscaled Model Underfit at `64%`",
      "detail": "`Income [20k..900k]` dwarfed `DefaultCount [0..5]` by 100,000x; adding `StandardScaler()` eliminated `ConvergenceWarning` immediately and jumped Test Acc `64% -> 88%`!"
    },
    {
      "location": "Siliguri Retail Inventory Forecasting",
      "title": "`min_impurity_decrease=0.05` Froze Multi-Class Tree at Root",
      "detail": "With 5 evenly balanced categories, average single weighted Gini drops equaled `~0.025`; blocking `< 0.05` prevented ANY split from occurring cleanly!"
    },
    {
      "location": "Medical Diagnostic Pipeline",
      "title": "Dropping Missing-Flag Indicators Starved Decision Splits",
      "detail": "Simply filling `NaN` silently with mean discarded valuable clinical insight (`missing lab tests signaled healthier triage patients!`); setting `add_indicator=True` cured underfitting cleanly."
    }
  ],
  "pitfalls": [
    "Leaving `ConvergenceWarning` ignored in production notebooks (`undertrained optimizer masquerades as High Bias!`).",
    "Assuming unsupervised `PCA(n_components=3)` retains 100% of classification separability automatically.",
    "Setting `min_impurity_decrease` arbitrarily high (`like 0.10`) when multiclass/imbalanced gains stay numerically small (`0.005–0.03`).",
    "Adding `Ridge(alpha=1000)` on tiny unstandardized inputs, shrinking every slope to 0."
  ],
  "bestPractices": [
    "Always inspect **loss-vs-iteration** curves AND confirm zero `ConvergenceWarning` flags first (`apply StandardScaler + adequate max_iter`).",
    "Run one flexible nonlinear sanity probe (`HistGradientBoosting / RandomForest / RBF SVC`) to separate true solvable Underfitting from Bayes noise limits.",
    "Verify `dt.get_depth()` & `dt.get_n_leaves() > 1` so aggressive constraints didn't collapse trees to 1 root box.",
    "Check feature availability: encode categories cleanly (`OneHotEncoder`), include missingness indicators (`add_indicator=True`), and test domain interaction ratios."
  ],
  "hintPrompt": "Inside the Target Studio below, toggle `High Bias + Low Variance (Underfit)` (`Bias² = 52 units`): notice how consistently all dots land off-target (`zero scatter, wrong hypothesis shape`)!",
  "diagnosticQuestions": [
    {
      "id": 1,
      "scenario": "You train `LogisticRegression()` directly on unscaled `[Income_INR (10,000..900,000), Children (0..4)]` with `max_iter=30` and receive `Train=59%, Test=58%` alongside `ConvergenceWarning`. What is the #1 fastest fix?",
      "options": [
        {
          "label": "A",
          "text": "Wrap `StandardScaler()` cleanly ahead of `LogisticRegression(max_iter=1000)` inside a `Pipeline` so gradient steps normalize across both scales and finish converging!"
        },
        {
          "label": "B",
          "text": "Increase L2 regularization `alpha` (`lower C = 0.0001`) to slow gradients further."
        },
        {
          "label": "C",
          "text": "Delete `Income_INR` completely."
        },
        {
          "label": "D",
          "text": "Double `test_size` from `0.2` to `0.5`."
        }
      ],
      "correct": "A",
      "explanation": "Massive feature scale mismatch warps loss contours into skinny valleys that stall optimizers prematurely unless scaled."
    },
    {
      "id": 2,
      "scenario": "Why can `PCA(n_components=2)` upstream of classification trigger sudden severe **Underfitting** even when those 2 PCs explain `92%` of feature variance `Var(X)`?",
      "options": [
        {
          "label": "A",
          "text": "PCA maximizes unsupervised input variance `X` without inspecting labels `y`—so the `8%` discarded minor axis might contain the exact class separation boundary!"
        },
        {
          "label": "B",
          "text": "PCA multiplies training error by `100` manually inside scikit-learn."
        },
        {
          "label": "C",
          "text": "PCA forces Decision Trees to become Logistic Regressors."
        },
        {
          "label": "D",
          "text": "PCA duplicates training rows (`overfitting!`)."
        }
      ],
      "correct": "A",
      "explanation": "High-variance directions in `X` (like image lighting or units) needn't align with predictive class axes."
    }
  ],
  "labFileName": "causes_of_underfitting_lab.py",
  "teacherNote": "Never accept 'our data is too noisy (`62%`)' until you rule out ALL FIVE Underfitting culprits: Rigid shape, Crushed penalty, Unscaled unconverged optimizer, Over-pruned tree constraints, and Missing domain interactions!"
};

export default function Topic7() {
  return (
    <OverfitTopicShell
      {...TOPIC_DATA}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
