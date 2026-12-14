import React from "react";
import OverfitTopicShell from "../../overfit-underfit/OverfitTopicShell";
import labCode from "./topic14_files/practice_problems_lab.py?raw";
import noteText from "./topic14_files/topic14_note.txt?raw";
import { questions } from "./topic14_files/topic14_questions.js";

const TOPIC_DATA = {
  "topicIndex": 14,
  "title": "Practice Problems",
  "badgeCategory": "Problem Solving Drills • Diagnosing Metrics, Math & Code Bugs",
  "heroSummary": "Sharpen exam (`BCAC701B`) and ML interview instincts across five applied Overfitting & Underfitting problems: calculating exact `Bias² + Variance + σ²` totals, computing `min_samples_leaf` structural caps, classifying broken learning curves, inverting `C` vs `alpha` penalties accurately, and auditing real Python diagnostic assertions!",
  "kpis": [
    {
      "label": "Drill 1",
      "value": "Bias² + Var + σ²",
      "sub": "Exact numerical balance"
    },
    {
      "label": "Drill 2",
      "value": "Curve Diagnosis",
      "sub": "Underfit / Overfit / Leak"
    },
    {
      "label": "Drill 3",
      "value": "Knob Direction",
      "sub": "Tree, KNN, Ridge, SVM"
    },
    {
      "label": "Drill 4",
      "value": "Python Assertions",
      "sub": "Automated verification suite"
    }
  ],
  "whatWhyHowWhen": [
    {
      "heading": "What Exact Question Patterns Appear Most Often on Overfitting & Underfitting Exams?",
      "body": "1) Given `(Train Acc, Val Acc, Leaves)` or a learning curve -> diagnose `Bias vs Variance` and name 2 exact targeted fixes; 2) Parameter-direction questions (`what happens raising KNN k / Ridge alpha / Logistic C / CART min_samples_leaf?`); 3) Compute `Bias² + Variance + Noise` numerical sums; 4) Spot overfitting/underfitting bugs inside raw Python snippets!"
    },
    {
      "heading": "Why Do Students Drop Easy Marks on Knob-Direction Questions?",
      "body": "Because **`C`** (`Logistic/SVC`: bigger = more complex), **`alpha`/`lambda`** (`Ridge/Lasso/ccp`: bigger = simpler), and **`k`** (`KNN`: bigger = simpler!) pull in opposite directions! Drilled side-by-side tables permanently lock all four directions cleanly."
    },
    {
      "heading": "How Should You Approach Every Quantitative Problem Step-by-Step?",
      "body": "1) Check metric polarity (`Accuracy` vs `Error/RMSE`); 2) Compare against Baseline (`Dummy` / Bayes floor); 3) Read `(Train - Val)` gap (`wide = Variance; narrow & low = Bias; narrow & high = Good!`); 4) Pick strictly remedies targeting that diagnosis (`never throw random forests at high bias unless checking GBDT, never gather more identical rows for high bias!`)."
    },
    {
      "heading": "When Can You Run Live Practice Verification Inside Browser Python?",
      "body": "Open `practice_problems_lab.py` right below—it verifies Bias²/Variance sums, leaf limits, Efron optimism gap calculations, and automated diagnostic triage rules with explicit assertions!"
    }
  ],
  "metaphors": [
    {
      "icon": "🧭",
      "title": "Four-Knob Cockpit Compass",
      "text": "Know without blinking: **Overfitting (`Cut Capacity`)** = `+alpha, -C, -max_depth, +min_leaf, +KNN_k, +Dropout`; **Underfitting (`Boost Capacity`)** = exact opposite on every knob!"
    },
    {
      "icon": "🧮",
      "title": "Sanity-Check Algebra First",
      "text": "Remember: `Total MSE = Bias² + Var + σ²` (square Bias first!), `Max Leaves <= min(2^D, floor(N / min_leaf))`, `RER = (Err0 - Err1) / Err0`."
    },
    {
      "icon": "✅",
      "title": "Self-Grading Assert Drills",
      "text": "Run `practice_problems_lab.py` cleanly—every solved problem exercises real formulas checked via Python assertions!"
    }
  ],
  "comparisonTable": {
    "headers": [
      "Parameter / Scenario",
      "Direction Fixing OVERFITTING",
      "Direction Fixing UNDERFITTING",
      "Common Trap"
    ],
    "rows": [
      [
        "CART `max_depth`",
        "**Decrease** (`None -> 3..5`)",
        "**Increase** (`1 -> 4..6`)",
        "Default is `None` (`infinite!`)"
      ],
      [
        "CART `min_samples_leaf`",
        "**Increase** (`1 -> 15..25`)",
        "**Decrease** (`100 -> 5..10`)",
        "Wait: `> 0.5*N` locks 1-leaf stump!"
      ],
      [
        "Ridge/Lasso `alpha`",
        "**Increase** (`0.01 -> 5.0`)",
        "**Decrease** (`100 -> 0.1`)",
        "MUST place `StandardScaler()` beforehand!"
      ],
      [
        "Logistic / SVC `C`",
        "**Decrease** (`100 -> 0.1`)",
        "**Increase** (`0.01 -> 10`)",
        "`C = 1 / lambda` runs OPPOSITE to `alpha`!"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Error-to-Accuracy Polarity Check",
      "definition": "Verifying whether metric climbs higher-is-better (`Accuracy/R2/AUC`) or lower-is-better (`RMSE/MSE/LogLoss`).",
      "relevance": "Prevents backwards interpretation on U-shaped vs Inverted-U plots."
    },
    {
      "term": "Additive Risk Sum (`Bias² + Var + σ²`)",
      "definition": "Remembering to **SQUARE** raw Bias (`(0.5)^2 = 0.25`) before summing Variance & Irreducible variance `σ²`!",
      "relevance": "Frequent numerical calculation trap on quantitative exams."
    },
    {
      "term": "Double-Check `EPV` Threshold",
      "definition": "Roughly `10+` training samples/events per active degree of freedom `df` (`N >= 10 * p`) keeps unregularized linear variance mild.",
      "relevance": "Quick mental check flagging high-dimensional overfit risks."
    },
    {
      "term": "Negative-Control Randomization Check",
      "definition": "Re-running pipeline with scrambled labels `y`: genuine pipelines collapse to chance, proving zero leakage.",
      "relevance": "Distinguishes true high generalization from hidden leak bugs cleanly."
    }
  ],
  "studioMode": "treeDepth",
  "formulas": [
    {
      "name": "Expected Test MSE Numerical Sum (`Square Bias!`)",
      "equation": "If Bias = 0.4, Variance = 0.09, Noise_std sigma = 0.3  =>  MSE = 0.4^2 + 0.09 + 0.3^2 = 0.16 + 0.09 + 0.09 = 0.34",
      "notes": "Notice BOTH `Bias` AND `sigma` must be squared if given un-squared; `Variance` is ALREADY squared!"
    },
    {
      "name": "CART Leaf Ceiling Check",
      "equation": "Max_Leaves = min( 2^max_depth,  floor(N_train / min_samples_leaf) )",
      "notes": "Compute exact cap instantly during hyperparameter audits."
    },
    {
      "name": "KNN Complexity Knob",
      "equation": "Fix Overfit: k ↑ (1 -> 15)   |   Fix Underfit: k ↓ (55 -> 7)",
      "notes": "Smaller `k` increases complexity (`~N/k` df); larger `k` smooths noise."
    },
    {
      "name": "Triage Matrix Code Logic",
      "equation": "(Tr - Val > 10%) -> Overfit | (Val < Goal & |Tr-Val| < 4%) -> Underfit | (Val >= Goal & Gap small) -> Balanced!",
      "notes": "Coded & verified live in `practice_problems_lab.py`!"
    }
  ],
  "caseStudies": [
    {
      "location": "Practice Drill 1 (`Unit Calculation Trap`)",
      "title": "Squared Bias + Noise Calculation (`Bias=0.6, Var=0.12, sigma=0.4`)",
      "detail": "Forgetting to square `0.6` (`0.6 -> 0.36`) and `0.4` (`0.4 -> 0.16`) drops answer wrongly! Exact expected MSE = `0.36 + 0.12 + 0.16 = 0.64`."
    },
    {
      "location": "Practice Drill 2 (`Inverse C vs alpha Pair`)",
      "title": "Tuning Both Logistic (`C`) and Ridge (`alpha`) Away From Overfitting",
      "detail": "Fixing overfitting requires **lowering `C`** (`C: 100 -> 0.1`) AND **raising `alpha`** (`alpha: 0.01 -> 5.0`)."
    },
    {
      "location": "Practice Drill 3 (`Broken Learning Curve Audit`)",
      "title": "Identifying High Bias Ceiling Even With `N=100,000` Samples",
      "detail": "Spot immediately why spending Rs 3 Lakh acquiring `500,000` more rows will yield `+0.0%` improvement when Train & Val already converged flat at `64%`!"
    },
    {
      "location": "Practice Drill 4 (`CART Leaf Cap Problem`)",
      "title": "Why `min_samples_leaf=80` Collapsed `N_train=140` Fold Into 1 Node",
      "detail": "No split can reserve `>= 80` rows in BOTH left & right leaves cleanly (`80 + 80 = 160 > 140`!)."
    }
  ],
  "pitfalls": [
    "Forgetting to square `Bias` OR `sigma` (`std`) before summing `Bias² + Variance + sigma²` (`Wait: Variance is already squared, std sigma is not!`).",
    "Assuming higher `C` strengthens regularization (`higher C WEAKENS regularization in Logistic/SVC!`).",
    "Buying more rows for a flat converged learning curve (`only cures High Variance, never High Bias!`).",
    "Confusing U-shaped *Error* curves with Inverted-U *Accuracy* curves when diagnosing test peaks."
  ],
  "bestPractices": [
    "Double-check whether problem text reports **Bias vs Bias²** and **Variance vs Std (`sigma`)** before summing MSE.",
    "Always verify `2 * min_samples_leaf <= N_train_fold` (`else tree collapses strictly to 1 root leaf!`).",
    "Match diagnosis strictly to remedy: Variance -> constrain/bag/more data; Bias -> expand shape/ease penalties/engineer interactions.",
    "Run `practice_problems_lab.py` end-to-end and test changing parameters yourself to build lasting intuition."
  ],
  "hintPrompt": "Inside the Depth Inspector below AND inside `practice_problems_lab.py`, verify all 5 automated assertions covering numerical `Bias² + Var + σ²`, `min(2^D, N/min_leaf)`, `C vs alpha` directions, and Overfit/Underfit curve classification!",
  "diagnosticQuestions": [
    {
      "id": 1,
      "scenario": "Problem Math Check: An estimator has `Bias = 0.50`, `Variance = 0.15`, and true Gaussian observation noise standard deviation `sigma = 0.40`. What is its **Total Expected Test MSE**?",
      "options": [
        {
          "label": "A",
          "text": "**`0.56`** (`0.50^2 + 0.15 + 0.40^2 = 0.25 + 0.15 + 0.16 = 0.56`)"
        },
        {
          "label": "B",
          "text": "`1.05` (`0.50 + 0.15 + 0.40` un-squared)"
        },
        {
          "label": "C",
          "text": "`0.81` (`0.50^2 + 0.15^2 + 0.40^2`)"
        },
        {
          "label": "D",
          "text": "`0.40` (`only sigma`)"
        }
      ],
      "correct": "A",
      "explanation": "Square Bias (`0.25`) and noise std `sigma` (`0.16`); Variance (`0.15`) is already squared -> sum = `0.56`!"
    },
    {
      "id": 2,
      "scenario": "Problem Code Audit: On `N_train = 100` rows, a student sets `DecisionTreeClassifier(max_depth=6, min_samples_leaf=55)`. How many leaves (`get_n_leaves()`) will the fitted tree contain?",
      "options": [
        {
          "label": "A",
          "text": "**`1` leaf** (`total underfit stump! No split of 100 rows can ever hold >=55 in BOTH children: 55+55=110 > 100!`)"
        },
        {
          "label": "B",
          "text": "`64` leaves (`2^6`)"
        },
        {
          "label": "C",
          "text": "`55` leaves"
        },
        {
          "label": "D",
          "text": "`2` leaves (`55` left and `45` right)"
        }
      ],
      "correct": "A",
      "explanation": "Since `2 * 55 = 110 > 100`, every split violates `min_samples_leaf=55`, halting growth right at the root node!"
    }
  ],
  "labFileName": "practice_problems_lab.py",
  "teacherNote": "Once you can run every calculation here cleanly in your head (`Bias² + Var + σ²`, `2^D vs N/min_leaf`, `C vs alpha`, and `LearnCurve High-Bias vs High-Variance`), no exam question or ML debugging interview on Overfitting & Underfitting can ever trip you up!"
};

export default function Topic14() {
  return (
    <OverfitTopicShell
      {...TOPIC_DATA}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
