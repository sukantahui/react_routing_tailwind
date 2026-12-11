import React from "react";
import MlrTopicShell from "../../mlr/MlrTopicShell";
import labCode from "./topic8_files/feature_selection_in_regression_lab.py?raw";
import noteText from "./topic8_files/topic8_note.txt?raw";
import questions from "./topic8_files/topic8_questions.js";

const TOPIC_DATA = {
  "topicIndex": 8,
  "title": "Feature selection in regression",
  "badgeCategory": "Parsimony • Adjusted R², AIC/BIC & Regularization",
  "heroSummary": "Plain training R² never goes down — throwing even random coin tosses into OLS increases R² artificially! Feature selection protects generalization by choosing the leanest feature subset using Adjusted R², AIC/BIC, Cross-Validation, Stepwise search, or Lasso sparsity.",
  "kpis": [
    {
      "label": "Plain R² Flaw",
      "value": "Monotonic Up!",
      "sub": "Always rises on useless noise"
    },
    {
      "label": "Adjusted R²",
      "value": "Penalizes p",
      "sub": "Drops if added gain < chance"
    },
    {
      "label": "Info Criteria",
      "value": "AIC / BIC",
      "sub": "Lower score = leaner fit"
    },
    {
      "label": "Embedded Method",
      "value": "Lasso (L1)",
      "sub": "Shrinks noisy slopes to 0"
    }
  ],
  "whatWhyHowWhen": [
    {
      "heading": "What Is Feature Selection in Regression?",
      "body": "Choosing the optimal subset of informative predictors out of p candidates so you keep genuine signal, discard redundant noise, prevent overfitting, and keep models interpretable."
    },
    {
      "heading": "Why Does Plain R² Fool Beginners Into Bloated Models?",
      "body": "Recall R² = 1 - SSE / TSS. Because OLS minimizes SSE, adding a random noise column X_junk can only make SSE stay equal or edge slightly lower by accidental correlation! Adjusted R² corrects this via dividing SSE/(n - p - 1), rising ONLY if partial t² > 1."
    },
    {
      "heading": "How Do Filter, Wrapper, and Embedded Families Differ?",
      "body": "Filter checks marginal stats (r, mutual info) pre-model; Wrapper (Forward/Backward/RFE) evaluates subsets directly with CV/AIC/BIC; Embedded (Lasso L1) performs automatic selection inside objective minimization."
    },
    {
      "heading": "When Should Domain Knowledge Override Pure Automated Stepwise?",
      "body": "Automated Forward/Backward stepwise p-value hunting inflates false positives on noisy splits. Always prioritize domain causal validity, validate final subsets with K-Fold Test RMSE or BIC, and never blindly drop needed confounders."
    }
  ],
  "metaphors": [
    {
      "icon": "🎒",
      "title": "Trekker's Backpack Weight Check (Adjusted R²)",
      "text": "Plain R² gives points for EVERY item you pack — even heavy useless bricks. Adjusted R² weighs usefulness vs carrying cost `(n - p - 1)`, rewarding packing ONLY tools that earn their weight!"
    },
    {
      "icon": "🧹",
      "title": "Forward Building vs Backward Pruning",
      "text": "Forward Selection starts empty and adds the strongest helper step by step; Backward Elimination starts packed with everything and removes the weakest redundant item one at a time."
    },
    {
      "icon": "✂️",
      "title": "Lasso's Diamond Scissors (L1 Penalty)",
      "text": "Unlike smooth Ridge that keeps tiny non-zero weights on junk columns, Lasso's sharp diamond penalty snips weak feature coefficients straight to exact 0.0!"
    }
  ],
  "comparisonTable": {
    "headers": [
      "Criterion / Method",
      "Formula / Mechanism",
      "Goal / Rule"
    ],
    "rows": [
      [
        "Adjusted R²",
        "1 - [ (1 - R²)(n - 1) / (n - p - 1) ]",
        "MAXIMIZE (rises only when added feature t² > 1)"
      ],
      [
        "AIC (Akaike)",
        "n · ln(SSE / n) + 2(p + 1)",
        "MINIMIZE (milder penalty -> favors prediction)"
      ],
      [
        "BIC (Bayesian)",
        "n · ln(SSE / n) + ln(n)·(p + 1)",
        "MINIMIZE (stricter when n >= 8 -> favors sparser truth)"
      ],
      [
        "Out-of-Sample CV RMSE",
        "Mean RMSE across K validation folds",
        "MINIMIZE (direct empirical generalization test)"
      ],
      [
        "Lasso (L1 Regression)",
        "min SSE + λ·Σ|b_j|",
        "Zeros redundant/weak slopes automatically"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Adjusted R² (R²_adj)",
      "definition": "1 - [SSE/(n-p-1)] / [TSS/(n-1)], penalizing extra parameters against degrees of freedom.",
      "relevance": "Can actually turn LOWER (even negative!) if noisy predictors waste degrees of freedom without cutting SSE meaningfully."
    },
    {
      "term": "Forward Stepwise Selection",
      "definition": "Greedy wrapper starting at 0 features, iteratively adding whichever candidate drops SSE / raises Adjusted R² most.",
      "relevance": "Fast O(p²) alternative to checking all 2^p subsets when p is moderately large."
    },
    {
      "term": "Backward Elimination",
      "definition": "Starting with full feature matrix (requires n > p + 1) and dropping the single variable with highest p-value / smallest t² iteratively.",
      "relevance": "Better than Forward when two suppressor predictors need each other initially to reveal value."
    },
    {
      "term": "BIC vs AIC Penalty",
      "definition": "BIC scales penalty by ln(n) while AIC uses fixed factor 2 per parameter.",
      "relevance": "Since ln(n) > 2 for all n >= 8, BIC always prefers simpler, fewer-feature models than AIC."
    }
  ],
  "studioMode": "feature_selection_adjr2",
  "formulas": [
    {
      "name": "Adjusted R² Exact Formula",
      "equation": "Adj_R² = 1 - ( (1 - R²) · (n - 1) ) / (n - p - 1)",
      "notes": "Notice ratio: Adj_R² improves upon adding one feature X_{p+1} IF AND ONLY IF its partial F (or t²) exceeds 1.0!"
    },
    {
      "name": "AIC & BIC Information Criteria (OLS Gaussian Form)",
      "equation": "AIC = n·ln(SSE/n) + 2k   |   BIC = n·ln(SSE/n) + ln(n)·k   (k = p + 1)",
      "notes": "Lower value wins; balances goodness-of-fit log-likelihood against model complexity penalty."
    }
  ],
  "caseStudies": [
    {
      "location": "Kolkata Housing Feature Audit",
      "title": "Catching Fake Lift from 'House_Pin_Last_Digit'",
      "detail": "Adding useless random noise raised training R² from 0.9945 to 0.9949, fooling plain metrics; Adjusted R² immediately dropped from 0.9934 down to 0.9921 and Test RMSE worsened, confirming noise rejection."
    },
    {
      "location": "Haldia Retail Analytics",
      "title": "Forward Selection Picking 2 True Ad Drivers Out of 6 Candidates",
      "detail": "Cross-validated AIC/BIC halted cleanly right after selecting `YouTube_Spend` and `Insta_Spend`, ignoring noisy weather/day-of-week junk columns."
    }
  ],
  "pitfalls": [
    "Using plain training R² to declare a 20-feature model 'better' than a clean 3-feature model.",
    "Trusting naive stepwise p-values (`p < 0.05`) AFTER running selection on the same training data (post-selection p-values look artificially tiny!).",
    "Running Filter Pearson-r pre-screening blindly and throwing away a variable whose value only appears nonlinearly or after controlling for X₁."
  ],
  "bestPractices": [
    "Always compare candidate models via **Test / K-Fold CV RMSE**, **Adjusted R²**, or **BIC** — never training R² alone.",
    "If using automated selection (Stepwise / RFE / Lasso), run it INSIDE each cross-validation fold so selection itself does not leak validation info!",
    "Keep essential domain control variables fixed cleanly even if sample fluctuations put p ≈ 0.08."
  ],
  "hintPrompt": "You have n = 15 samples. Adding random feature X₄ bumps R² from 0.900 to 0.904 (tiny +0.004 gain!). Compute Adjusted R² for p=3 vs p=4 quickly — does Adjusted R² rise or fall?",
  "diagnosticQuestions": [
    {
      "id": 1,
      "scenario": "With n = 20 samples, adding random predictor X₄ pushes raw R² up slightly from 0.900 (at p=3) to 0.902 (at p=4). Compare Adjusted R² cleanly:",
      "options": [
        {
          "label": "A",
          "text": "Adj R² drops (from 0.8812 at p=3 down to 0.8759 at p=4), exposing X₄ as useless noise!"
        },
        {
          "label": "B",
          "text": "Adj R² also rises strictly whenever R² rises"
        },
        {
          "label": "C",
          "text": "Adj R² equals 0.902"
        },
        {
          "label": "D",
          "text": "BIC drops sharply"
        }
      ],
      "correct": "A",
      "explanation": "At p=3: 1 - 0.10(19)/16 = 0.88125. At p=4: 1 - 0.098(19)/15 = 0.87587 — Adjusted R² drops cleanly!"
    },
    {
      "id": 2,
      "scenario": "Between AIC and BIC on a dataset of n = 500 observations, which penalizes extra noisy features more heavily?",
      "options": [
        {
          "label": "A",
          "text": "BIC, because its per-parameter penalty ln(500) ≈ 6.21 vastly exceeds AIC's fixed 2"
        },
        {
          "label": "B",
          "text": "AIC always penalizes more heavily"
        },
        {
          "label": "C",
          "text": "Both penalize identically"
        },
        {
          "label": "D",
          "text": "Neither includes parameter count p"
        }
      ],
      "correct": "A",
      "explanation": "Since ln(n) > 2 whenever n >= 8, BIC consistently favors sparser models than AIC."
    }
  ],
  "labFileName": "feature_selection_in_regression_lab.py",
  "teacherNote": "Run `feature_selection_in_regression_lab.py` showing `R²` inch upward from adding random garbage while `Adjusted R²`, `BIC`, and `Test RMSE` all ring alarm bells immediately."
};

export default function Topic8() {
  return (
    <MlrTopicShell
      {...TOPIC_DATA}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
