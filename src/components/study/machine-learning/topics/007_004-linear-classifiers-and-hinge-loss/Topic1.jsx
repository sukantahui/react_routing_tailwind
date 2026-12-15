import React from "react";
import HingeLinearTopicShell from "../../hinge-linear/HingeLinearTopicShell";
import labCode from "./topic1_files/linear_decision_function_scaling_lab.py?raw";
import noteText from "./topic1_files/topic1_note.txt?raw";
import questions from "./topic1_files/topic1_questions.js";

const topicData = {
  "topicIndex": 1,
  "title": "Linear decision function",
  "badgeCategory": "Discriminant Scoring • f(x) = w^T x + b, Scaling Freedom & Coordinate Sensitivity",
  "heroSummary": "The **Linear Decision Function `f(x) = w^T x + b`** assigns every query a **continuous signed confidence score** whose **weight vector `w` defines directional sensitivity (`partial f / partial x_j = w_j`)**, whose **scaling factor `alpha * f(x)` leaves signs fixed yet alters Euclidean scale**, and whose **homogeneous representation `w_aug^T x_aug`** simplifies vector optimization!",
  "kpis": [
    {
      "label": "Equation",
      "value": "f(x) = w^T x + b",
      "sub": "Continuous affine discriminant score"
    },
    {
      "label": "Coordinate Push",
      "value": "df / dx_j = w_j",
      "sub": "Linear slope sensitivity per feature"
    },
    {
      "label": "Scale Freedom",
      "value": "sgn(c*f) = sgn(f)",
      "sub": "Multiplying (w,b) by c>0 keeps wall fixed"
    },
    {
      "label": "Origin Score",
      "value": "f(0) = b",
      "sub": "Intercept bias reveals origin territory"
    }
  ],
  "whatWhyHowWhen": [
    {
      "tag": "WHAT",
      "heading": "Decomposing `f(x) = w^T x + b` Into Orthogonal Projection + Offset `b`",
      "body": "Read **`f(x) = ||w||_2 * ||x||_2 * cos(theta) + b`** cleanly: the dot product **`w^T x`** projects sample vector **`x`** straight onto the unit direction **`w / ||w||_2`** and stretches it by norm **`||w||_2`**! Thus `f(x)` rises monotonically as `x` travels farther parallel to `w`, stays identical everywhere orthogonal to `w`, and hits exact `0` whenever `w^T x = -b`!",
      "bulletPoints": [
        "**Signed Confidence Score**: large `+f(x)` signals strong alignment with Class `+1`; large `-f(x)` strong Class `-1`.",
        "**Origin Check (`x = 0`)**: `f(0) = b` instantaneously tests which class owns coordinate origin!",
        "**Augmented Trick**: appending `1` to `x` (`x_tilde = [x; 1]`) and `b` to `w` (`w_tilde = [w; b]`) writes **`f(x) = w_tilde^T x_tilde`** cleanly!"
      ]
    },
    {
      "tag": "WHY",
      "heading": "The Canonical Scaling Invariance Trap (`Why Functional Scores Need ||w|| Normalization!`)",
      "body": "Suppose Classifier A learns **`f_A(x) = 2x_1 - x_2 + 4`**, and Classifier B simply scales every number **`10x`**: **`f_B(x) = 20x_1 - 10x_2 + 40`**. Both yield **100% identical predictions** everywhere, yet Classifier B's raw functional margin `f_B(3, 1) = +90` sounds **`10x` more confident** than `f_A(3, 1) = +9` purely by fake coefficient inflation! **Only normalizing by `||w||_2`** unlocks objective geometric comparison!",
      "bulletPoints": [
        "Raw **`f(x)` is scale-dependent (`f(x)` jumps 10x if you double `w, b`!)**.",
        "In **Support Vector Machines (`Topic 3 & 6`)**, pinning `|f(x_sv)| == 1.0` removes arbitrary scaling freedom cleanly—making **`||w||_2`** uniquely measure margin narrowness!",
        "Watch out when penalizing weights **`lambda ||w_tilde||^2`**: **NEVER apply L2 penalty onto bias `b`** (`penalizing b pulls decision threshold falsely toward origin (0,0)`!)."
      ]
    },
    {
      "tag": "HOW",
      "heading": "Feature Importance Auditing & ROC Threshold Sweeping Using `f(x)`",
      "body": "Because `partial f / partial x_j == w_j` everywhere across space, once columns share standardized variance (`std = 1`), **`|w_j|` ranks directional predictive influence** linearly, and sliding threshold **`tau`** in **`f(x) > tau`** (`equivalent to adjusting bias b - tau`) sweeps full **Precision-Recall and ROC curves** effortlessly without touching `w`!",
      "bulletPoints": [
        "**ROC Sweep**: simply adjust scalar **`b`** (`tau`) on trained scores `w^T x` to hit desired Recall/FPR!",
        "**Multiclass Extensions**: `K` linear functions `[f_1(x), ..., f_K(x)]` stack neatly as one matrix multiply **`Z = X W^T + b`**!",
        "**Kernel Generalization**: replacing dot product `w^T x` with dual basis `sum alpha_i y_i K(x_i, x) + b` builds nonlinear scores cleanly!"
      ]
    },
    {
      "tag": "WHEN",
      "heading": "Validating Decision Function Behavior & Avoiding Bias-Regularization Bugs",
      "body": "Always preserve `f(x)` as a **continuous float score** (`model.decision_function(X)`) for ranking, ROC-AUC, margin diagnostics, and hinge loss—never immediately cast to `+-1` integers until the final threshold action step! And when augmenting `[x; 1]` into homogeneous matrix code, explicitly exclude the final bias row from L2 penalty **`w[:-1]`**.",
      "bulletPoints": [
        "Remember **`model.decision_function(X)`** gives raw signed `w^T x + b`, NOT calibrated probabilities.",
        "Monitor **`||w||_2` norm** alongside Hinge Loss—inflated `||w||` shrinks geometric clearance silently!"
      ]
    }
  ],
  "metaphors": [
    {
      "title": "Measuring Altitude in Meters vs. Millimeters (`Scale Freedom of f(x)`)",
      "text": "Whether you report mountain height relative to base camp in meters (`f_A = +9`) or millimeters (`f_B = +9,000`), sea level (`f = 0`) never moves one inch! Simply scaling weights multiplies raw `f(x)` readings unless standardized cleanly to unit compass length `||w||_2 = 1`!"
    }
  ],
  "comparisonTable": {
    "title": "Properties of Linear Decision Function `f(x) = w^T x + b`",
    "headers": [
      "Component / Operation",
      "Algebraic Expression",
      "Geometric / Practical Meaning"
    ],
    "rows": [
      [
        "**Weight Vector `w`**",
        "`[w_1, w_2, ..., w_D]^T`",
        "Normal sensitivity direction (`increasing w_j` raises `+1` score)"
      ],
      [
        "**Bias Scalar `b`**",
        "`f(0)` value at origin",
        "Baseline log-odds / threshold shift; **omit from L2 penalty!**"
      ],
      [
        "**Positive Scale `c * f(x)`**",
        "`(c w)^T x + (c b)` (`c > 0`)",
        "Leaves `f = 0` plane frozen; inflates raw functional score `c`x"
      ],
      [
        "**Sign Flip `-f(x)`**",
        "`(-w)^T x + (-b)`",
        "Swaps Class `+1` and Class `-1` territories symmetrically"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Decision Function f(x)",
      "definition": "Continuous real-valued linear score w^T x + b evaluated before thresholding into classes.",
      "relevance": "Powers ROC curves, margin depths, and Hinge Loss inputs."
    },
    {
      "term": "Homogeneous Coordinate Augmentation",
      "definition": "Appending constant 1 onto feature vector x and b onto weight vector w to fold bias cleanly into one matrix multiply.",
      "relevance": "Simplifies vectorized code cleanly (remember not to regularize b!)."
    },
    {
      "term": "Scale Invariance of Zero Contour",
      "definition": "Multiplying (w, b) by any positive c > 0 changes f(x) magnitude c-fold without moving f(x) = 0.",
      "relevance": "Explains why SVM constrains |f(x_sv)| == 1 to measure true ||w||."
    },
    {
      "term": "Feature Sensitivity (df/dx_j)",
      "definition": "Exact constant rate w_j at which linear discriminant score climbs per unit rise in feature x_j.",
      "relevance": "Direct additive interpretability on standardized inputs."
    }
  ],
  "studioMode": "linear_plane",
  "formulas": [
    {
      "name": "Homogeneous Weight Folding & Geometric Unit Projection",
      "equation": "f(x) = w^T x + b = [w; b]^T [x; 1]   |   Unit-Normalized Score f_unit(x) = (w^T x + b) / ||w||_2",
      "note": "Dividing `f(x)` by **`||w||_2`** converts arbitrary scale-sensitive scores immediately into **exact Euclidean distance units**!"
    },
    {
      "name": "Regularized Primal Separation (`NEVER Penalize Bias b`!)",
      "equation": "J(w, b) = (1/N) * sum_i L(y_i, w^T x_i + b) + (lambda / 2) * ||w||_2^2   (Note: b omitted from ||w||^2!)",
      "note": "Penalizing `b^2` breaks translation invariance—forcing classifiers toward errors if optimal split sits far from `(0, 0)`!"
    }
  ],
  "caseStudies": [
    {
      "domain": "Bias-Regularization Bug on Shifted Features (`mean = +1,000`)",
      "title": "Why Penalizing Bias `b^2` Breaks Accuracy on Non-Centered Features",
      "detail": "Suppose Class `-1` centers at `x = 998` and Class `+1` centers at `x = 1,002` (`optimal clean plane x = 1,000 => w = 1, b = -1000`). Including `b` inside homogeneous L2 penalty `0.5*(w^2 + b^2)` penalizes **`(-1000)^2 = 1,000,000`**, dragging the threshold horribly backward toward `(0)` and crushing accuracy! Omitting `b` from regularization preserves exact `100%` invariance!",
      "outcome": "Proves why L2 penalties target weights `w` strictly while leaving scalar intercept `b` unpenalized."
    }
  ],
  "pitfalls": [
    "Regularizing **`b^2` together inside `||w_aug||^2`** (`destroys spatial shift invariance when inputs aren't centered near 0!` ).",
    "Comparing raw `f(x)` numbers between two unnormalized linear models without checking `||w||_2` (`model B might just be 5x inflated w!` ).",
    "Calling **`roc_auc_score(y, preds_binary)`** instead of **`roc_auc_score(y, f_scores)`** (`binary predictions destroy threshold ranking sweeps!`)."
  ],
  "bestPractices": [
    "Always compute ROC/PR metrics cleanly atop continuous **`f(x)` (`decision_function`)**, not discrete `{-1, +1}` guesses.",
    "Exclude intercept bias **`b`** strictly from L2/L1 norm regularization penalties (`or standardize X mean 0 first`).",
    "Normalize by **`||w||_2`** whenever expressing score as genuine physical boundary margin."
  ],
  "hintPrompt": "Classifier A has **`f_A(x) = x_1 + x_2 - 2`** and Classifier B has **`f_B(x) = 50 x_1 + 50 x_2 - 100`**. On point **`(3, 1)`**, `f_A = +2` while `f_B = +100`! Which classifier actually holds a **larger perpendicular distance (`geometric margin`)** from point `(3, 1)` to its decision wall?",
  "diagnosticQuestions": [
    {
      "id": "hl1_q1",
      "scenario": "Why does Classifier B: f_B(x) = 50*x_1 + 50*x_2 - 100 have the EXACT same perpendicular distance from point (3, 1) as Classifier A: x_1 + x_2 - 2?",
      "options": [
        {
          "label": "A",
          "text": "Because f_B simply scales both weights w and intercept b by 50x, canceling cleanly when divided by ||50*w||_2 -> both equal 2 / sqrt(2) = 1.414!"
        },
        {
          "label": "B",
          "text": "Because Classifier B always sits 50x farther away"
        },
        {
          "label": "C",
          "text": "Because bias -100 removes x_2"
        },
        {
          "label": "D",
          "text": "Because distances ignore weights"
        }
      ],
      "correct": "A",
      "explanation": "Uniform positive scaling (c*w, c*b) leaves zero contour and Euclidean clearance c*f / (c*||w||) 100% invariant."
    },
    {
      "id": "hl1_q2",
      "scenario": "Why should bias intercept b generally be EXCLUDED from L2 weight decay regularization lambda ||w||^2?",
      "options": [
        {
          "label": "A",
          "text": "To save 1 addition operation"
        },
        {
          "label": "B",
          "text": "Penalizing b^2 breaks translation invariance and pulls boundaries falsely toward (0,0) on uncentered data!"
        },
        {
          "label": "C",
          "text": "Biases cannot hold negative values"
        },
        {
          "label": "D",
          "text": "L2 regularization only works on negative intercepts"
        }
      ],
      "correct": "B",
      "explanation": "Regularization controls slope complexity ||w|| (smoothness/margin width), never overall spatial threshold offset b."
    }
  ],
  "teacherNote": "Run `Topic 1 Lab` cleanly verifying: **(1) `50x` Scaled Function gives 100% Identical Classification & Euclidean Distance (`1.4142`)**, AND **(2) Bias-Regularization Failure on `x ~ 1000` Shifted Clouds vs Translation-Invariant Weight-Only L2**!"
};

export default function Topic1() {
  return (
    <HingeLinearTopicShell
      {...topicData}
      labCode={labCode}
      labFileName="linear_decision_function_scaling_lab.py"
      noteText={noteText}
      questions={questions}
    />
  );
}
