import React from "react";
import SvmTopicShell from "../../svm/SvmTopicShell";
import labCode from "./topic17_files/practice_problems_verification_lab.py?raw";
import noteText from "./topic17_files/topic17_note.txt?raw";
import questions from "./topic17_files/topic17_questions.js";

const topicData = {
  "topicIndex": 17,
  "title": "Practice Problems",
  "badgeCategory": "Problem Bank • Geometry, Slack, C/Gamma Diagnostics & Kernel Calculations",
  "heroSummary": "Conquer all **exam, GATE, & ML interview SVM problem archetypes**: hyperplane normalization, geometric street gaps, Hinge slack `xi_i` & KKT alpha recovery, inverted **`C`** diagnostics, **Polynomial (`O(P)`) vs RBF similarity**, and Support Vector invariance proofs!",
  "kpis": [
    {
      "label": "Drill Type 1",
      "value": "2 / ||w|| & Foot Dist",
      "sub": "Canonical distance & projection"
    },
    {
      "label": "Drill Type 2",
      "value": "Hinge Slack & KKT",
      "sub": "Exact xi_i & alpha_i box bounds"
    },
    {
      "label": "Drill Type 3",
      "value": "Kernel Numeric Eval",
      "sub": "Poly (x.z+r)^d & exp(-γ||x-z||^2)"
    },
    {
      "label": "Drill Type 4",
      "value": "Diagnostic Debugging",
      "sub": "Fix overfit C/gamma & leakage!"
    }
  ],
  "whatWhyHowWhen": [
    {
      "tag": "WHAT",
      "heading": "Six High-Yield SVM Problem Templates Under Exam Pressure",
      "body": "Almost every written examination, homework set, or whiteboard ML interview draws from **six recurring numerical & conceptual patterns**: Margin Widths, Unnormalized `(w, b)` Trapping, Hinge Slack Zones, Dual `alpha` Verification, Kernel Dot Evaluation, and `(C, gamma)` Overfit Debugging.",
      "bulletPoints": [
        "Template 1: Compute exact **`2 / ||w||`** and Euclidean distance `|w^T x + b| / ||w||`.",
        "Template 2: Given unscaled `(w_raw, b_raw)`, normalize `s = min |f|` BEFORE classifying SVs.",
        "Template 3: Compute slack `xi_i = max(0, 1 - y_i f_i)` and dual status (`0`, `0 < a < C`, `a = C`)."
      ]
    },
    {
      "tag": "WHY",
      "heading": "Where 80% of Students Lose Easy Marks (`Preventable Sign & Scale Slips`)",
      "body": "Students rarely miss big ideas—they lose marks on **four micro-traps**: forgetting `2x` (`quoting half-margin 1/||w|| instead of full street 2/||w||`), confusing **`C`** (`smaller C = wider reg!`), missing **`||x - z||^2` square** inside RBF (`taking sqrt first!`), and keeping `{0, 1}` labels inside `y_i f_i`!",
      "bulletPoints": [
        "Trap 1: Full street width = **`2 / ||w||`**; half-margin = **`1 / ||w||`** — check wording carefully!",
        "Trap 2: RBF uses **SQUARED distance** `||x - z||^2` (`do NOT take square root!`!).",
        "Trap 3: **`C` is INVERSE of `lambda`** (`bigger C = MORE overfit`, bigger `gamma` = MORE islands!)."
      ]
    },
    {
      "tag": "HOW",
      "heading": "Systematic 4-Step Attack Plan for Timed Numerical Drills",
      "body": "Work through every practice problem below first on paper (`2 minutes per problem`), then inspect our **self-verifying `practice_problems_lab.py` script** computing exact floating-point solutions & assertions cleanly across all 6 problem archetypes!",
      "bulletPoints": [
        "Problem 1 (Margin): `w = (0.3, 0.4), b = -1.2` -> check `||w|| = 0.5`, Street Width = `4.0`, distance at `(4, 3)`.",
        "Problem 2 (Slack & Cost): `C = 5`, `w = (1, 0), b = 0`, 3 points `(2,0)[+1], (0.4,1)[+1], (0.5,-1)[-1]` -> total primal objective!",
        "Problem 3 (RBF & Poly): `x = (1, -2), z = (-1, 0)` -> compute `K_lin`, `K_poly(d=2, r=1, g=0.5)`, `K_rbf(g=0.25)`!"
      ]
    },
    {
      "tag": "WHEN",
      "heading": "Diagnostic Practice Before Moving to Topic 18 (`190-Q Master Exam`)",
      "body": "Only once you breeze through all **6 numerical drills cleanly without peeking at hints** are you fully primed for the timed 50-question Master Assessment in **Topic 18 (`Short Questions`)**!",
      "bulletPoints": [
        "Check every dual calculation via `abs(sum(alpha * y)) < 1e-12` cleanly.",
        "Check feature scaling pipeline order (`split -> StandardScaler.fit_transform(train) -> transform(test) -> SVC`).",
        "Re-verify `ξ_i` boundary classifications (`0`, `0..1`, `> 1`)."
      ]
    }
  ],
  "metaphors": [
    {
      "title": "Flight Pre-Check Before Solo Assessment (`4 Sign Traps`)",
      "text": "Pilots never trust intuition blindly—checking **(1) `{-1, +1}` signs, (2) `2/||w||` factor of 2, (3) `||x-z||^2` no square root in RBF, and (4) `C = 1/lambda` + `gamma = 1/(2 sigma^2)` inversions** guarantees zero silly sign blunders!"
    },
    {
      "title": "Sanity-Checking Every Formula With Extreme Limits (`0` and `∞`)",
      "text": "Stuck forgetting whether huge `gamma` underfits or overfits? Plug **`||x - z||^2 = 1, gamma -> 1000`**: `exp(-1000) -> 0` -> zero sharing between distinct neighbors -> **extreme isolated memory (`OVERFIT`)**! Limits recover every answer live!"
    }
  ],
  "comparisonTable": {
    "title": "Six Must-Know Practice Drills & Verified Solutions",
    "headers": [
      "Problem Prompt",
      "Key Formula / Rule",
      "Verified Answer"
    ],
    "rows": [
      [
        "`P1`: `w=(0.3, 0.4), b=-1.2`. Find Half-Margin, Street Width & dist from `(4, 3)`.",
        "`||w|| = 0.5`; `|0.3*4 + 0.4*3 - 1.2| / 0.5`",
        "Half=`2.0`, Width=**`4.0`**, Dist=`2.40`"
      ],
      [
        "`P2`: `w=(1,0), b=0, C=5`. Point `(-0.5, 1)` (`y=-1`) & `(0.4, 2)` (`y=+1`). Find total `0.5||w||^2 + C Σ xi`.",
        "`xi_1 = 1 - (-1)(-0.5) = 0.5`; `xi_2 = 1 - 0.4 = 0.6`",
        "`0.5 + 5*(0.5 + 0.6) = 6.0` exact!"
      ],
      [
        "`P3`: Evaluate `K_rbf(x=(1,-2), z=(-1,0), gamma=0.25)` & `K_poly(r=1, d=2, g=0.5)`.",
        "`||x-z||^2 = 4 + 4 = 8`; `x^T z = -1`",
        "RBF = **`exp(-2) = 0.1353`**; Poly = **`0.25`**"
      ],
      [
        "`P4`: Optimal Hard-Margin `sum(alpha_i) = 0.08`. Compute exact Street Width!",
        "`||w*||^2 = sum(alpha) = 0.08`",
        "`||w|| = 0.2828` -> Width = **`7.071`**"
      ],
      [
        "`P5`: `Train=99%, Val=68%, #SV=88%` on RBF. Root cause & exact 2 fixes?",
        "Excessive `gamma` (`Gram -> I`) / large `C`",
        "**Lower `gamma`** (`10x-100x`) & **lower `C`** cleanly"
      ],
      [
        "`P6`: `50,000` TF-IDF cols, `200k` rows. Best estimator?",
        "Primal sparse linear L2 Hinge",
        "**`LinearSVC(C=...)`** (`never SVC(rbf)!`)"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Limiting-Case Sanity Check",
      "definition": "Testing extreme `0` or `infinity` plugs cleanly to re-derive parameter overfit vs underfit direction live.",
      "relevance": "Eliminates memorization errors in exams."
    },
    {
      "term": "Soft Objective Evaluation",
      "definition": "Summing quadratic `0.5 ||w||^2` PLUS penalized slack `C * Σ max(0, 1 - y_i f_i)` cleanly.",
      "relevance": "Common numerical scoring drill."
    },
    {
      "term": "Squared Distance Kernel Drill",
      "definition": "Keeping exact integer `||x - z||^2` inside `exp(-gamma d^2)` (`avoiding extraneous sqrt`!).",
      "relevance": "Fastest RBF hand calculation."
    },
    {
      "term": "2-Point Opposite Bridge Test",
      "definition": "Checking shortest pairwise opposing square distance first before upgrading to 3-point braces.",
      "relevance": "Solves small 2D datasets cleanly."
    },
    {
      "term": "SV Fraction Audit (`#SV / N`)",
      "definition": "Checking percentage of non-zero dual weights to spot extreme `gamma` or class overlap immediately.",
      "relevance": "Practical model health diagnostic."
    },
    {
      "term": "Dual Consistency Proof",
      "definition": "Checking `Σ alpha_i y_i == 0` AND `0 <= alpha_i <= C` simultaneously.",
      "relevance": "Detects corrupted dual candidates in seconds."
    }
  ],
  "studioMode": "worked",
  "formulas": [
    {
      "name": "Quick Pre-Exam Formula Cheat Sheet (All 4 Core Equations)",
      "equation": "Width = 2 / ||w||   |   xi = max(0, 1 - y(w^T x + b))   |   K_poly = (g x^T z + r)^d   |   K_rbf = exp(-g ||x - z||^2)",
      "note": "Pair alongside two signs: **`C = 1 / lambda`** (`big C -> overfit`) and **`gamma = 1 / (2 sigma^2)`** (`big gamma -> overfit`)."
    },
    {
      "name": "Total Margin Error Counting Bound",
      "equation": "#_Misclassified_Samples <= sum_{i=1..N} xi_i",
      "note": "Every misclassified row contributes `xi_i > 1`, so total sum `Σ xi_i` bounds total training errors from above!"
    }
  ],
  "caseStudies": [
    {
      "domain": "Interview Bug Hunt (`Pipeline Data Leakage + C Direction`)",
      "title": "Spot ALL 3 Bugs in This 5-Line Snippet",
      "detail": "Snippet: `(1) X_s = StandardScaler().fit_transform(X); (2) X_tr, X_te = split(X_s); (3) SVC(C=1000, gamma=100)` scored `100%` train / `62%` test — candidate raises `C=10000` thinking regularization rises!",
      "outcome": "3 fixes: (1) Scale AFTER `train_test_split` inside `Pipeline`, (2) Lower `C` (`not raise`), (3) Lower `gamma` cleanly (`100 -> 0.1`)."
    },
    {
      "domain": "Multi-Class SVM Classifier Count Calculation",
      "title": "`K = 10` Digits under `SVC` (`OvO`) vs `LinearSVC` (`OvR`)",
      "detail": "`SVC` builds `K(K-1)/2 = 10 * 9 / 2 = 45` binary classifiers (`each training on ~20% subsets quickly`), while `LinearSVC` builds **`K = 10`** OvR binary models (`each scanning 100% of rows`).",
      "outcome": "Exact `45` vs `10` binary hyperplane counts verified cleanly."
    }
  ],
  "pitfalls": [
    "Taking `sqrt(...)` inside RBF kernel **`||x - z||^2`** (`exponent uses SQUARED Euclidean distance directly!`).",
    "Forgetting factor **`0.5`** in front of `||w||^2` when summing numerical Soft-Margin primal cost `0.5 ||w||^2 + C Σ xi_i`.",
    "Evaluating **`K(x, z)`** without `coef0 = r` term when explicit polynomial formula prints `(g x.z + 1)^2`."
  ],
  "bestPractices": [
    "Re-derive edge behavior (`gamma -> inf` => `K -> I`) whenever unsure of hyperparameter bias/variance polarity.",
    "Double-check every hand calculation by verifying **Duality / KKT conditions** cleanly.",
    "Run `practice_problems_lab.py` locally and compare every single printout against your own hand work!"
  ],
  "hintPrompt": "Solve **Drill P4** mentally right now: Suppose Hard-Margin dual alphas settle at `alpha = [0.10, 0.15, 0.0, 0.25]` with labels `[+1, +1, -1, -1]`. First verify `sum(alpha * y) == 0`, then calculate exact `||w*||^2` and street width `2 / ||w*||`!",
  "diagnosticQuestions": [
    {
      "id": "svm17_q1",
      "scenario": "Given x = (1, -2), z = (-1, 0), and gamma = 0.25, what is exact K_RBF(x, z)?",
      "options": [
        {
          "label": "A",
          "text": "exp(-0.25 * sqrt(8))"
        },
        {
          "label": "B",
          "text": "exp(-0.25 * 8) = exp(-2) ~ 0.1353"
        },
        {
          "label": "C",
          "text": "exp(-0.25 * 2) = exp(-0.5)"
        },
        {
          "label": "D",
          "text": "1.0"
        }
      ],
      "correct": "B",
      "explanation": "||x - z||^2 = (1 - (-1))^2 + (-2 - 0)^2 = 4 + 4 = 8 (keep squared!). Exponent = -0.25 * 8 = -2.0 -> exp(-2) = 0.1353."
    },
    {
      "id": "svm17_q2",
      "scenario": "With K = 8 classes in One-vs-One SVC vs One-vs-Rest LinearSVC, how many total binary hyperplanes are trained respectively?",
      "options": [
        {
          "label": "A",
          "text": "8 (OvO) vs 28 (OvR)"
        },
        {
          "label": "B",
          "text": "28 (OvO = 8*7/2) vs 8 (OvR = K)"
        },
        {
          "label": "C",
          "text": "64 vs 8"
        },
        {
          "label": "D",
          "text": "16 vs 8"
        }
      ],
      "correct": "B",
      "explanation": "One-vs-One trains K(K-1)/2 = 28 pairwise classifiers; One-vs-Rest trains K = 8 binary classifiers."
    }
  ],
  "labFileName": "practice_problems_verification_lab.py",
  "teacherNote": "Encourage every student to try `P1–P6` cleanly on scrap paper FIRST (`10 minutes`) before clicking `Executable Python Lab`! Mastering those 6 exact templates practically guarantees top scores across GATE/university SVM questions AND Topic 18's Master Quiz."
};

export default function Topic17() {
  return (
    <SvmTopicShell
      {...topicData}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
