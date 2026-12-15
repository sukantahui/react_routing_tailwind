import React from "react";
import GradOptTopicShell from "../../gradient-descent/GradOptTopicShell";
import labCode from "./topic16_files/practice_problems_5_capstone_lab.py?raw";
import noteText from "./topic16_files/topic16_notes.txt?raw";
import questions from "./topic16_files/topic16_faqs.json";

const TOPIC_DATA = {
  "topicIndex": 16,
  "title": "Practice Problems",
  "badgeCategory": "Capstone Engineering Labs • Momentum + Batch GD vs SGD + Adam-Style Scaling Challenge",
  "heroSummary": "**5 Applied Practice Problems** moving from classroom numbers straight to **real optimizer debugging & design**: **(1) Fixing Exploding Unscaled Housing Linear Regression**, **(2) Coding Mini-Batch Logistic Regression from Scratch (`accuracy >= 98%`)**, **(3) Fixing Broken Sequential Weight Update Bug**, **(4) Momentum vs Vanilla GD Race on Rosenbrock/Ravine**, and **(5) Designing Learning-Rate Schedules + Gradient Check Verification (`||g_ana - g_num|| < 1e-8`)**!",
  "kpis": [
    {
      "label": "Problem 1 (Scaling Fix)",
      "value": "100x Epoch Reduction",
      "sub": "Standardize features first -> safe eta jumps 1000x!"
    },
    {
      "label": "Problem 2 (Scratch Trainer)",
      "value": "Mini-Batch Logistic",
      "sub": "Shuffled batches + Momentum hits 98%+ accuracy"
    },
    {
      "label": "Problem 3 (Bug Isolation)",
      "value": "Finite-Diff Check < 1e-8",
      "sub": "Catch sign / 1/N / reshape bugs mechanically!"
    },
    {
      "label": "Problem 4 & 5",
      "value": "Ravine Race + Schedule",
      "sub": "Momentum beats GD; Early Stopping halts overfit"
    }
  ],
  "whatWhyHowWhen": [
    {
      "tag": "WHAT",
      "heading": "Five Realistic ScenariosBridging Mathematical Theory and Clean Python Engineering",
      "body": "Exam questions test formulas; real engineering interviews hand you **broken training loops that output `NaN`, crawl at 50% accuracy, or fail unit checks**. Practice Problems 1–5 train you to **diagnose root causes within seconds**: fixing raw `House_SqFt [500..4000]` feature explosion (`P1`), writing a rock-solid shuffled Mini-Batch Logistic trainer (`P2`), proving your hand-derived gradients match centered finite differences cleanly (`P3`), beating an elongated ravine with Momentum (`P4`), and automating Validation Early Stopping (`P5`)!",
      "bulletPoints": [
        "Every problem carries **clear target spec, failure mode trap, and verified pure-NumPy acceptance check**.",
        "Notice: Problem 3 (`Finite-Difference Gradient Check`) is literally how framework creators validate new autograd kernels!"
      ]
    },
    {
      "tag": "WHY",
      "heading": "Why Centered Finite-Difference Checking `(J(w+eps) - J(w-eps)) / (2*eps)` Catches Every Derivative Bug",
      "body": "Writing a vectorized analytical gradient like **`(X.T @ (p - y))/N + lam*w`** can fail silently via missing `1/N`, dropped factor `2`, or wrong transpose axis! Comparing EVERY component `j = 0..D-1` against **`(J(w + eps*e_j) - J(w - eps*e_j)) / (2 * 1e-6)`** immediately pinpoints broken math with relative error **`< 1e-8`** (`vs ~0.5+ on buggy code`!).",
      "bulletPoints": [
        "Relative check metric: **`||g_ana - g_num|| / max(||g_ana|| + ||g_num||, 1e-12) < 1e-7`** (`works cleanly at any parameter scale!`).",
        "NEVER use PyTorch/NumPy autograd blindly on custom losses without running a 5-point gradient check first!"
      ]
    },
    {
      "tag": "HOW",
      "heading": "Structured Practice Workflow Across Problems 1–5",
      "body": "**(P1 Unscaled Housing Fix)**: raw `sqft ~ 2500, rooms ~ 3` -> `StandardScaler` drops condition number `10^6 -> ~1.2`, letting `eta = 0.2` converge cleanly! **(P2 Mini-Batch Trainer)**: loop epochs -> `rng.permutation(N)` -> chunks `0..N step B` -> compute `sigmoid(Xw+b)` gradient -> momentum update -> evaluate full accuracy! **(P3 Finite Diff)**: check LogReg+L2 gradient down to `1e-9`! **(P4 Ravine)**: show Momentum clears elongated valley `5x` faster! **(P5 Early Stop)**: track best validation weights before overfitting noise!",
      "bulletPoints": [
        "Remember **fit `StandardScaler` mean/std strictly on Training split**, applying identically to Validation/Test (`zero data leakage!`).",
        "Practice **clean stopping logs**: record `best_val_loss, best_w` whenever improvement holds cleanly."
      ]
    },
    {
      "tag": "WHEN",
      "heading": "Production Deployment Habit: Turning Practice Checks Into Unit Tests",
      "body": "Before trusting any new ML solver or loss module, always keep these **3 fast unit sanity checks**: **(1) Single-batch overfit check (`~0` loss on 16 examples)**, **(2) Centered Finite-Diff Gradient check (`rel_err < 1e-7`)**, and **(3) Scaling + Learning Rate stability test**!",
      "bulletPoints": [
        "All 3 checks together run in `< 0.05` seconds yet catch almost every optimization bug before slow multi-hour runs!",
        "`Topic 16 Lab` runs all 5 capstone checks in a single pure-NumPy test suite!"
      ]
    }
  ],
  "metaphors": [
    {
      "title": "Finite-Difference Gradient Check as Airplane Pre-Flight Instrument Calibration",
      "text": "No pilot trusts a freshly wired altimeter without verifying it against known ground elevation (`J(w+eps) - J(w-eps)`). A 10-line gradient check catches subtle derivative bugs instantly before takeoff!"
    }
  ],
  "comparisonTable": {
    "title": "Practice Problems 1–5 Diagnostic & Acceptance Matrix",
    "headers": [
      "Problem",
      "Broken Symptom / Challenge",
      "Root Solution Technique",
      "Acceptance Threshold"
    ],
    "rows": [
      [
        "**P1: Unscaled Features**",
        "`NaN` at `eta=0.01` on `SqFt vs Rooms`",
        "Train-only Z-Score `StandardScaler`",
        "`MSE < 0.02` in `<= 40` epochs (`kappa < 3`)"
      ],
      [
        "**P2: Scratch Mini-Batch**",
        "Classify 2D separable blobs cleanly",
        "Shuffled `B=32` BCE + Momentum",
        "**`>= 98%` Accuracy** cleanly"
      ],
      [
        "**P3: Gradient Check**",
        "Verify L2-LogReg analytic derivative",
        "Centered Finite Diff (`eps = 1e-6`)",
        "**Relative error `< 1e-8`** across all coords"
      ],
      [
        "**P4: Momentum Race**",
        "Vanilla GD trapped zig-zagging `kappa=40`",
        "Heavy-Ball Momentum `beta = 0.85`",
        "Reaches target **`3x+` faster** than GD"
      ],
      [
        "**P5: Early Stopping**",
        "Noisy labels overfit past Epoch 30",
        "Track `best_val_loss` + copy `best_w`",
        "Restored `best_val` **beats overtrained end!**"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Finite-Difference Gradient Check",
      "definition": "Approximating exact partial derivative numerically via (J(w + eps*e_j) - J(w - eps*e_j)) / (2*eps) to debug analytical backprop code.",
      "relevance": "Detects derivative, sign, and regularization bugs to 10^-9 precision."
    },
    {
      "term": "Train-Only Standardization",
      "definition": "Computing feature mean and std strictly from training rows before transforming validation/test splits.",
      "relevance": "Boosts GD condition number cleanly without test data leakage."
    },
    {
      "term": "Relative Gradient Error",
      "definition": "Normalized mismatch ||g_a - g_n|| / max(||g_a|| + ||g_n||, 1e-12) invariant to parameter magnitude.",
      "relevance": "Universal scale-free pass/fail criterion (< 1e-7)."
    },
    {
      "term": "Checkpoint Rollback (Early Stop)",
      "definition": "Saving weights whenever validation loss hits a new minimum so overfitting noise later does not degrade deployed accuracy.",
      "relevance": "Turns optimization loop into automatic overfitting shield."
    }
  ],
  "studioMode": "batches",
  "formulas": [
    {
      "name": "Centered Finite-Difference Coordinate Verification Formula",
      "equation": "g_num[j] = ( J(w + eps * e_j) - J(w - eps * e_j) ) / (2 * eps)     |     rel_err = ||g_ana - g_num|| / (||g_ana|| + ||g_num||)",
      "note": "With double precision FP64 and `eps = 1e-6`, true derivatives satisfy **`rel_err < 1e-8`** (`> 1e-4` guarantees a derivative bug!)."
    }
  ],
  "caseStudies": [
    {
      "domain": "Complete 5-Problem Capstone Verification Suite (`Topic 16 Lab`)",
      "title": "Solving All 5 Engineering Challenges Together Cleanly in Pure NumPy!",
      "detail": "Executing `Topic 16 Lab` validates: (P1) `SqFt` Standardization drops `kappa 10^6 -> ~1.1` rescuing `eta=0.2` from immediate `NaN`; (P2) Shuffled Mini-Batch `B=32` hits `99%+` classification accuracy; (P3) Centered Finite Diff verifies analytic L2-LogReg gradients to `~1e-10`; (P4) Momentum crushes `kappa=40` ravine; (P5) Checkpoint rollback beats late overfit!",
      "outcome": "End-to-end mastery across theory, debugging, and implementation."
    }
  ],
  "pitfalls": [
    "Computing **`StandardScaler` mean/std over Combined `Train + Test`** (`validation leakage inflating accuracy artificially!`).",
    "Checking **Forward Finite Differences `(J(w+eps)-J(w))/eps` instead of Centered** (`1000x` noisier error can give false alarms!).",
    "Forgetting to **deep-copy (`w.copy()`)** when saving `best_w` inside Early Stopping (`array reference gets mutated in subsequent epochs!` )."
  ],
  "bestPractices": [
    "Run **Centered Finite-Diff Gradient Check (`eps = 1e-6`)** whenever implementing custom mathematical loss functions.",
    "Always **`.copy()`** numpy weight arrays when checkpointing Early Stopping states!",
    "Normalize features strictly using **Train Mean / Train Std** before feeding iterative optimizers."
  ],
  "hintPrompt": "You run Centered Finite-Diff Gradient Check (`eps = 1e-6`) on a custom Logistic+L2 gradient function and get **`rel_err = 2.4e-2`**. Does `2.4e-2` count as acceptable rounding noise, OR proof of an exact coding bug?",
  "diagnosticQuestions": [
    {
      "id": "gd16_q1",
      "scenario": "When evaluating centered finite-difference gradient check with eps = 1e-6 in FP64 float arithmetic, what relative error signals a clean bug-free gradient?",
      "options": [
        {
          "label": "A",
          "text": "rel_err < 1e-7 (bugs typically produce rel_err > 1e-3!)"
        },
        {
          "label": "B",
          "text": "rel_err ~ 0.50"
        },
        {
          "label": "C",
          "text": "rel_err ~ 10.0"
        },
        {
          "label": "D",
          "text": "Negative 100%"
        }
      ],
      "correct": "A",
      "explanation": "Centered finite differences carry O(eps^2) = 1e-12 truncation error; anything above 1e-5 flags an algebraic bug."
    },
    {
      "id": "gd16_q2",
      "scenario": "In Python/NumPy Early Stopping loops, why does writing `best_w = w` WITHOUT `.copy()` silently break checkpoint rollback?",
      "options": [
        {
          "label": "A",
          "text": "Because NumPy forbids assigning arrays"
        },
        {
          "label": "B",
          "text": "Because `best_w` aliases the exact same mutable array memory as `w`, getting overwritten by future in-place updates `-=`!"
        },
        {
          "label": "C",
          "text": "Because `.copy()` reverses gradients"
        },
        {
          "label": "D",
          "text": "Because biases are integers"
        }
      ],
      "correct": "B",
      "explanation": "In-place array updates like `w -= eta * grad` mutate the buffer shared by any uncopied alias `best_w`!"
    }
  ],
  "teacherNote": "Run ALL **5 Capstone Practice Problems (`Unscaled Feature Rescue`, `Mini-Batch Scratch Logistic Classifier >=98%`, `Centered Finite-Diff < 1e-8`, `Momentum Ravine Race`, and `Deep-Copy Early Stopping`)** identically in `Topic 16 Lab`!"
};

export default function Topic16() {
  return (
    <GradOptTopicShell
      {...TOPIC_DATA}
      labCode={labCode}
      labFileName="practice_problems_5_capstone_lab.py"
      noteText={noteText}
      questions={questions}
    />
  );
}
