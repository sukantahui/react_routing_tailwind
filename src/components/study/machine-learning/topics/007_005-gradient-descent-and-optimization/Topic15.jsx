import React from "react";
import GradOptTopicShell from "../../gradient-descent/GradOptTopicShell";
import labCode from "./topic15_files/numerical_exercises_5_drills_lab.py?raw";
import noteText from "./topic15_files/topic15_notes.txt?raw";
import questions from "./topic15_files/topic15_faqs.json";

const TOPIC_DATA = {
  "topicIndex": 15,
  "title": "Numerical Exercises",
  "badgeCategory": "5 Solved Quantitative Drills • Exact MSE, LogReg Sigmoid, L2 Decay, 2-Param & 2/L Limits",
  "heroSummary": "**5 High-Yield Exam & Interview Numerical Drills Solved Step-by-Step**: covering **(1) Logistic Cross-Entropy Sigmoid Step**, **(2) Decoupled L2 Weight Decay Step**, **(3) Vectorized 2-Weight Multi-Feature Update**, **(4) Exact `2 / L` Hessian Curvature Bound (`unscaled vs standardized`)**, and **(5) Epoch Iteration Counting & Sub-Step Accumulation Math**!",
  "kpis": [
    {
      "label": "Exercise 1 (LogReg)",
      "value": "p0 = 0.5 -> gw = -0.75",
      "sub": "Exact sigmoid gradient (p - y)*x on 2 samples"
    },
    {
      "label": "Exercise 2 (L2 Decay)",
      "value": "(1 - eta*lam)w - eta*g",
      "sub": "Exact parameter + decay combined arithmetic"
    },
    {
      "label": "Exercise 3 (2D Vector)",
      "value": "X = [[1,2],[2,0]], y=[5,2]",
      "sub": "Exact matrix product X^T (X w - y) / N"
    },
    {
      "label": "Exercise 4 & 5",
      "value": "eig(H) Max LR & Batches",
      "sub": "Exact 2/L bound + 50k/64*20 total steps!"
    }
  ],
  "whatWhyHowWhen": [
    {
      "tag": "WHAT",
      "heading": "Drills 1 & 2: Logistic Sigmoid Gradient & Weight Decay Exact Hand Solutions",
      "body": "**Exercise 1 (Logistic Regression Update)**: Fit `p_i = sigma(w*x_i + b)` to `(x=1, y=1)` and `(x=-2, y=0)` from `w^(0) = 0, b^(0) = 0` with `eta = 0.4`. At zero weights, BOTH `z_i = 0 => p_i = sigma(0) = 0.5`! Errors `p_i - y_i` equal `0.5 - 1 = -0.5` and `0.5 - 0 = +0.5`. Gradients: **`gw = ((-0.5)(1) + (+0.5)(-2))/2 = -1.5 / 2 = -0.75`**, **`gb = (-0.5 + 0.5)/2 = 0.0`**. Update: **`w^(1) = 0 - 0.4(-0.75) = +0.30`**, `b^(1) = 0.0`! **Exercise 2 (L2 Weight Decay)**: Given `w = 5.0, g_data = 2.0, lambda = 0.5, eta = 0.1`, compute **`w_new = (1 - 0.1*0.5)*5.0 - 0.1*(2.0) = 0.95*5.0 - 0.2 = 4.75 - 0.20 = 4.55`**!",
      "bulletPoints": [
        "Verify Logistic Loss `J = -mean(y*log p + (1-y)*log(1-p))`: drops cleanly from `ln(2) = 0.6931 -> 0.4959`!",
        "Notice in Exercise 2 adding `lambda*w = 2.5` to `g_data = 2.0` gives total gradient `4.5`, so `5.0 - 0.1*4.5 = 4.55` identically!"
      ]
    },
    {
      "tag": "WHY",
      "heading": "Why Solving Multi-Model Drills Stops Blind Memorization of Only MSE",
      "body": "Students who only practice Linear Regression often blank when asked to update **Logistic Cross-Entropy (`p - y`)**, **L2 Shrinkage (`(1 - eta*lam)*w`)**, **Hessian `2 / L` Bounds**, or **Mini-Batch Epoch Step Budgets**! Notice the astonishing unifying truth across Exercises 1 & 3: BOTH MSE and Binary Cross-Entropy write gradients identically as **`(1/N) X^T (prediction - target)`**!",
      "bulletPoints": [
        "Drill 3 cleanly practices matrix transpose multiplication `(X^T e) / N` across two dimensions simultaneously.",
        "Drill 4 shows exactly why `L_max` shrinks massively after feature scaling."
      ]
    },
    {
      "tag": "HOW",
      "heading": "Drills 3, 4 & 5: Vectorized Update, Exact `2/L` Eigenvalue Limit & Mini-Batch Count",
      "body": "**Exercise 3 (2-Feature MSE/2)**: `X = [[1, 2], [2, 0]]`, `y = [5, 2]`, `w0 = [1.0, 1.0]`, `eta = 0.2`. Forward: `y_hat = [1+2, 2+0] = [3, 2]` -> residuals `e = [3-5, 2-2] = [-2, 0]`. `grad = (1/2) * X^T e = (1/2) * [[1,2],[2,0]] @ [-2, 0] = (1/2) * [-2, -4] = [-1.0, -2.0]`! Update: **`w^(1) = [1.0, 1.0] - 0.2*[-1.0, -2.0] = [1.20, 1.40]`**! **Exercise 4 (`2/L` Stability)**: For `J(w) = 2*w0^2 + 8*w1^2 + 0*w0*w1`, Hessian `H = diag([4, 16])` -> `L = 16`, so **maximum stable step `eta < 2/16 = 0.125`**! **Exercise 5 (`Epoch Iterations`)**: `N = 50,000`, `B = 64`, `20` epochs -> **`ceil(50000/64) = 782` steps/epoch** -> **`15,640` total optimizer updates**!",
      "bulletPoints": [
        "Verify Exercise 3 loss drop: `J^(0) = ((-2)^2 + 0^2)/4 = 1.000` -> new `y_hat = [4.0, 2.4]`, `e = [-1.0, +0.4]` -> **`J^(1) = (1.00 + 0.16)/4 = 0.290`** (`-71%`!).",
        "Double-check Exercise 4's `2` factor: derivative of `8*w1^2` is `16*w1`, second derivative `16`!"
      ]
    },
    {
      "tag": "WHEN",
      "heading": "Checking Units, Signs, Divisors & Dimensions on Every Exam Calculation",
      "body": "Apply this **4-second Exam Audit Check** after finishing any numerical GD problem: **(1) Does `w` move toward reducing residual?** **(2) Did you divide by `N` (`or B`)?** **(3) Did `2 * c * w^2` give curvature `2*c` (not `c`)?** **(4) Did loss drop strictly `J^(1) < J^(0)`?**",
      "bulletPoints": [
        "Always verify scalar dimension alignment: `(D, N) @ (N,)` produces `(D,)` gradient matching `w` shape!",
        "Use Python scripts (`Topic 15 Lab`) cleanly to double-check custom homework sets."
      ]
    }
  ],
  "metaphors": [
    {
      "title": "Five Distinct Gym Stations Training Every Optimization Muscle",
      "text": "Instead of repeating Linear MSE ten times, training Sigmoid, Weight Decay, Matrix Vectors, Curvature Limits, and Batch Counters covers **100% of real ML optimization math** cleanly!"
    }
  ],
  "comparisonTable": {
    "title": "Answer Key Summary Across All 5 Numerical Exercises",
    "headers": [
      "Exercise",
      "Inputs & Parameters",
      "Exact Gradients / Bound",
      "Exact Answer"
    ],
    "rows": [
      [
        "**1. Logistic Sigmoid**",
        "`(1,1), (-2,0)`, `w=0, b=0, eta=0.4`",
        "`gw = -0.75, gb = 0.0`",
        "**`w1 = +0.30, b1 = 0.00`** (`J: 0.6931 -> 0.4959`)"
      ],
      [
        "**2. L2 Weight Decay**",
        "`w=5.0, g=2.0, lam=0.5, eta=0.1`",
        "Total grad `= 2.0 + 0.5*5 = 4.5`",
        "**`w1 = 4.5500`** (`0.95*5 - 0.2`)"
      ],
      [
        "**3. 2D Vector MSE/2**",
        "`X=[[1,2],[2,0]], y=[5,2], w0=[1,1], eta=0.2`",
        "`grad = [-1.0, -2.0]`",
        "**`w1 = [1.20, 1.40]`** (`J: 1.00 -> 0.29`)"
      ],
      [
        "**4. Hessian `2/L` Cutoff**",
        "`J(w) = 2*w0^2 + 8*w1^2`",
        "`H = diag([4, 16]) => L = 16`",
        "**`eta_crit = 2/16 = 0.125`** (`opt = 2/(4+16) = 0.10`)"
      ],
      [
        "**5. Epoch Step Count**",
        "`N = 50,000, B = 64, Epochs = 20`",
        "`ceil(50,000 / 64) = 782`",
        "**`15,640` total updates** (`last batch size 16`)"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Sigmoid Derivative Shortcut",
      "definition": "Clean identity d/dz BCE(sigma(z), y) = sigma(z) - y matching MSE residual form identically.",
      "relevance": "Powers fast Logistic Regression & Binary Classifier backprop."
    },
    {
      "term": "Decoupled Decay Step",
      "definition": "Multiplying w by (1 - eta*lambda) simultaneously as data gradient subtracts.",
      "relevance": "Exact same result as L2 penalty gradient for vanilla SGD."
    },
    {
      "term": "Hessian Diagonal Dominance",
      "definition": "Separable quadratic terms a*w0^2 + b*w1^2 have diagonal Hessian diag([2a, 2b]) with exact eigenvalues 2a, 2b.",
      "relevance": "Immediate shortcut computing condition number kappa = b/a and 2/L."
    },
    {
      "term": "Ceiling Batch Count",
      "definition": "ceil(N / B) updates per epoch unless drop_last discards remainder N % B samples.",
      "relevance": "Prevents off-by-one schedule length errors."
    }
  ],
  "studioMode": "lr_sweep",
  "formulas": [
    {
      "name": "Unified Linear & Logistic Vectorized Gradient Pattern",
      "equation": "grad_w = (1 / N) * X^T @ (pred - y)     where pred = X @ w (MSE)  OR  sigma(X @ w) (Logistic BCE)",
      "note": "Same clean matrix shape `(D, N) @ (N,) -> (D,)` solves BOTH Regression and Classification gradients identically!"
    }
  ],
  "caseStudies": [
    {
      "domain": "Machine-Precision Self-Check of All 5 Numerical Drills",
      "title": "Asserting Exact Hand Solutions (`+0.30`, `4.55`, `[1.20, 1.40]`, `0.125`, `15640`) to `10^-12`!",
      "detail": "Running `Topic 15 Lab` executes every single step of Exercises 1–5 from scratch in NumPy, asserting initial loss, intermediate gradients, parameter updates, post-update loss drops (`-24%` LogReg, `-71%` 2D MSE), and exact `2/L` critical oscillation at `eta = 0.125`!",
      "outcome": "Zero gap between manual exam work and runnable NumPy checks."
    }
  ],
  "pitfalls": [
    "Thinking Exercise 4 (`2*w0^2 + 8*w1^2`) has curvature **`L = 8` instead of `2 * 8 = 16`** (`forgetting factor 2 from d^2/dw^2 (c * w^2) = 2*c!` ).",
    "Forgetting to include **`X^T` transpose** in Exercise 3 (`summing rows across wrong axis!`).",
    "Rounding `50,000 / 64 = 781.25` **DOWN to `781` instead of UP to `782`** (`loses the final 16 samples unless drop_last=True!` )."
  ],
  "bestPractices": [
    "Always differentiate twice (`d^2/dw^2`) explicitly rather than eyeballing quadratic coefficients when finding `L`.",
    "Double-check dimensions `(B, D)^T @ (B,) == (D,)` before doing mental dot products.",
    "Verify `J_new < J_old` on every hand calculation as an automatic sign-sanity guard."
  ],
  "hintPrompt": "In **Exercise 4 (`J = 2*w0^2 + 8*w1^2`)**, we got `eta_crit = 0.125`. Using **optimal constant rate `eta_opt = 2 / (mu + L) = 2 / (4 + 16) = 0.10`**, what is exact per-step contraction ratio `(kappa - 1) / (kappa + 1)`?",
  "diagnosticQuestions": [
    {
      "id": "gd15_q1",
      "scenario": "With w = 5.0, data gradient g = 2.0, L2 regularization lambda = 0.5, and eta = 0.1, what is w_new?",
      "options": [
        {
          "label": "A",
          "text": "4.80"
        },
        {
          "label": "B",
          "text": "4.55 (= (1 - 0.1*0.5)*5.0 - 0.1*2.0)"
        },
        {
          "label": "C",
          "text": "4.30"
        },
        {
          "label": "D",
          "text": "5.25"
        }
      ],
      "correct": "B",
      "explanation": "Total gradient = g_data + lambda*w = 2.0 + 0.5*5.0 = 4.5 -> w_new = 5.0 - 0.1*4.5 = 4.55!"
    },
    {
      "id": "gd15_q2",
      "scenario": "For N = 50,000 rows and mini-batch B = 64 (keep tail batch), how many updates run across 20 full epochs?",
      "options": [
        {
          "label": "A",
          "text": "782 updates total"
        },
        {
          "label": "B",
          "text": "15,620 updates"
        },
        {
          "label": "C",
          "text": "15,640 updates (ceil(50000/64) = 782 per epoch x 20)"
        },
        {
          "label": "D",
          "text": "20 updates"
        }
      ],
      "correct": "C",
      "explanation": "50,000 = 781*64 + 16 -> 782 mini-batches per epoch x 20 epochs = 15,640 updates total."
    }
  ],
  "teacherNote": "Verify ALL 5 Numerical Exercises (`LogReg +0.30`, `Decay 4.55`, `Vector [1.20, 1.40]`, `Curvature Boundary 0.125`, and `Batch Count 15,640`) identically in `Topic 15 Lab`!"
};

export default function Topic15() {
  return (
    <GradOptTopicShell
      {...TOPIC_DATA}
      labCode={labCode}
      labFileName="numerical_exercises_5_drills_lab.py"
      noteText={noteText}
      questions={questions}
    />
  );
}
