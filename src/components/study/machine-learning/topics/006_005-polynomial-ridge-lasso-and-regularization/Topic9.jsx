import React from "react";
import RegTopicShell from "../../regularization/RegTopicShell";
import labCode from "./topic9_files/l1_regularization_lab.py?raw";
import noteText from "./topic9_files/topic9_note.txt?raw";
import questions from "./topic9_files/topic9_questions.js";

const topicData = {
  "topicIndex": 9,
  "title": "L1 regularization",
  "badgeCategory": "Geometry • Diamond Polytope ||w||₁ ≤ t, Subgradient Sign Shrinkage & Laplace Prior",
  "heroSummary": "**L1 Regularization (`||w||_1 = Σ |w_j|`)** penalizes the **Manhattan L1 length** of parameter vectors rather than squared Euclidean length. Because `d/dw_j |w_j| = sign(w_j)` stays constant right up to `0` (`subdifferential [-1, +1]` at zero!) and its **diamond polytope** holds sharp vertices on axes, L1 achieves **convex sparse compression** across regression, logistic classification, and pruned neural nets!",
  "kpis": [
    {
      "label": "Norm Shape",
      "value": "Σ |w_j| ≤ t",
      "sub": "Diamond / Cross-polytope"
    },
    {
      "label": "Subgradient",
      "value": "sign(w_j) (∉ 0)",
      "sub": "Constant ±λ push at every |w|"
    },
    {
      "label": "At Origin w_j=0",
      "value": "[-λ, +λ] Band",
      "sub": "Captures small noise |grad|<=λ"
    },
    {
      "label": "Bayesian Prior",
      "value": "Laplace Prior",
      "sub": "Sharp peak at 0, heavy tails"
    }
  ],
  "whatWhyHowWhen": [
    {
      "tag": "WHAT",
      "heading": "Geometry of the L1 Diamond (`Cross-Polytope`) vs. Contours",
      "body": "In 2D, constraint **`|w_1| + |w_2| <= t`** traces a tilted **diamond (`45° rotated square`)** whose four pointy corners sit strictly at **`(±t, 0)` and `(0, ±t)`**! In higher `P` dimensions (`3D octahedron, PD cross-polytope`), corners, edges, and faces sit cleanly along **sparse subspaces** where one or more coordinates equal **exact `0.0`**!",
      "bulletPoints": [
        "As MSE elliptical level curves expand outward from OLS center, they hit a **sharp diamond corner** far more often than smooth sides!",
        "Any corner/edge hit zeroes out `1` or more coordinates identically!",
        "This purely geometric vertex phenomenon produces automatic **convex feature pruning** (`unlike non-convex L0 subset search!`)."
      ]
    },
    {
      "tag": "WHY",
      "heading": "Why L1 (`Convex`) Acts as the Nearest Tractable Proxy for L0 (`NP-Hard`)",
      "body": "Ideally we'd penalize **`L0 norm ||w||_0`** (`exact count of non-zero weights`), yet optimizing L0 across `P = 1,000` features requires trying `2^1000` subsets (**NP-Hard combinatorial explosion!**). **`||w||_1`** is the **tightest convex envelope** (`norm-ball approximation`) beneath L0, solving sparsity cleanly in **polynomial convex time**!",
      "bulletPoints": [
        "L0 = exact discrete count (`non-convex, discontinuous, NP-hard`).",
        "L1 = piecewise linear (`convex!`), giving global optima via fast coordinate/proximal solvers.",
        "L2 = smooth spherical (`no corners, keeps all coefficients dense`)."
      ]
    },
    {
      "tag": "HOW",
      "heading": "Subgradient Calculus at `w_j = 0`: Why Small Correlations Stay Stuck at Zero!",
      "body": "At `w_j = 0`, derivative of `|w_j|` is replaced by **subdifferential set `[-1, +1]`**. Thus optimal `0` holds iff negative data loss gradient `|g_j| <= λ` (`meaning weak correlation falls inside the [-λ, +λ] holding zone!`). Notice **`L2`'s derivative at `0` is strictly `0` (`width-zero point -> nothing stays trapped at zero!`)**.",
      "bulletPoints": [
        "L1 traps `|grad_loss| <= λ` inside **`[-λ, +λ]`** -> exact **`w_j = 0.0`**!",
        "Under SGD, naive subgradient steps bounce back and forth across `0` without hitting `0.000` (`must use Proximal / Soft-Threshold / Coordinate Descent for crisp exact zeros!`).",
        "Notice constant step force `±λ` also slightly shrinks strong signals evenly (`unlike L2's proportional 2λw`)."
      ]
    },
    {
      "tag": "WHEN",
      "heading": "Deploying L1 Across Regression, Text Classification & Neural Pruning",
      "body": "Deploy **L1 Regularization** whenever interpretability, storage compression, or latency favors dropping dead features cleanly (`LogisticRegression(penalty='l1')`, `Lasso`, `Compressed Sensing`, `Sparse Transformers/Pruning`)—while falling back to **ElasticNet** whenever features exhibit dense correlations!",
      "bulletPoints": [
        "Text spam / bioinformatics with `50k` noisy tokens -> L1 shrinks down to top `200` decisive tokens (`fast sparse inference!`).",
        "Compressed Sensing (`MRI reconstruction`) relies strictly on L1 recovery theorems (`Candès & Tao`).",
        "Avoid naive un-thresholded subgradient GD if exact bit-zeros (`0.000`) are desired; use `Coordinate Descent` / `Proximal ISTA`!"
      ]
    }
  ],
  "metaphors": [
    {
      "title": "Hitting a Sharp Diamond Corner (`Axes Contact`)",
      "text": "Drop a growing balloon (`MSE ellipse`) inside a tilted square box (`L1 diamond`). Unless aligned dead flat with a diamond wall, the balloon pokes right into one of the **4 sharp corner tips `(±t, 0)` or `(0, ±t)`**, locking the opposing coordinate strictly at zero!"
    },
    {
      "title": "Sticky Glue Band `[-λ, +λ]` at Zero",
      "text": "L2 has a frictionless pinhead at `0` (`weights slide right across 0`). L1 paints a wide **`[-λ, +λ]` strip of sticky glue** over `0`—any feature whose pull is weaker than `λ` glues dead to `0.000`!"
    }
  ],
  "comparisonTable": {
    "title": "Convexity & Geometry Spectrum: L0 vs. L1 vs. L2 Regularization",
    "headers": [
      "Property",
      "L0 (`# Non-Zeros`)",
      "**L1 (`Σ |w_j|`)**",
      "L2 (`Σ w_j^2`)"
    ],
    "rows": [
      [
        "Convexity",
        "**Non-Convex (NP-Hard)**",
        "**Convex** (`tractable global opt`)",
        "**Strictly Convex** (`unique min`)"
      ],
      [
        "Produces Exact Zeros?",
        "Yes (`directly counts nonzeros`)",
        "**Yes** (`diamond vertices & [-λ,+λ] band`)",
        "No (`smooth ~0+ floats`)"
      ],
      [
        "Rotational Invariance",
        "No",
        "No (`axis-aligned corners`)",
        "**Yes** (`isotropic circle/sphere`)"
      ],
      [
        "Effect on Huge Outliers `w`",
        "Flat (`zero penalty past 0`)",
        "Constant linear slope `±λ`",
        "**Heavy quadratic `2λw` crush**"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "L1 Norm (`||w||₁`) ",
      "definition": "Manhattan norm summing absolute parameter magnitudes `|w_1| + ... + |w_P|`.",
      "relevance": "Convex sparsity regularizer."
    },
    {
      "term": "Subdifferential at Zero",
      "definition": "Interval `[-1, +1]` of valid slopes supporting `|w|` cleanly at its non-smooth origin kink.",
      "relevance": "Traps weak signals strictly at `0`."
    },
    {
      "term": "Cross-Polytope",
      "definition": "`P`-dimensional generalization of the 2D L1 diamond / 3D octahedron.",
      "relevance": "Vertices encode `P-1` zero coordinates."
    },
    {
      "term": "L0 Pseudo-Norm",
      "definition": "Exact cardinality count of non-zero coefficients (`ideal yet combinatorially NP-hard`).",
      "relevance": "Solved approximately via L1."
    },
    {
      "term": "Proximal Gradient (`ISTA`)",
      "definition": "Step along smooth data gradient followed directly by L1 **Soft-Thresholding (`exact zeros`)**.",
      "relevance": "Trains sparse deep nets cleanly."
    },
    {
      "term": "Laplace Distribution",
      "definition": "`p(w) ~ exp(-|w| / b)` spiky heavy-tailed density matching L1 log-prior.",
      "relevance": "Probabilistic sparsity origin."
    }
  ],
  "studioMode": "shrinkage",
  "formulas": [
    {
      "name": "KKT Optimality Condition for Exact Zero `w_j == 0`",
      "equation": "| d(Loss_data) / dw_j (w_opt) | <= lambda   <==>   w_j = 0 sits cleanly optimal!",
      "note": "Explains mathematically why small gradient forces (`<= λ`) freeze coefficients dead at `0.0`!"
    },
    {
      "name": "Proximal Gradient Step (ISTA)",
      "equation": "w_{t+1} = SoftThreshold( w_t - eta * grad_Loss(w_t),  eta * lambda )",
      "note": "Replaces noisy `sign(w)` subgradient bounce with exact crisp zeros at every iteration!"
    }
  ],
  "caseStudies": [
    {
      "domain": "Naive Subgradient GD (`sign(w)`) vs. Proximal ISTA (`Soft-Threshold`)",
      "title": "Why Naive Subgradient `w -= η(g + λ sign(w))` Fails to Hit `0.000` Cleanly!",
      "detail": "In `w_t = 0.003`, subtracting `-0.01` hops cleanly to `-0.007`, then bounces back to `+0.003` endlessly (`jittering around zero!`)—whereas **Proximal Soft-Thresholding (`ISTA`)** clamps everything inside `[-ηλ, +ηλ]` strictly to **`0.000`** cleanly!",
      "outcome": "Always choose Coordinate Descent or Proximal ISTA for true L1 exact-zero weights."
    },
    {
      "domain": "MRI Compressed Sensing Recovery (`Sparse Signal Reconstruction`)",
      "title": "Recovering High-Res Scans from 5x Fewer Measurements via L1 Convexity",
      "detail": "Because natural medical images are sparse in wavelet coordinates (`most wavelet weights = 0`), minimizing L1 recovers clean images cleanly where underdetermined L2 blurs edges badly.",
      "outcome": "Landmark L1 triumph outside pure tabular prediction."
    }
  ],
  "pitfalls": [
    "Expecting naive un-proxed subgradient descent (`w -= η*(g + λ*sign(w))`) to output exact floating-point `0.0` (`weights chatter near zero! Use Proximal ISTA or Coordinate Descent`).",
    "Calling L1 'rotational-invariant' (`only L2 is isotropic—rotating X rotates where L1 diamond corners point!`).",
    "Using `solver='lbfgs'` in `sklearn.linear_model.LogisticRegression(penalty='l1')` (`raises ValueError—L-BFGS only handles smooth L2! Switch to 'liblinear' or 'saga'`)."
  ],
  "bestPractices": [
    "Use `Coordinate Descent` or `Proximal Gradient (ISTA/FISTA)` whenever exact bit-level `0.000` sparsity is required.",
    "Always pair `StandardScaler()` ahead of `L1` penalties so unit scaling doesn't bias which diamond corners get favored.",
    "Verify active `solver` compatibility (`'liblinear'` or `'saga'` for L1 Logistic Regression)."
  ],
  "hintPrompt": "Check why **L1 Penalty `|w|`** resists large outliers *less* violently than L2 `w^2` (`Gaussian vs Laplace tails`): look at derivative `±λ` vs `2λw` for `w = +20`!",
  "diagnosticQuestions": [
    {
      "id": "reg9_q1",
      "scenario": "By KKT subdifferential optimality (`Loss_data + λ||w||_1`), under what exact condition on partial data gradient `g_j = ∂Loss_data/∂w_j` does weight `w_j` remain strictly locked at **`0.000`**?",
      "options": [
        {
          "label": "A",
          "text": "**`|g_j| <= λ`** (`falls cleanly inside L1's [-λ, +λ] holding band at origin`)"
        },
        {
          "label": "B",
          "text": "`g_j == 0.0` strictly (zero tolerance band!)"
        },
        {
          "label": "C",
          "text": "`|g_j| >= λ^2`"
        },
        {
          "label": "D",
          "text": "Whenever `w_j^2` exceeds `t`"
        }
      ],
      "correct": "A",
      "explanation": "Because `[-λ, +λ]` supports the kink at `w_j = 0`, any correlation gradient smaller than `±λ` locks cleanly at zero!"
    },
    {
      "id": "reg9_q2",
      "scenario": "Why does `LogisticRegression(penalty='l1', solver='lbfgs')` raise an error in scikit-learn (`requiring 'liblinear' or 'saga' instead`)?",
      "options": [
        {
          "label": "A",
          "text": "Quasi-Newton `L-BFGS` requires continuous differentiable gradients everywhere, failing at L1's sharp corner at `w = 0`"
        },
        {
          "label": "B",
          "text": "`L-BFGS` only accepts binary inputs"
        },
        {
          "label": "C",
          "text": "`liblinear` ignores bias parameters"
        },
        {
          "label": "D",
          "text": "`L-BFGS` solves L0 NP-hard subsets only"
        }
      ],
      "correct": "A",
      "explanation": "Quasi-Newton curvature updates need smooth first derivatives, whereas `liblinear` (Coordinate Descent) and `saga` (Proximal SAGA) handle L1 kinks cleanly."
    }
  ],
  "labFileName": "l1_regularization_lab.py",
  "teacherNote": "The contrast between **Width-Zero point slope (`L2` `d/dw(0)=0`)** vs **Sticky `[-λ, +λ]` Subdifferential Band (`L1`)** plus **Proximal ISTA exact zeroing** elevates understanding far beyond generic shape metaphors!"
};

export default function Topic9() {
  return (
    <RegTopicShell
      {...topicData}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
