import React from "react";
import OverfitTopicShell from "../../overfit-underfit/OverfitTopicShell";
import labCode from "./topic4_files/training_error_and_testing_error_lab.py?raw";
import noteText from "./topic4_files/topic4_note.txt?raw";
import { questions } from "./topic4_files/topic4_questions.js";

const TOPIC_DATA = {
  "topicIndex": 4,
  "title": "Training error and testing error",
  "badgeCategory": "Error Trajectories • Loss Curves Across Complexity & Sample Size",
  "heroSummary": "Tracking Training Error (in-sample residual on seen rows) alongside Testing Error (out-of-sample loss on untouched holdouts) across model complexity and dataset size reveals the exact mathematical fingerprint separating Bias, Sweet Spot, Variance, and Sample Sufficiency.",
  "kpis": [
    {
      "label": "Training Error",
      "value": "Monotonic Down",
      "sub": "Never rises with flexibility"
    },
    {
      "label": "Testing Error",
      "value": "U-Shaped Curve",
      "sub": "Drops -> Min -> Climbs"
    },
    {
      "label": "Error Gap",
      "value": "Test_Err - Train_Err",
      "sub": "Positive optimism penalty"
    },
    {
      "label": "Sample Convergence",
      "value": "Gap ~ 1 / sqrt(N)",
      "sub": "Shrinks as clean N grows"
    }
  ],
  "whatWhyHowWhen": [
    {
      "heading": "What Formally Distinguishes Training Error From Testing Error?",
      "body": "Training error `E_in = (1/N_tr) Sum L(y_i, f_hat(x_i))` evaluates residuals on the exact data points that pulled parameters `theta` toward minimum loss (`optimistically biased downward!`). Testing error `E_out` measures loss over fresh independent draws never seen during optimization."
    },
    {
      "heading": "Why Is Training Error Always Optimistically Lower On Average Than Testing Error?",
      "body": "Because optimization actively selects `theta_hat` to conform to specific training noise! Even with `f_hat` unbiased, `E[E_in] <= E[E_out]`—by an expected **degrees-of-freedom penalty** roughly `2 * (df / N_tr) * sigma^2` (`Mallows Cp / Covariance Penalty`)!"
    },
    {
      "heading": "How Do Training Error and Testing Error Move Together Across Two Axes?",
      "body": "1) **Vs. Complexity (`Deg / Depth / Features`)**: Training error falls steadily toward 0; Testing error traces a **U-shape**! 2) **Vs. Training Set Size `N`**: Training error **RISES slowly upward** (`harder to memorize 10,000 points than 20!`) while Testing error **FALLS downward** (`narrows funnel!`)!"
    },
    {
      "heading": "When Do Training & Testing Errors Cross Paths Anomalously (`E_test < E_train`)?",
      "body": "Small random test draws (`N_test < 50`) can look lucky by chance; persistent big drops (`E_test << E_train`) warn of train-time heavy augmentation/dropout still active or subtle leakage bugs!"
    }
  ],
  "metaphors": [
    {
      "icon": "📉",
      "title": "Twin Trajectories on the Dashboard",
      "text": "Think of Training Error going down monotonically as 'Practice Comfort' and Testing Error curving in a U as 'Real Race Risk'—never cross the bottom of the U chasing extra Practice Comfort!"
    },
    {
      "icon": "🎈",
      "title": "Learning-Curve Funnel (`Rising Train, Falling Test`)",
      "text": "Memorizing 5 flashcards takes zero errors (`Train Err = 0%`), whereas studying 5,000 cards causes a few slip-ups (`Train Err rises slightly to 6%`) while exam score soars (`Test Err drops 40% -> 8%`)!"
    },
    {
      "icon": "📏",
      "title": "Degrees-of-Freedom Tax (`2 * p / N`)",
      "text": "Every extra parameter buys a little fake discount on Training Error while charging real statistical variance tax on Testing Error."
    }
  ],
  "comparisonTable": {
    "headers": [
      "Axis Swept",
      "Training Error Behavior",
      "Testing Error Behavior",
      "Why?"
    ],
    "rows": [
      [
        "Increasing Complexity (`Deg / Depth / C`)",
        "**Decreases Monotonically** (`-> 0`)",
        "**U-Shaped** (`Drops to min, then rises`)",
        "Higher flexibility absorbs sample noise cleanly in-sample, worsening out-of-sample variance"
      ],
      [
        "Increasing Training Rows (`N`)",
        "**Increases Gently** toward asymptotic floor",
        "**Decreases** toward same floor",
        "Easier to overfit 10 rows perfectly; harder to memorize 10,000 rows (`narrows variance gap!`)"
      ],
      [
        "Increasing Regularization (`alpha`)",
        "**Increases** steadily",
        "**U-Shaped** (`Drops past overfit, rises in bias`)",
        "Suppresses noise variance first, then shrinks true signal weights"
      ],
      [
        "Adding Pure Noise Columns",
        "**Decreases or Ties** (`never worsens!`)",
        "**Increases** steadily",
        "In-sample solver fits spurious correlations; out-of-sample pays variance penalty"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "In-Sample Optimism (`E_out - E_in`)",
      "definition": "Positive gap by which Training Error systematically underestimates true expected out-of-sample error.",
      "relevance": "Approximated analytically as `(2 / N) * Sum Cov(y_i, y_hat_i)` (`Efron's Optimism Theorem`)."
    },
    {
      "term": "Mallows' Cp / AIC Principle",
      "definition": "Estimates true test MSE directly from `Train_MSE + 2 * (p / N) * sigma^2` for linear Gaussian fits.",
      "relevance": "Explains mathematically why extra parameters `p` must overcome `2*sigma^2/N` before reducing Test Error!"
    },
    {
      "term": "Learning Curve (vs `N`)",
      "definition": "Dual plot showing Training & Validation errors as training dataset size `N` grows from tiny to large.",
      "relevance": "Shows unmistakably whether Training Error is still climbing cleanly toward Validation (`High Variance`) or converged high (`High Bias`)."
    },
    {
      "term": "U-Shaped Validation Curve",
      "definition": "Classic test-error trajectory dropping through underfitting, bottoming at Sweet Spot, and turning upward through overfitting.",
      "relevance": "Visualizes complexity selection visually."
    }
  ],
  "studioMode": "complexity",
  "formulas": [
    {
      "name": "Expected Optimism Identity (`Efron`)",
      "equation": "E[ E_test - E_train ] = (2 / N) * Sum_{i=1..N} Cov( y_hat_i, y_i ) ≈ 2 * (df / N) * sigma^2",
      "notes": "Proves why gap scales directly with effective degrees of freedom `df` and drops as `1/N`!"
    },
    {
      "name": "Error Polarity Conversion",
      "equation": "Classification Error = 1.0 - Accuracy   ;   MSE = (1/N) * Sum (y - y_hat)^2",
      "notes": "Always confirm whether plots graph *Accuracy* (inverted U) or *Error* (classic U)!"
    },
    {
      "name": "Excess Parameters Tax (`OLS`)",
      "equation": "E[Test_MSE] ≈ sigma^2 * (1 + p / N)   (when true model fits linearly inside `p` cols)",
      "notes": "Doubling `p` irrelevant variables proportionally inflates expected Test Error!"
    },
    {
      "name": "Asymptotic Parity Limit (`N -> infinity`)",
      "equation": "lim_{N -> inf} E_train(N) = lim_{N -> inf} E_test(N)",
      "notes": "Given fixed capacity `p`, infinite data forces training and testing errors to meet!"
    }
  ],
  "caseStudies": [
    {
      "location": "Kolkata Housing Price Study",
      "title": "Why Training Error Rose (`Rs 1.2L -> Rs 2.8L`) When Adding More Apartments!",
      "detail": "At just 15 houses, a 12-feature OLS regression memorized prices almost cleanly (`Rs 1.2L` Train RMSE / `Rs 9.5L` Test RMSE!). Expanding to 500 houses raised Train RMSE slightly to `Rs 2.8L` while slashing Test RMSE dramatically down to `Rs 3.1L`!"
    },
    {
      "location": "Pune IoT Telemetry",
      "title": "Verification of Efron `2*(p/N)*sigma^2` Gap Formula",
      "detail": "Doubling noisy sensor features `p` cleanly doubled observed `(Test_MSE - Train_MSE)` gap right along predicted linear covariance theory."
    },
    {
      "location": "Student Mistake on Learning Curves",
      "title": "Puzzled Why Training Accuracy Dropped From 100% -> 91% as Dataset Grew",
      "detail": "Student feared broken optimizer; learning-curve check confirmed rising Training Error + falling Test Error (`91% ~ 89%`) IS healthy variance reduction!"
    },
    {
      "location": "E-Commerce Search Ranking",
      "title": "Flipped Accuracy vs Error Axis Saved Premature Early Stop",
      "detail": "Plotting `Neg-MSE` (`higher better`) vs `MSE` (`lower better`) clearly separated Bias slope from Variance cliff cleanly."
    }
  ],
  "pitfalls": [
    "Thinking **Training Error rising slightly as `N` grows** indicates a bug (`in fact, larger N can't be memorized cleanly, narrowing generalization gap!`).",
    "Confusing U-shaped *Error* curves with Inverted-U *Accuracy* curves when comparing textbooks!",
    "Reporting Training MSE (`after fitting all 15 features`) without subtracting/checking `2*(p/N)*sigma^2` optimism penalty.",
    "Evaluating `Test Error` repeatedly during tuning, contaminating its independence from `Training Error`."
  ],
  "bestPractices": [
    "Plot BOTH Training & Validation curves across Complexity AND across Training Size `N` (`learning_curve`).",
    "Confirm whether `y`-axis displays **Error / Loss (`lower = better`)** or **Score / Accuracy (`higher = better`)** explicitly on every chart label!",
    "Track exact numerical `(Test_Error - Train_Error)` optimism gap across iterations.",
    "Keep `p / N` small (`N >> 10 * df`) whenever using unregularized parametric models."
  ],
  "hintPrompt": "Inside the simulator below, click steadily across `Deg 1 -> Deg 2 -> Deg 3 -> Deg 5 -> Deg 9` watching **Train MSE** drop monotonically (`22.4 -> 12.0 -> 5.8 -> 4.1 -> 0.4`) while **Test MSE** traces a sharp U-curve (`23.1 -> 12.6 -> 6.4 -> 9.8 -> 28.9`)!",
  "diagnosticQuestions": [
    {
      "id": 1,
      "scenario": "As Training Set Size `N` expands from `20` points to `2,000` points for a fixed-capacity Linear Regression (`5` features), how do **Training Error** and **Testing Error** typically move?",
      "options": [
        {
          "label": "A",
          "text": "Training Error **rises gently** (`harder to memorize 2,000 points with 5 weights!`) while Testing Error **falls cleanly** toward the same floor!"
        },
        {
          "label": "B",
          "text": "Training Error drops cleanly down to 0 while Testing Error explodes upward."
        },
        {
          "label": "C",
          "text": "Both Training Error and Testing Error rise steadily to infinity."
        },
        {
          "label": "D",
          "text": "Training Error stays identically 0 regardless of sample count."
        }
      ],
      "correct": "A",
      "explanation": "Memorizing 20 points takes little effort; expanding `N` prevents fitting transient noise (`higher train error, vastly better test error`)."
    },
    {
      "id": 2,
      "scenario": "Why does Efron's Optimism Theorem (`2 * df / N * sigma^2`) warn against adding `20` weak guess variables onto a small `50`-row regression?",
      "options": [
        {
          "label": "A",
          "text": "Large `df / N` (`20 / 50 = 0.40`) drives Training Error down artificially while charging heavy Test variance inflation (`~1.8x noise variance!`)."
        },
        {
          "label": "B",
          "text": "Because OLS fails numerically whenever `p > 10`."
        },
        {
          "label": "C",
          "text": "Because adding features always improves Testing Error linearly."
        },
        {
          "label": "D",
          "text": "Because `sigma^2` cancels out completely."
        }
      ],
      "correct": "A",
      "explanation": "High `df / N` ratio widens training optimism severely unless heavily penalized or cross-validated."
    }
  ],
  "labFileName": "training_error_and_testing_error_lab.py",
  "teacherNote": "Two visual curves unlock 90% of ML debugging: Complexity Curves (Error vs Complexity -> Train down, Test U-shape) and Learning Curves (Error vs Sample Size N -> Train up gently, Test down toward convergence)!"
};

export default function Topic4() {
  return (
    <OverfitTopicShell
      {...TOPIC_DATA}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
