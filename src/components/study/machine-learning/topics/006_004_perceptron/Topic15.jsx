import React from "react";
import PerceptronTopicShell from "../../perceptron/PerceptronTopicShell";
import labCode from "./topic15_files/practice_problems_lab.py?raw";
import noteText from "./topic15_files/topic15_note.txt?raw";
import questions from "./topic15_files/topic15_questions.js";

const topicData = {
  "topicIndex": 15,
  "title": "Practice Problems",
  "badgeCategory": "Mastery Drills • Gate Construction, Margin Calculus, Coding Bugs & Non-Separable Fixes",
  "heroSummary": "Test true engineering mastery with **five realistic Perceptron Practice Problems**: constructing arbitrary threshold logic (`AND`, `NOR`, `3-bit majority`), diagnosing why a training loop hangs on overlapping classes, catching unscaled features + missing `x_0=1`, and lifting circular boundaries into linear space!",
  "kpis": [
    {
      "label": "Drill 1",
      "value": "3-Input Threshold",
      "sub": "Majority & NAND synthesis"
    },
    {
      "label": "Drill 2",
      "value": "Loop Hang Debug",
      "sub": "max_iter & Pocket rescue"
    },
    {
      "label": "Drill 3",
      "value": "Circle Feature Lift",
      "sub": "[x1^2, x2^2] separates rings!"
    },
    {
      "label": "Drill 4 & 5",
      "value": "Bias Bug + OvR",
      "sub": "Missing b update & argmax"
    }
  ],
  "whatWhyHowWhen": [
    {
      "tag": "WHAT",
      "heading": "5 Applied Engineering & Exam Practice Challenges",
      "body": "**Problem 1 (Logic Synthesis)**: Design single Perceptron (`w, b`) separating `3-input Majority Vote` (`fires iff >= 2 of 3 bits == 1`)! **Problem 2 (Production Bug)**: Why did `while errs > 0:` freeze on Iris `Versicolor vs Virginica`? **Problem 3 (Feature Geometry)**: Separate concentric rings `r=1` (`y=1`) vs `r=3` (`y=0`) using ONE Perceptron! **Problem 4 (Code Bug)**: Find why `w += lr * (y_hat - y) * x` fails! **Problem 5 (Multiclass)**: Resolve conflicting `[1, 1, 0]` triggers!",
      "bulletPoints": [
        "Problem 1 Answer: `w = [1, 1, 1], b = -1.5` (`sum >= 2` -> `+0.5..+1.5 >= 0`; `sum <= 1` -> `-1.5..-0.5 < 0`)!",
        "Problem 2 Answer: Versicolor & Virginica overlap cleanly -> `errs == 0` never occurs (`add max_iter + Pocket`)!",
        "Problem 3 Answer: Pass squared coordinates `[x_1^2, x_2^2]` (`w = [-1, -1], b = +4.0` cuts circle cleanly at `r = 2.0`)!"
      ]
    },
    {
      "tag": "WHY",
      "heading": "Why Debugging & Design Drills Solidify Neural Fundamentals",
      "body": "Textbook formulas look tidy until subtle sign swaps `(ŷ - y)`, overlapping class loops, missing scalers, or raw concentric plots crash in code! Practicing targeted failure scenarios develops sharp diagnostic intuition for ALL future neural models.",
      "bulletPoints": [
        "Recognizing gradient-reversal sign bugs saves hours of debugging custom loops.",
        "Recognizing overlapping non-separability explains why Pocket / LogReg exist.",
        "Feature lifting `r^2 = x_1^2 + x_2^2` directly motivates Kernel SVMs and Deep hidden representations!"
      ]
    },
    {
      "tag": "HOW",
      "heading": "Systematic Diagnostic Flow for Any Stuck Linear Classifier",
      "body": "Whenever a linear classifier (`Perceptron` or `LogisticRegression`) gets terrible accuracy (`~50-75%`): **(1)** Check labels (`{0,1}` vs `{-1,+1}` matching activation!); **(2)** Check error sign (`y - y_hat`!): **(3)** Check feature scaling & missing bias `b`; **(4)** Plot `mistakes_per_epoch` (`plateau -> non-separable curves/noise -> lift features or upgrade to MLP!`).",
      "bulletPoints": [
        "Confirm label match first (`-1` vs `0` kills updates silently).",
        "Check `Pipeline(StandardScaler(), Perceptron())` on mixed tabular scales.",
        "Inspect `learning_curve / epoch_errors` to tell underfitting apart from bug errors."
      ]
    },
    {
      "tag": "WHEN",
      "heading": "Choosing Between Perceptron, Logistic Regression, SVM & MLP in Real Projects",
      "body": "Reserve vanilla **Perceptron** for quick online binary baselines (`Vowpal Wabbit`, fast streaming linear sweeps) or pedagogical clarity; pick **Logistic Regression (`L2`)** for calibrated binary probabilities; **LinearSVC / RBF-SVM** for crisp margins; **2+ Layer MLP** (`or GBDT`) for arbitrary curved tables!",
      "bulletPoints": [
        "Never deploy an un-capped `while errors > 0` loop into production.",
        "Prefer `LogisticRegression` / `MLP` when probability outputs matter.",
        "Prefer `OvR Decision Scores` (`argmax`) whenever binary gates stack into multiclass."
      ]
    }
  ],
  "metaphors": [
    {
      "title": "Mechanic's 4-Point Engine Check",
      "text": "Before swapping engines (`switching to Deep Learning`), check Spark (`feature scaling`), Fuel (`label match {0,1}`), Direction (`y - ŷ`), and Oil Cap (`max_iter` guard)!"
    },
    {
      "title": "Looking Edge-On at Concentric Rings",
      "text": "From flat 2D `(x_1, x_2)`, bullseye rings look trapped inside each other—plotting squared radius `r^2 = x_1^2 + x_2^2` raises inner circle cleanly below `4` while tossing outer ring above `9`, letting a straight ruler cut cleanly at `4.0`!"
    }
  ],
  "comparisonTable": {
    "title": "Practice Problem Quick-Diagnostic Cheat Sheet",
    "headers": [
      "Observed Failure Symptom",
      "Most Likely Root Cause",
      "Exact Verified Fix"
    ],
    "rows": [
      [
        "Loop hangs indefinitely",
        "No `max_iter` on overlapping / XOR data",
        "Enforce `max_iter` + **Pocket** or **Logistic Regression**"
      ],
      [
        "Error rate climbs `20% -> 95%` cleanly",
        "Reversed update sign `(ŷ - y)` instead of `(y - ŷ)`",
        "Restore **`e = target - prediction`**"
      ],
      [
        "Concentric rings stuck at `~50-65%`",
        "Linear plane cannot enclose inner disk",
        "Lift to **`[x_1^2, x_2^2]`** or use **2-Layer MLP / RBF-SVM**"
      ],
      [
        "Always fails near origin `(0, 0)`",
        "Missing bias update `b += η * e` (`or dropped x_0=1`)",
        "Update `b` identically alongside `w`"
      ],
      [
        "Multiclass crashes with ties `[1, 1, 0]`",
        "Took binary steps instead of raw `z = w_k·x + b_k`",
        "Switch to **`np.argmax(Z, axis=1)`**"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Majority Vote Gate",
      "definition": "Threshold logic firing `1` iff at least half of binary inputs equal `1` (`always separable!`).",
      "relevance": "Classic N-input Perceptron construction."
    },
    {
      "term": "Sign Reversal Bug",
      "definition": "Mistakenly writing `(ŷ - y)` causing Perceptron loss to explode instead of shrink.",
      "relevance": "#1 custom loop bug."
    },
    {
      "term": "Concentric Circle Lift",
      "definition": "Adding squared terms `[x_1^2, x_2^2]` enabling a flat Perceptron to isolate circular zones.",
      "relevance": "Geometric kernel trick insight."
    },
    {
      "term": "Class Weight Balancing",
      "definition": "Multiplying rare positive mistake step by higher weight factor so minority doesn't get ignored.",
      "relevance": "Handles 99:1 imbalanced data."
    },
    {
      "term": "Deterministic Reproduction",
      "definition": "Seeding epoch row shuffling (`np.random.default_rng(seed)`) so training stays repeatable.",
      "relevance": "Clean experiment tracking."
    },
    {
      "term": "Feature Polarity Check",
      "definition": "Verifying trained weights' signs align logically with business intuition.",
      "relevance": "Sanity check against corrupted data."
    }
  ],
  "studioMode": "worked",
  "formulas": [
    {
      "name": "3-Input Majority Vote Gate Formula",
      "equation": "z = 1*x_1 + 1*x_2 + 1*x_3 - 1.5 >= 0   ==>   fires iff x_1 + x_2 + x_3 >= 2",
      "note": "Margin of `±0.5` cleanly separates counts `{0, 1}` from `{2, 3}` across all 8 cube corners!"
    },
    {
      "name": "Concentric Ring Hyperplane in Squared Coordinates",
      "equation": "z = -1*(x_1^2) - 1*(x_2^2) + 4.0 >= 0   <==>   x_1^2 + x_2^2 <= 4.0  (Radius <= 2.0!)",
      "note": "Single Perceptron learns `-w_1 = -w_2 = -1, b = +4` cleanly on `[x_1^2, x_2^2]`!"
    }
  ],
  "caseStudies": [
    {
      "domain": "Drill 1: N-Input `k-of-N` Threshold Gate Construction",
      "title": "Building ANY `k-of-N` Hardware Quorum in One Line (`b = -(k - 0.5)`)",
      "detail": "Setting `w = [1, 1, ..., 1]` and `b = -(k - 0.5)` triggers cleanly whenever at least `k` out of `N` binary inputs equal `1`, with guaranteed half-unit margin `0.5` on every binary corner!",
      "outcome": "Unifies AND (`k=N`), OR (`k=1`), and Majority (`k=ceil(N/2)`)."
    },
    {
      "domain": "Drill 3: Ring Separation Without Multilayer Complexity",
      "title": "Using Squared Radial Features to Hit 100% Accuracy on Concentric Circles",
      "detail": "While 2D Perceptron on `[x1, x2]` stays stuck at ~50% guessing, passing `[x1^2, x2^2]` converges cleanly in 1-2 epochs to `100%` accuracy!",
      "outcome": "Concrete hands-on proof of Cover's Theorem / polynomial lift."
    }
  ],
  "pitfalls": [
    "Thinking `k-of-N` majority gates aren't linearly separable (`they ALWAYS are—unlike even/odd Parity!`).",
    "Forgetting to scale features BEFORE lifting polynomials (`large x^2 explodes norms to 10^8 unless scaled first!`).",
    "Neglecting to test edge boundary points (`z = 0`) when solving custom logic gates by hand (`pick half-integer bias like -1.5 so margins stay +/-0.5 away from 0!`)."
  ],
  "bestPractices": [
    "Prefer **half-integer biases** (`-0.5, -1.5, +1.5`) when synthesizing binary integer gates (`never sits on z = 0 edge!`).",
    "Scale features first cleanly (`StandardScaler`) -> lift interactions if non-linear (`x_1 x_2` or `x^2`) -> enforce `max_iter` + Pocket/Averaged!",
    "Always write clean unit assertions confirming 100% of truth-table entries or held-out test accuracy."
  ],
  "hintPrompt": "Design ONE single Perceptron (`w = [w1, w2, w3], b`) that outputs `1` iff **EXACTLY `x_1 = 1` OR `x_2 = 1` AND `x_3 = 0` (`(x_1 OR x_2) AND NOT x_3`)**—check `[1, 1, -2]` with `b = -0.5`!",
  "diagnosticQuestions": [
    {
      "id": "perc15_q1",
      "scenario": "Which `[w_1, w_2, w_3, b]` tuple implements the **3-Input Majority Gate** (`outputs 1 iff at least 2 of x_1, x_2, x_3 in {0, 1} equal 1`) cleanly with half-unit margin?",
      "options": [
        {
          "label": "A",
          "text": "`w = [1, 1, 1], b = -1.5`"
        },
        {
          "label": "B",
          "text": "`w = [1, 1, 1], b = -0.5` (that's 3-input OR!)"
        },
        {
          "label": "C",
          "text": "`w = [1, 1, 1], b = -2.5` (that's 3-input AND!)"
        },
        {
          "label": "D",
          "text": "Impossible (`3-bit majority is non-separable like XOR!`)"
        }
      ],
      "correct": "A",
      "explanation": "Sum `>= 2` minus `1.5` gives `>= +0.5` (Class `1`), whereas Sum `<= 1` minus `1.5` gives `<= -0.5` (Class `0`)!"
    },
    {
      "id": "perc15_q2",
      "scenario": "Why does `z = -x_1^2 - x_2^2 + 4.0 >= 0` classify `(0.5, 0.5)` cleanly as `1` and `(2.5, 0.0)` cleanly as `0` using a single Perceptron on `[x_1^2, x_2^2]`?",
      "options": [
        {
          "label": "A",
          "text": "In transformed quadratic coordinates `(u_1, u_2) = (x_1^2, x_2^2)`, `-u_1 - u_2 + 4 = 0` is strictly a flat straight line separating inner from outer radii!"
        },
        {
          "label": "B",
          "text": "Perceptrons curve hyperplanes natively without feature transforms"
        },
        {
          "label": "C",
          "text": "Negating bias reverses Euclidean circle curvature"
        },
        {
          "label": "D",
          "text": "Because `(2.5, 0.0)` has larger `y` label"
        }
      ],
      "correct": "A",
      "explanation": "Any radial circle `x_1^2 + x_2^2 = R^2` is strictly linear in squared features `[x_1^2, x_2^2]`!"
    }
  ],
  "labFileName": "practice_problems_lab.py",
  "teacherNote": "Encourage students to synthesize **`k-of-N` gates (`b = -(k - 0.5)`)**, audit the **sign reversal bug**, and test **`[x_1^2, x_2^2]` concentric lifting**—those three drills cement Perceptron intuition permanently!"
};

export default function Topic15() {
  return (
    <PerceptronTopicShell
      {...topicData}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
