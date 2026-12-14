import React from "react";
import OverfitTopicShell from "../../overfit-underfit/OverfitTopicShell";
import labCode from "./topic8_files/reducing_overfitting_lab.py?raw";
import noteText from "./topic8_files/topic8_note.txt?raw";
import { questions } from "./topic8_files/topic8_questions.js";

const TOPIC_DATA = {
  "topicIndex": 8,
  "title": "Reducing overfitting",
  "badgeCategory": "Remediation Playbook • Proven Defenses Taming High Variance",
  "heroSummary": "Taming Overfitting relies on restricting unnecessary degrees of freedom while enriching clean sample signals: tuning complexity caps (`max_depth, min_samples_leaf, k`), applying L1/L2 Regularization & Cost-Complexity Pruning, using Early Stopping & Bagging (`Random Forest`), pruning noisy columns, and gathering diverse data.",
  "kpis": [
    {
      "label": "Defense 1",
      "value": "Regularize / Prune",
      "sub": "L1, L2, ccp_alpha, depth"
    },
    {
      "label": "Defense 2",
      "value": "Bagging Ensembles",
      "sub": "Random Forest cuts Variance"
    },
    {
      "label": "Defense 3",
      "value": "Feature Hygiene",
      "sub": "Drop IDs + noisy cols"
    },
    {
      "label": "Defense 4",
      "value": "More Clean Data",
      "sub": "Or Augmentation / Early Stop"
    }
  ],
  "whatWhyHowWhen": [
    {
      "heading": "What Are the Top Practical Techniques for Reducing Overfitting?",
      "body": "Grouped neatly into 4 levers: 1) **Capacity Constraints** (`max_depth`, `min_samples_leaf`, `max_leaf_nodes`, larger KNN `k`); 2) **Weight Shrinkage / Pruning** (`Ridge alpha`, `Lasso`, `Logistic C`, `ccp_alpha`, `Dropout`); 3) **Training & Data Strategy** (`Early Stopping`, collecting fresh rows, Data Augmentation, dropping ID/noise features via `permutation_importance`); 4) **Variance Ensembling** (`Random Forest Bagging`)."
    },
    {
      "heading": "Why Should Feature Hygiene (`Dropping Noise/IDs`) Happen BEFORE Heavy Tuning?",
      "body": "No amount of delicate `ccp_alpha` tuning performs as cleanly as simply deleting dead surrogate columns (`UserID`, timestamps, collinear clones) revealed useless on held-out **Permutation Importance**!"
    },
    {
      "heading": "How Do We Verify That an Overfitting Fix Actually Worked Without Creating Underfitting?",
      "body": "Monitor `5-Fold CV Mean ± Std` AND `Train-vs-CV Gap`: a real fix **closes the Train-Val gap WHILE lifting Validation/CV accuracy upward cleanly**—never celebrate closing the gap if CV score cratered downward too!"
    },
    {
      "heading": "When Do You Pick Bagging (`Random Forest`) vs Single-Model Regularization (`Ridge/Pruned Tree`)?",
      "body": "Keep single regularized models when strict latency (`< 1ms`) or crisp 1-page rule explanations (`banking/medical`) govern requirements; deploy **Random Forest / Bagging** when highest unseen variance reduction & accuracy dominate!"
    }
  ],
  "metaphors": [
    {
      "icon": "✂️",
      "title": "Pruning Dead Twigs From a Fruit Tree",
      "text": "Trimming unproductive outer twigs (`ccp_alpha / min_samples_leaf`) sends full nutrient support cleanly to sturdy bearing branches (`higher Test accuracy`)."
    },
    {
      "icon": "🪢",
      "title": "Leashing Weight Magnitudes (`L2 Shrinkage`)",
      "text": "Adding `lam * ||w||^2` acts like tension springs keeping noisy weights close to origin unless strong repeated data signal pulls them out."
    },
    {
      "icon": "🧑‍🤝‍🧑",
      "title": "Crowdsourced Second Opinions (`Bagging`)",
      "text": "One brilliant yet erratic judge overfits quirks; averaging 100 independent bootstrap judges washes noise right out!"
    }
  ],
  "comparisonTable": {
    "headers": [
      "Defense Technique",
      "Applies Best To",
      "Primary Mechanism",
      "Watch-Out Guardrail"
    ],
    "rows": [
      [
        "L2 / L1 Regularization (`alpha`, `C`)",
        "Linear, Logistic, SVM, Neural Nets",
        "Shrinks large weights (`L2`) or zeroes noise (`L1`)",
        "MUST apply `StandardScaler` beforehand so penalty treats scales fairly!"
      ],
      [
        "Pre/Post Tree Pruning",
        "Decision Trees (`CART`), GBDT",
        "Caps `max_depth`, enforces `min_samples_leaf`, trims `ccp_alpha`",
        "Don't clamp `min_samples_leaf > 0.3 * N` or collapse to 1 leaf"
      ],
      [
        "Bagging (`Random Forest`)",
        "High-variance Trees",
        "Averages `B` decorrelated bootstrap trees cleanly",
        "Always tune `max_features` & modest `min_samples_leaf` cleanly too"
      ],
      [
        "Early Stopping & Dropout",
        "Deep MLPs, GBDT (`XGBoost / LGBM`)",
        "Halts training at minimum Validation Loss; random activation mask",
        "Monitor a genuine isolated `Validation` loss (`zero Test peeking!`)"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Cost-Complexity Pruning (`ccp_alpha`)",
      "definition": "Minimizes `Impurities(T) + alpha * |T_leaves|`, trimming weak bottom subtrees backward post-growth.",
      "relevance": "Often finds cleaner balance than greedy `max_depth` cuts alone."
    },
    {
      "term": "Data Augmentation",
      "definition": "Synthesizing realistic invariant training variants (`rotations, crops, mild acoustic pitch`) strictly inside Train folds.",
      "relevance": "Expands effective diversity in vision/audio against memorization."
    },
    {
      "term": "Drop-by-Permutation (`Feature Pruning`)",
      "definition": "Removing features whose held-out `X_val` permutation importance sits near zero or negative.",
      "relevance": "Directly lowers noise dimensionality `p / N` without sacrificing signal."
    },
    {
      "term": "Weight Decay (`AdamW` / L2)",
      "definition": "Penalizing squared neural weights smoothly per step (`keeps decision functions smooth`).",
      "relevance": "Standard anti-overfit workhorse in modern deep learning."
    }
  ],
  "studioMode": "regularization",
  "formulas": [
    {
      "name": "Penalized Training Objective",
      "equation": "J_reg(w) = Loss_train(X, y; w)  +  lambda * Penalty(w)   (lambda >= 0)",
      "notes": "Trades higher controlled training loss for dramatically smoother unseen predictions!"
    },
    {
      "name": "Bagging Variance Reduction (`B` Independent Models)",
      "equation": "Var( (1/B) * Sum f_b ) = rho * sigma^2 + ( (1 - rho) / B ) * sigma^2",
      "notes": "Drives independent noise variance term cleanly toward zero as `B -> 100+`!"
    },
    {
      "name": "Safe Leaf Density Heuristic",
      "equation": "min_samples_leaf >= max(5, ceil(0.015 * N_train))   (tune cleanly on CV!)",
      "notes": "Blocks single-row outlier isolation in noisy tabular data."
    },
    {
      "name": "Regularized Validation Verification",
      "equation": "Success iff: (Val_Score_after > Val_Score_before)  AND  (Gap_after < Gap_before)",
      "notes": "Confirms Variance shrank WITHOUT sacrificing true signal to Bias!"
    }
  ],
  "caseStudies": [
    {
      "location": "Kolkata Churn Prediction Stack",
      "title": "Combined 1-2-3 Defense Raised Test Accuracy `72% -> 89%`",
      "detail": "Step 1 dropped `AccountID` + 8 negative-permutation noise columns (`72% -> 80%`); Step 2 tuned Ridge `alpha` (`80% -> 84%`); Step 3 upgraded to Bagged Random Forest (`89%`)."
    },
    {
      "location": "Bengaluru Fintech Image KYC",
      "title": "Augmentation + Dropout + Early Stopping Cured CNN Overfit",
      "detail": "1,200 Aadhaar/PAN scans hit `100%` Train / `78%` Val; mild brightness/tilt augmentation + `Dropout(0.3)` + Validation Early Stopping hit `94%` Val cleanly!"
    },
    {
      "location": "Siliguri Tea Grade Regression",
      "title": "Lasso Feature Pruning Automatically Dropped 11 Useless Spectral Bands",
      "detail": "Using `LassoCV` kept strictly the 4 meaningful chlorophyll wavelengths and zeroed 11 noisy infrared channels cleanly."
    },
    {
      "location": "Chennai Emergency Triage Tree",
      "title": "`ccp_alpha=0.008` Preserved Deeper Useful Branch While Cutting Noisy Tails",
      "detail": "Post-pruning kept a clean depth-4 branch for rare shock symptoms while slicing noisy depth-8 twigs off healthy cohorts."
    }
  ],
  "pitfalls": [
    "Applying L1/L2 Ridge/Lasso WITHOUT calling `StandardScaler()` beforehand (`penalizes INR thousands unfairly vs percentages!`).",
    "Running SMOTE or Image Data Augmentation BEFORE CV / Train-Val splitting (`leaks variants directly across folds!`).",
    "Assuming adding more trees (`n_estimators = 50 -> 500`) to **Gradient Boosting** behaves like Bagging (`false—extra boosting trees ADD overfitting unless shrunk + stopped early!`).",
    "Over-reducing features aggressively (`throwing out helpful correlated markers alongside dead noise`)."
  ],
  "bestPractices": [
    "Start cleanly with schema cleanup (drop IDs/post-outcomes) and train-only `Pipeline` transforms first.",
    "Regularize systematically across logarithmic CV grids (`alpha in [1e-3, 1e-2, 0.1, 1, 10]`, `max_depth in [2,3,4,5,6]`).",
    "Use **Ensembles (`RandomForest`, tuned `GBDT + early stopping`)** whenever single tuned models still carry residual variance.",
    "Invest in genuinely diverse clean training samples (`and verify learning curve slope first!`)."
  ],
  "hintPrompt": "Step across `λ = 0.00 -> 0.05 -> 0.50 -> 5.00` inside the Regularization Penalty Studio below—notice L2 Norm shrinks `14.8 -> 3.1` cleanly as Test Accuracy peaks `71.0% -> 88.2%` before crossing into bias at `5.00`!",
  "diagnosticQuestions": [
    {
      "id": 1,
      "scenario": "Why MUST `StandardScaler()` precede `Ridge(alpha=1.0)` or `Lasso(alpha=0.1)` inside a Pipeline?",
      "options": [
        {
          "label": "A",
          "text": "Because penalizing raw `||w||^2` or `|w|` punishes features on small unit ranges (`larger coefficients like weight_per_meter`) vastly harder than features in tiny fractions (`like Salary_in_Rupees`), making penalty unfair and arbitrary!"
        },
        {
          "label": "B",
          "text": "Because scikit-learn crashes with `ScaleError` without `StandardScaler()`."
        },
        {
          "label": "C",
          "text": "Because Lasso requires target labels `y` normalized to `[0, 1]`."
        },
        {
          "label": "D",
          "text": "Because scaling eliminates the need for Cross-Validation completely."
        }
      ],
      "correct": "A",
      "explanation": "Penalty treats every weight `w_j` symmetrically—so input features `X_j` MUST stand on comparable standardized scales."
    },
    {
      "id": 2,
      "scenario": "Adding more trees (`n_estimators: 100 -> 1,000`) almost NEVER increases overfitting in **`Random Forest`**, yet easily **DOES** increase overfitting in **`Gradient Boosting`**. Why?",
      "options": [
        {
          "label": "A",
          "text": "Random Forest **averages** independent bootstrap trees (`converging variance smoothly down`), whereas Gradient Boosting **adds** sequential residual-chasing trees (`steadily increasing capacity unless stopped early!`)."
        },
        {
          "label": "B",
          "text": "Gradient Boosting uses `StandardScaler` internally on tree depth."
        },
        {
          "label": "C",
          "text": "Random Forest ignores labels `y` after 100 trees."
        },
        {
          "label": "D",
          "text": "Both strictly increase overfitting identically past 100 trees."
        }
      ],
      "correct": "A",
      "explanation": "Averaging reduces variance toward an asymptote; sequential residual summation accumulates complexity."
    }
  ],
  "labFileName": "reducing_overfitting_lab.py",
  "teacherNote": "Treat Reducing Overfitting like tuning camera focus, not dimming the screen! Drop useless ID noise first, normalize before shrinking, sweep penalties smoothly via CV, and stop cleanly at peak validation—not when Training falls low!"
};

export default function Topic8() {
  return (
    <OverfitTopicShell
      {...TOPIC_DATA}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
