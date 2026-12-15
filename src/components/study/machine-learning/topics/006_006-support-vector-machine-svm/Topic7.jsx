import React from "react";
import SvmTopicShell from "../../svm/SvmTopicShell";
import labCode from "./topic7_files/soft_margin_slack_hinge_lab.py?raw";
import noteText from "./topic7_files/topic7_note.txt?raw";
import questions from "./topic7_files/topic7_questions.js";

const topicData = {
  "topicIndex": 7,
  "title": "Soft-margin concept",
  "badgeCategory": "Robust Separation • Slack Variables `xi_i` & Hinge Loss",
  "heroSummary": "**Soft-Margin SVM** rescues linear & kernel classification on messy real-world data by introducing non-negative **Slack Variables `xi_i >= 0`**—permitting occasional points inside or across the street (`y_i(w^T x_i + b) >= 1 - xi_i`) at linear Hinge cost `C * Σ xi_i`!",
  "kpis": [
    {
      "label": "Relaxed Constraint",
      "value": "y_i f_i >= 1 - xi_i",
      "sub": "With xi_i >= 0 per sample"
    },
    {
      "label": "Zero Violation",
      "value": "xi_i = 0",
      "sub": "Safely on or outside +-1 curbs"
    },
    {
      "label": "Inside Corridor",
      "value": "0 < xi_i <= 1",
      "sub": "Right side of f=0, inside buffer"
    },
    {
      "label": "Misclassified",
      "value": "xi_i > 1",
      "sub": "Crossed boundary f=0 completely"
    }
  ],
  "whatWhyHowWhen": [
    {
      "tag": "WHAT",
      "heading": "Trading Controlled Violations for a Much Wider Healthy Street",
      "body": "Invented by Corinna Cortes & Vladimir Vapnik (1995), **Soft-Margin SVM** adds one non-negative **Slack Variable `xi_i >= 0`** per sample `i`. Rather than banning points from the street entirely, it charges linear penalty **`C * xi_i`** proportional to how far `x_i` trespasses past its `±1` curb!",
      "bulletPoints": [
        "**`xi_i = 0`**: safe outside (or right on) correct margin curb (`y_i f_i >= 1`).",
        "**`0 < xi_i < 1`**: inside the street buffer yet still predicted **correctly** (`0 < y_i f_i < 1`).",
        "**`xi_i == 1`**: sits dead on the Decision Boundary `f(x_i) = 0`; **`xi_i > 1`**: **misclassified!**"
      ]
    },
    {
      "tag": "WHY",
      "heading": "Why Accepting 2 Training Errors Often Slashes Test Error in Half!",
      "body": "Real datasets feature label mistakes, ambiguous borderline cases, and natural class overlap. By sacrificing `1–2` outliers (`letting xi_i > 1`), Soft-Margin **caps dual pull at `alpha_i <= C`**, unlocks vastly **wider healthy margin `2/||w||`**, and thrives even on heavily overlapping clouds!",
      "bulletPoints": [
        "Always **100% feasible** on ANY dataset (`even totally overlapping pure noise!`).",
        "Dual box cap **`0 <= alpha_i <= C`** guarantees no single outlier drags the boundary away.",
        "Mathematically proves Soft-Margin = **Regularized Hinge Loss + L2 Penalty**!"
      ]
    },
    {
      "tag": "HOW",
      "heading": "Exact Equivalence Between Slack QP and Unconstrained Hinge Loss",
      "body": "Minimizing `0.5 ||w||^2 + C Σ xi_i` subject to `xi_i >= 0` and `xi_i >= 1 - y_i(w^T x_i + b)` forces each optimal slack identically to **`xi_i* = max(0, 1 - y_i(w^T x_i + b))`** (`strict Hinge Loss`!)—turning constrained QP cleanly into smooth unconstrained L2-regularized Hinge minimization!",
      "bulletPoints": [
        "Notice **`max(0, 1 - y_i f_i)`** is **L1-SVM (`standard Hinge`)** vs **`max(0, 1 - y_i f_i)^2`** (**L2-SVM `Squared Hinge`**).",
        "Primal solvers (`SGDClassifier(loss='hinge')`, `LinearSVC`) minimize the unconstrained form directly!",
        "Dual solvers enforce clean box constraints **`0 <= alpha_i <= C`** and **`Σ alpha_i y_i = 0`**."
      ]
    },
    {
      "tag": "WHEN",
      "heading": "Default Production Baseline Across Virtually All SVM Tasks",
      "body": "Soft-Margin is **ALWAYS** the real-world SVM choice (`even on linearly separable problems!`)—never deploy `C -> infinity` blindly when cross-validated moderate `C` cushions test noise effortlessly.",
      "bulletPoints": [
        "Imbalanced classes (`1% fraud`): adjust asymmetric slack budgets **`C_+ = w_+ * C`** via `class_weight='balanced'`.",
        "Inspect total slack `Σ xi_i` vs margin width `2/||w||` across `C` grids `[0.01, 0.1, 1, 10, 100]`.",
        "Check `alpha_i == C` points first when auditing training data for suspected mislabeled rows!"
      ]
    }
  ],
  "metaphors": [
    {
      "title": "Paying a Per-Meter Toll (`C * xi_i`) to Step Inside the Median Buffer",
      "text": "Hard-Margin erects brick walls (`crash immediately if 1 inch inside`). Soft-Margin paints cushioned toll lanes: crossing slightly inside the buffer is allowed if paying `$C` per violation buys a dramatically safer 6-lane highway for everyone else!"
    },
    {
      "title": "Hinge Doorstop Flat Beyond `y_i f_i = 1`",
      "text": "Imagine a wooden hinge angled flat at `0` for `y f >= 1`, ramping linearly upward as slope `1` inside the wrong zone `y f < 1`—zero tug on safe dots, constant gradient push on violators."
    }
  ],
  "comparisonTable": {
    "title": "Slack Variable `xi_i` Zones & Exact Diagnostic Interpretation",
    "headers": [
      "Slack Range `xi_i`",
      "Functional Margin `y_i f(x_i)`",
      "Predicted Correctly?",
      "Geometric Location",
      "Dual Weight `alpha_i`"
    ],
    "rows": [
      [
        "**`xi_i = 0`**",
        "`> 1.0`",
        "**Yes**",
        "Safely outside street",
        "**`0`** (`Non-SV`)"
      ],
      [
        "**`xi_i = 0`**",
        "`== 1.0`",
        "**Yes**",
        "Directly ON margin curb",
        "**`0 < alpha_i < C`** (`Free SV`)"
      ],
      [
        "**`0 < xi_i < 1`**",
        "`0 < y_i f < 1`",
        "**Yes (`Inside Buffer`)**",
        "Inside own half of street",
        "**`alpha_i == C`** (`Bounded SV`)"
      ],
      [
        "**`xi_i = 1`**",
        "`== 0.0`",
        "Tied on wall",
        "Dead ON Decision Boundary",
        "**`alpha_i == C`**"
      ],
      [
        "**`xi_i > 1`**",
        "`< 0.0`",
        "**No (`Misclassified!`)**",
        "Across boundary in enemy territory",
        "**`alpha_i == C`** (`Box capped!`)"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Slack Variable (`xi_i >= 0`)",
      "definition": "Non-negative margin shortfall measuring encroachment below `1` (`xi_i = max(0, 1 - y_i f_i)`).",
      "relevance": "Grants controlled violation budget."
    },
    {
      "term": "Hinge Loss",
      "definition": "Piecewise linear penalty `max(0, 1 - y f)` charging `0` past `1` and slope `-1` below.",
      "relevance": "Exact convex proxy for 0/1 error."
    },
    {
      "term": "Box Constraints (`0 <= alpha_i <= C`)",
      "definition": "Soft-Margin dual limits capping maximum influence of any single row cleanly at `C`.",
      "relevance": "Shields street from extreme outliers."
    },
    {
      "term": "L1-SVM vs. L2-SVM (`Squared Hinge`)",
      "definition": "Linear `Σ xi_i` (`standard SVC`) vs. quadratic `Σ xi_i^2` (`LinearSVC default`).",
      "relevance": "Squared hinge smooths gradient yet hits outliers harder."
    },
    {
      "term": "Data Auditing via `alpha_i == C`",
      "definition": "Sorting training points with maxed-out dual weight `alpha_i = C` (`largest xi_i`).",
      "relevance": "Fastest automated detector for bad labels!"
    },
    {
      "term": "Nu-SVM (`nu-SVC`)",
      "definition": "Alternative parameterization setting direct fraction cap `nu in (0, 1]` on margin errors & SVs.",
      "relevance": "More intuitive bound than raw C scale."
    }
  ],
  "studioMode": "soft",
  "formulas": [
    {
      "name": "Soft-Margin Constrained Primal Optimization",
      "equation": "min_{w,b,xi} (1/2) ||w||^2 + C * sum_{i=1..N} xi_i    s.t.   y_i(w^T x_i + b) >= 1 - xi_i,   xi_i >= 0",
      "note": "Eliminating `xi_i` analytically reduces identically to `0.5 ||w||^2 + C Σ max(0, 1 - y_i(w^T x_i + b))`!"
    },
    {
      "name": "Soft-Margin Wolfe Dual (`Notice Box Cap C`!)",
      "equation": "max sum(alpha_i) - 0.5 alpha^T Q alpha    s.t.   0 <= alpha_i <= C,   sum(alpha_i y_i) = 0",
      "note": "The ONLY difference from Hard-Margin Dual is adding upper ceiling **`<= C`**!"
    }
  ],
  "caseStudies": [
    {
      "domain": "Medical X-Ray Screening with 4% Label Noise",
      "title": "Soft-Margin Finding Mislabeled Charts via Slack `xi_i > 1.5`",
      "detail": "Radiologist review uncovered noisy labels inside a binary pneumonia benchmark. Training `C=1.0` Soft-Margin gave `94.5%` validation accuracy AND immediately surfaced the exact mislabeled charts sitting inside `xi_i > 1.5` (`alpha_i == C`).",
      "outcome": "Relabeling the flagged rows bumped clean benchmark score to `97.1%`."
    },
    {
      "domain": "Why Soft-Margin Beats Hard-Margin Even on Separable Toy Sets",
      "title": "Sacrificing 1 Extreme Border Point Doubles Street Width",
      "detail": "With 1 borderline cluster point skewing separation, allowing `xi_k = 1.4` (`C=0.8`) let SVM ignore that lonely edge case and widen `2 / ||w||` cleanly from `0.6 -> 2.9` across the 99% healthy population.",
      "outcome": "Test accuracy rose from `89%` (`C=1000`) to `96.5%` (`C=0.8`)."
    }
  ],
  "pitfalls": [
    "Thinking `xi_i > 0` ALWAYS means misclassified (`WRONG! 0 < xi_i < 1 is STILL classified correctly, just inside the gutter`!).",
    "Forgetting **`xi_i >= 0`** non-negativity constraint (`if negative xi were permitted, you could cheat the objective toward -infinity!`).",
    "Using Squared Hinge (`loss='squared_hinge'`) blindly with extreme outliers (`squares outlier distance just like MSE vs MAE!`)."
  ],
  "bestPractices": [
    "Memorize exact threshold landmarks cleanly: `xi=0` (`outside`), `0<xi<1` (`in street, right`), `xi=1` (`on plane`), `xi>1` (`wrong side!`).",
    "Use Soft-Margin with CV-tuned `C` ALWAYS over unguarded Hard-Margin.",
    "Audit points carrying highest `xi_i = max(0, 1 - y_i f_i)` to catch dirty CSV ground-truth errors."
  ],
  "hintPrompt": "Compute `xi_i` when true label `y_i = -1` and learned linear model produces `w^T x_i + b = -0.35`. Is this dot misclassified, inside the corridor, or cleanly safe outside?",
  "diagnosticQuestions": [
    {
      "id": "svm7_q1",
      "scenario": "For sample x_i with y_i = +1 and decision score w^T x_i + b = +0.40, what is its optimal slack variable xi_i and classification result?",
      "options": [
        {
          "label": "A",
          "text": "xi_i = 0.0; Safe outside gutter"
        },
        {
          "label": "B",
          "text": "xi_i = 0.60; Classified CORRECTLY as +1 inside the margin street"
        },
        {
          "label": "C",
          "text": "xi_i = 1.40; Misclassified"
        },
        {
          "label": "D",
          "text": "xi_i = -0.60; Rewarded bonus margin"
        }
      ],
      "correct": "B",
      "explanation": "xi_i = max(0, 1 - 1*(+0.40)) = 0.60. Because w^T x + b = +0.40 >= 0, prediction +1 matches y_i=+1 cleanly!"
    },
    {
      "id": "svm7_q2",
      "scenario": "How does the Wolfe Dual optimization of Soft-Margin SVM differ from Hard-Margin SVM mathematically?",
      "options": [
        {
          "label": "A",
          "text": "Kernel changes to RBF automatically"
        },
        {
          "label": "B",
          "text": "Upper box bound 0 <= alpha_i <= C caps dual multipliers cleanly"
        },
        {
          "label": "C",
          "text": "Constraint sum(alpha_i y_i) = 0 disappears"
        },
        {
          "label": "D",
          "text": "Gram matrix Q doubles"
        }
      ],
      "correct": "B",
      "explanation": "Surprisingly cleanly, slack variables xi_i disappear completely from the dual objective, leaving ONLY the upper cap 0 <= alpha_i <= C!"
    }
  ],
  "labFileName": "soft_margin_slack_hinge_lab.py",
  "teacherNote": "Draw the 5-band table (`xi = 0`, `0 < xi < 1`, `xi = 1`, `xi > 1`) explicitly on the whiteboard! That single table clears up 90% of exam confusion between **inside-street right predictions (`0 < xi < 1`)** and **true misclassifications (`xi > 1`)**."
};

export default function Topic7() {
  return (
    <SvmTopicShell
      {...topicData}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
