import React from "react";
import MiniProjectTopicShell from "../../miniproject/MiniProjectTopicShell";
import labCode from "./topic8_files/model_training_lab.py?raw";
import noteText from "./topic8_files/topic8_note.txt?raw";
import { questions } from "./topic8_files/topic8_questions.js";

const TOPIC_DATA = {
  "topicIndex": 8,
  "title": "Model training",
  "badgeCategory": "Stage 9 • Optimization Convergence, Learning Rate Stability, Regularization & Pipeline Fit",
  "heroSummary": "Model Training converts the winning Pipeline blueprint into reproducible learned parameters—requiring **feature standardization for gradient descent**, **convergence & early-stopping checks**, **fixed random seeds**, and a clean **100% `Train_Pool` Refit** prior to Test & Serialization!",
  "kpis": [
    {
      "label": "Speed + Stability",
      "value": "Standardize X",
      "sub": "Smooth circular GD contours"
    },
    {
      "label": "Stop Guard",
      "value": "Loss Curve + Early Stop",
      "sub": "Never under-iterate or blow up"
    },
    {
      "label": "Final Step",
      "value": "100% Pool Refit",
      "sub": "Recover final CV fold slice"
    },
    {
      "label": "Artifact",
      "value": "Atomic Pipeline",
      "sub": "Save Scaler + Weights + Tau*"
    }
  ],
  "whatWhyHowWhen": [
    {
      "tag": "WHAT",
      "heading": "What Actually Happens During Gradient & Analytical Model Training?",
      "body": "Linear/Logistic optimizes convex cross-entropy/MSE smoothly (`either exact linear algebra OR scaled Gradient Descent / L-BFGS`); Trees greedily maximize purity reductions down bounded depths; K-Means alternates nearest-centroid assignment and mean re-centering across multiple starts.",
      "bulletPoints": [
        "Gradient Descent requires step size `eta` small enough not to overshoot/diverge",
        "L2/L1 constraints (`alpha, C`) prevent weight explosion during collinearity",
        "Reproducibility demands fixed `random_state` & deterministic thread settings"
      ]
    },
    {
      "tag": "WHY",
      "heading": "Why Unscaled Inputs, Bad Learning Rates & Skipping Final Pool Refit Break Training",
      "body": "Without `StandardScaler`, steep elongated loss valleys make Gradient Descent bounce wildly (`ConvergenceWarning!`). Meanwhile, stopping training before loss plateaus underfits severely (`High Bias`), and deploying Fold #1 weights directly wastes 20% of your hard-won `Train_Pool`!",
      "bulletPoints": [
        "Always verify monotonic loss drop (`no NaN/oscillating divergence`)",
        "Use Validation Early Stopping on iterative ensembles/nets rather than guessing epochs",
        "Refit final locked Pipeline across 100% of `Train_Pool` before Testing ONCE"
      ]
    },
    {
      "tag": "HOW",
      "heading": "How the Final Production Refit & Atomic Bundle Serialization Executes",
      "body": "Verify training loss convergence & iteration ceiling (`max_iter=1000` cleanly converged) -> Inspect Training vs Validation Learning Curve (`diagnose High Bias vs High Variance`) -> Execute `champion_pipe.fit(Train_Pool, y_pool)` -> Bundle `(champion_pipe, threshold_tau*, train_psi_bins)` cleanly!"
    },
    {
      "tag": "WHEN",
      "heading": "When Training Should Use Closed-Form Solvers vs Mini-Batch Stochastic Gradients",
      "body": "For `p < 10,000` Ridge/OLS fits in milliseconds via exact Cholesky/QR factorization (`zero learning rate needed!`). Once `N > 100,000` or deep architectures enter, mini-batch Adam/SGD + validation early stopping scales linearly."
    }
  ],
  "metaphors": [
    {
      "title": "Hiking Down a Circular Bowl vs an Unscaled Canyon Ravine",
      "text": "`StandardScaler` turns a razor-thin steep canyon (`Age 20..70 vs Income 10k..500k`) into a smooth round bowl—so gradient steps drop straight toward the minimum cleanly without bouncing!"
    },
    {
      "title": "Assembling All Practice Players Into Full Squad Before Game Day",
      "text": "During 5-Fold tuning each model trained on 80% slices; after crowning the best recipe, refit across 100% `Train_Pool` before facing Sealed Test!"
    }
  ],
  "comparisonTable": {
    "title": "Model Training Diagnostics & Remedies",
    "headers": [
      "Training Symptom",
      "Root Cause",
      "Clean Fix"
    ],
    "rows": [
      [
        "Loss explodes to `NaN / Inf`",
        "Learning rate `eta` too big or unscaled huge `X`",
        "Wrap `StandardScaler`, clip outliers, drop `eta` 5x"
      ],
      [
        "`ConvergenceWarning` hits `max_iter`",
        "Features unscaled or tight tolerance under-iterated",
        "Standardize `X` inside Pipeline & raise `max_iter` cleanly"
      ],
      [
        "Train Loss high & Validation Loss identically high",
        "`High Bias` (underfitting / excessive `L2` / shallow tree)",
        "Lower `L2`, unlock relevant domain ratios, raise tree depth"
      ],
      [
        "Train Loss `0.01`, Validation Loss `0.48`",
        "`High Variance` (overfitting training noise)",
        "Raise `L2`, prune depth/leaves, prune noisy columns"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Condition Number (Ill-Conditioning)",
      "definition": "Ratio of steepest vs flattest Hessian curvature (`inflated vastly when scales differ 10,000x`), slowing gradient solvers.",
      "relevance": "Cured instantaneously by StandardScaler."
    },
    {
      "term": "Early Stopping",
      "definition": "Halting iterative gradient boosting or gradient descent cleanly once validation loss stops improving across `patience` rounds.",
      "relevance": "Automatic optimal iteration regularization."
    },
    {
      "term": "Learning Curve (`Train vs Val vs N`)",
      "definition": "Diagnostic plot comparing training vs validation errors as training sample count increases.",
      "relevance": "Tells whether adding more rows actually helps (`High Variance`) or fails (`High Bias`)."
    },
    {
      "term": "Final Pool Refit",
      "definition": "Re-training ONLY the winning Pipeline & fixed hyperparameters across 100% of `Train_Pool` (`not X_test!`).",
      "relevance": "Captures full training signal prior to deployment."
    }
  ],
  "studioMode": "modeling",
  "formulas": [
    {
      "name": "Regularized Gradient Descent Update",
      "equation": "w <- w - eta * [ (1/N) * X^T (yhat - y) + lambda * w ]   (after Z-scaling X!)",
      "note": "Smooth uniform scaling guarantees steady exponential loss decay."
    },
    {
      "name": "Learning Rate Divergence Guard",
      "equation": "Monitor Loss_t <= Loss_{t-1} (smoothly) & Check non-NaN weights post-fit",
      "note": "Assertions catch silent exploding updates cleanly inside scripts."
    }
  ],
  "caseStudies": [
    {
      "domain": "Logistic Training Stability Fix",
      "title": "Fixing Unscaled Income Crash Reduced Iterations 20x & Lowered Log-Loss",
      "detail": "Raw `[Age, Annual_Income_INR]` Logistic GD bounced violently (`eta=0.1` hit `NaN`) until Z-scoring settled convergence smoothly in 120 steps.",
      "outcome": "Deterministic convergence + reproducible weights across runs."
    },
    {
      "domain": "XGBoost Early Stopping Saver",
      "title": "Validation Patience Stopped Training cleanly at Tree #92 (`Before 500-Tree Overfit`)",
      "detail": "Monitoring OOF validation Log-Loss stopped boosting at iteration #92 while Training kept dropping toward 0.00.",
      "outcome": "4x faster inference + tighter test generalization."
    }
  ],
  "pitfalls": [
    "Training iterative GD/Logistic on wildly unscaled columns (`Rupees + Booleans`).",
    "Running Early Stopping directly against **`X_test`** instead of a dedicated Validation carve-out (`test leakage!`).",
    "Re-using Fold #1's 80%-trained weights permanently instead of refitting final champion cleanly on 100% `Train_Pool`."
  ],
  "bestPractices": [
    "Verify optimization loss decreases smoothly and weights stay finite (`no NaNs`).",
    "Check Train vs Validation Learning Curves to diagnose High Bias vs High Variance cleanly.",
    "Serialize the complete **Refitted Pipeline + Cutoff + Baseline Stats** atomically."
  ],
  "hintPrompt": "Run Topic 8's pure-NumPy Training Convergence Lab below comparing bouncing divergent GD (`Unscaled X`) against crisp exponential convergence (`Standardized X`)!",
  "diagnosticQuestions": [
    {
      "id": "mp8_d1",
      "scenario": "Running Gradient Descent on unscaled `[Debt_Ratio (0..1), Annual_Income (100000..5000000)]` prints `NaN` weights within 4 steps (`even at eta=0.01`). Why & how do you fix cleanly?",
      "options": [
        {
          "label": "A",
          "text": "Huge feature magnitude causes massive `5,000,000 * residual` gradient steps (`ill-conditioned curvature`); wrap **`StandardScaler`** inside Pipeline!"
        },
        {
          "label": "B",
          "text": "Because Annual_Income requires clustering first"
        },
        {
          "label": "C",
          "text": "Increase learning rate `eta` to 10.0"
        },
        {
          "label": "D",
          "text": "Delete Debt_Ratio column completely"
        }
      ],
      "correct": "A",
      "explanation": "Standardizing `X` puts every coordinate on variance=1, smoothing gradient curvature immediately."
    },
    {
      "id": "mp8_d2",
      "scenario": "Learning Curves show `Train Accuracy = 71%` and `Validation Accuracy = 70%` flattened tightly together even at `N = 5,000`. Will collecting `20,000` more identical rows fix this cleanly?",
      "options": [
        {
          "label": "A",
          "text": "**NO (`High Bias / Underfitting`)**: converged ceiling shows adding more rows won't raise accuracy; add richer domain features or relax heavy regularization!"
        },
        {
          "label": "B",
          "text": "YES — 20k rows fixes flat High Bias automatically"
        },
        {
          "label": "C",
          "text": "Increase `L2` penalty 10x stronger"
        },
        {
          "label": "D",
          "text": "Lower `max_iter` to 10"
        }
      ],
      "correct": "A",
      "explanation": "When Train and Val converge tightly at poor accuracy, the model lacks expressive signal (`High Bias`), not data volume."
    }
  ],
  "labFileName": "model_training_lab.py",
  "teacherNote": "Smooth optimization starts with scaling: wrap `StandardScaler` ahead of every gradient/linear learner, inspect loss convergence curves cleanly, keep early stopping inside Validation (`never X_test!`), and refit final champions cleanly on 100% `Train_Pool`."
};

export default function Topic8() {
  return (
    <MiniProjectTopicShell
      {...TOPIC_DATA}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
