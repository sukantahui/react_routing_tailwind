import React from "react";
import HingeLinearTopicShell from "../../hinge-linear/HingeLinearTopicShell";
import labCode from "./topic0_files/linear_classifier_concept_lab.py?raw";
import noteText from "./topic0_files/topic0_note.txt?raw";
import questions from "./topic0_files/topic0_questions.js";

const topicData = {
  "topicIndex": 0,
  "title": "Linear classifier concept",
  "badgeCategory": "Discriminant Separation • Dot-Product Voting, O(D) Speed & High-D Strength",
  "heroSummary": "A **Linear Classifier** separates classes in **`R^D`** using a single weighted dot-product sum **`f(x) = w^T x + b`** (`signed prediction sgn(f(x)) in {-1, +1}`)—serving as the ultra-fast **`O(D)` low-variance foundation** behind **Perceptron, Logistic Regression, Linear SVM, and Neural Output Heads**!",
  "kpis": [
    {
      "label": "Model Family",
      "value": "Parametric (D + 1)",
      "sub": "D feature weights w + 1 bias b"
    },
    {
      "label": "Label Coding",
      "value": "y in {-1, +1}",
      "sub": "Signed convention eases margin math"
    },
    {
      "label": "Inference Cost",
      "value": "O(D) Nanoseconds",
      "sub": "Single dot product, zero trees/loops"
    },
    {
      "label": "VC Capacity",
      "value": "VC Dim = D + 1",
      "sub": "Resists overfitting on sparse text!"
    }
  ],
  "whatWhyHowWhen": [
    {
      "tag": "WHAT",
      "heading": "How Weighted Feature Votes Classify Arbitrary Inputs in One Dot Product",
      "body": "Picture assigning every input feature `x_j` a signed credibility score **`w_j`**: positive weights vote for **`Class +1`**, negative weights vote for **`Class -1`**, and threshold **`b`** sets the baseline hurdle! Summing votes **`f(x) = w_1 x_1 + ... + w_D x_D + b`** immediately labels positive scores `+1` and negative scores `-1`!",
      "bulletPoints": [
        "Signed label algebra **`y in {-1, +1}`** lets correctness reduce neatly to ONE inequality: **`y_i * f(x_i) > 0`**!",
        "Every linear classifier shares **identical geometric hypothesis class**—differing ONLY in loss optimization (`Perceptron vs Logistic vs Hinge`).",
        "Can predict binary labels cleanly OR extend to **`K` classes** via `argmax_k (w_k^T x + b_k)`."
      ]
    },
    {
      "tag": "WHY",
      "heading": "Why Linear Classifiers Dominate Massive High-D Sparse Domains & Baselines",
      "body": "Beginner practitioners often dismiss linear classifiers as 'too simple'—missing why industry deploys **LinearSVM / Logistic (`SGDClassifier`)** across **100,000-D TF-IDF NLP, click-through ad prediction (`millions of one-hot IDs`), and final deep neural network classification layers**! In `D = 50,000`, `D + 1` weights separate documents cleanly in milliseconds while trees and RBF kernels choke on memory/sparsity!",
      "bulletPoints": [
        "**Low Variance (`VC Dimension = D + 1`)**: resists noisy overfitting without deep layers when features are high-D sparse.",
        "**Interpretability**: sorted coefficients `w_j` expose top positive/negative drivers directly (`requires standardized X`!).",
        "**Streaming Compatibility**: trains cleanly via SGD on `100M+` rows fitting inside tiny RAM footprints."
      ]
    },
    {
      "tag": "HOW",
      "heading": "Shared Architecture, Different Objectives: Perceptron vs Logistic vs Hinge SVM",
      "body": "All three train **`(w, b)`** over the exact same linear scoring skeleton `f(x) = w^T x + b`, separated strictly by **how training penalizes points**: **Perceptron** nudges ONLY mistakes (`stops at ANY random zero-error line`); **Logistic Regression** optimizes smooth conditional probabilities (`Log-Loss`) pulling all points gently; **Linear SVM** minimizes **Hinge Loss + L2 norm** to maximize street safety margin!",
      "bulletPoints": [
        "**`y in {0, 1}`** matches Logistic Sigmoid BCE cleanly; **`y in {-1, +1}`** matches Margin & Hinge Loss algebra!",
        "Feature standardization **`(x - mu) / sd`** keeps gradient steps isotropic and L2 regularization fair across units.",
        "Explicit feature interactions (`x_1 * x_2`, `N-grams`, `Random Fourier RBF features`) empower linear classifiers to curve cleanly!"
      ]
    },
    {
      "tag": "WHEN",
      "heading": "When Linear Classifiers Win vs. When Nonlinear Kernels/MLPs Are Mandatory",
      "body": "Start EVERY tabular/NLP classification benchmark with a **regularized Linear Baseline**. Keep linear whenever validation AUC/F1 rivals heavier ensembles (`massive sparse features, fast edge latency SLAs, strict linear audit explainability`); graduate to **Kernel SVM / Trees / Neural Nets** strictly when residual non-linear patterns (`XOR, concentric rings, multi-modal clusters`) defeat linear capacity even after polynomial feature lifts!",
      "bulletPoints": [
        "Never inspect raw `|w_j|` importance across **unscaled heterogeneous units** (`Salary in $` vs `Rooms count`).",
        "Wait: **non-linearly separable in 2D (`circles`)** frequently turns 100% linearly separable after adding 1 engineered `r^2` column!"
      ]
    }
  ],
  "metaphors": [
    {
      "title": "Courtroom Scorecard Weighing Evidence Weights `w_j` Against Hurdle `-b`",
      "text": "Each sensor reading `x_j` casts votes weighted by **`w_j`**. Positive features (`+3.2 * white_blood_cells`) argue `'Sick (+1)'`, protective biomarkers (`-2.5 * hydration`) argue `'Healthy (-1)'`. If the grand tally exceeds the hurdle (`w^T x + b > 0`), verdict flips `+1` instantaneously!"
    },
    {
      "title": "Same Highway Chassis (`w^T x + b`), Three Different Tuning Goals",
      "text": "**Perceptron** stops immediately upon clearing zero crashes (`any thin lane!`). **Logistic** smooths likelihood everywhere (`soft probabilities`). **Hinge SVM** widens concrete guardrails farthest from BOTH sides of traffic (`Max-Margin`)!"
    }
  ],
  "comparisonTable": {
    "title": "Four Linear Classifiers Built Atop `f(x) = w^T x + b`",
    "headers": [
      "Linear Classifier",
      "Target Coding",
      "Training Loss / Objective",
      "Unique Geometric Strength"
    ],
    "rows": [
      [
        "**Perceptron (`1957`)**",
        "`{-1, +1}`",
        "Mistake-driven `y(w^T x + b) <= 0`",
        "Zero hyperparameters; converges iff strictly separable"
      ],
      [
        "**Logistic Regression**",
        "`{0, 1}` or `{-1, +1}`",
        "Log-Loss `ln(1 + exp(-y f))`",
        "Calibrated posterior probabilities (`no margin cutoff`)"
      ],
      [
        "**Linear Hinge `SVM`**",
        "`{-1, +1}`",
        "**`max(0, 1 - y f) + lambda ||w||^2`**",
        "**Maximizes street width (`sparse SVs!`)**"
      ],
      [
        "**Ridge Classifier (`OLS`)**",
        "`{-1, +1}`",
        "Squared Error `(y - f)^2`",
        "Closed-form `(X^T X + lam I)^-1 X^T y`; harmed by far outliers!"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Linear Classifier",
      "definition": "Discriminant predictor classifying instances purely by the sign of affine sum w^T x + b.",
      "relevance": "Fastest scalable supervised baseline in ML."
    },
    {
      "term": "Signed Convention (y in {-1, +1})",
      "definition": "Binary label encoding multiplying naturally with score f(x) so y * f(x) > 0 signals agreement directly.",
      "relevance": "Foundation for margin and hinge loss formulas."
    },
    {
      "term": "VC Dimension (D + 1)",
      "definition": "Maximum points shatterable by hyperplanes in R^D, bounding linear classifier overfitting.",
      "relevance": "Explains strong small-sample & huge-D generalization."
    },
    {
      "term": "Linear Separability",
      "definition": "Existence of weights (w, b) achieving y_i (w^T x_i + b) > 0 strictly on every training sample.",
      "relevance": "Condition splitting separable vs soft-margin problems."
    }
  ],
  "studioMode": "linear_plane",
  "formulas": [
    {
      "name": "Signed Prediction & Single-Product Correctness Condition (`y in {-1, +1}`)",
      "equation": "y_hat = sgn( w^T x + b )     |     Correctly Classified  <==>  y_i * ( w^T x_i + b ) > 0",
      "note": "Notice if `y = -1` and `f(x) = -2.4`, product **`(-1)(-2.4) = +2.4 > 0`** cleanly! If signs disagree, product turns **negative (`error!`)**!"
    },
    {
      "name": "VC Complexity & Inference Speed Bounds",
      "equation": "Train Parameters = D + 1   |   Inference Ops = D multiplies + D adds = O(D)   |   VC Dim(R^D) = D + 1",
      "note": "Unlike Kernel SVM (`O(#SV * D)`), Primal Linear classification stays **`O(D)` even at `N = 10,000,000` rows**!"
    }
  ],
  "caseStudies": [
    {
      "domain": "High-Dimensional Spam & Toxicity (`50,000` Sparse N-Gram Features)",
      "title": "Why Linear Hinge / Logistic Classifiers Beat Deep Trees by +12% F1 & 500x Latency",
      "detail": "On a `200,000`-email TF-IDF sparse matrix (`99.8%` zeros), Random Forests struggle searching greedy single-word splits across `50,000` dimensions. A regularized **`LinearSVC` (`O(nonzeros)` dot products)** sweeps all `200,000` emails cleanly in **`1.8` seconds**, serving predictions in **`0.04 ms` per email**!",
      "outcome": "Linear models rule sparse high-dimensional bag-of-words / hashed-ID benchmarks."
    }
  ],
  "pitfalls": [
    "Assuming **`LinearSVC` or `Perceptron` outputs calibrated probabilities natively** (`raw f(x)` distances aren't normalized probabilities until calibrated via Platt/Isotonic!).",
    "Feeding **`y in {0, 1}`** labels directly into Hinge Loss `max(0, 1 - y * f)` (`0 * f = 0` wipes out the negative class completely! MUST map `{0, 1} -> {-1, +1}`!).",
    "Interpreting raw `|w_j|` magnitudes across **unstandardized feature columns** (`units bias weights falsely`)."
  ],
  "bestPractices": [
    "Always verify **label encoding (`{-1, +1}` vs `{0, 1}`)** explicitly before computing margin `y * f(x)` or hinge `max(0, 1 - y * f)`.",
    "Standardize numeric tabular columns first (`StandardScaler`) for isotropic regularization & meaningful coefficient weights.",
    "Always benchmark a **Regularized Linear Classifier** cleanly before deploying complex kernels or neural towers."
  ],
  "hintPrompt": "Why does Hinge Loss **`max(0, 1 - y * f(x))`** break catastrophically if an engineer forgets to convert binary labels **`y in {0, 1}`** into **`y in {-1, +1}`** first?",
  "diagnosticQuestions": [
    {
      "id": "hl0_q1",
      "scenario": "Under binary label coding y in {-1, +1}, what exact single algebraic inequality verifies whether sample (x_i, y_i) sits on the RIGHT side of f(x) = w^T x + b?",
      "options": [
        {
          "label": "A",
          "text": "f(x_i) > 0 always"
        },
        {
          "label": "B",
          "text": "y_i * f(x_i) > 0 (positive sign agreement!)"
        },
        {
          "label": "C",
          "text": "y_i + f(x_i) == 1"
        },
        {
          "label": "D",
          "text": "||w|| < 1"
        }
      ],
      "correct": "B",
      "explanation": "Both (+1)*(+f) and (-1)*(-f) evaluate strictly > 0 when signs match, and < 0 whenever signs clash."
    },
    {
      "id": "hl0_q2",
      "scenario": "What happens silently if you pass y in {0, 1} labels instead of {-1, +1} into Hinge Loss max(0, 1 - y * f(x))?",
      "options": [
        {
          "label": "A",
          "text": "Negative class y=0 evaluates max(0, 1 - 0) = 1.0 constant gradient-free penalty everywhere, failing to push negative points past 0!"
        },
        {
          "label": "B",
          "text": "It turns Hinge into Logistic Regression cleanly"
        },
        {
          "label": "C",
          "text": "It maximizes Euclidean margin automatically"
        },
        {
          "label": "D",
          "text": "Accuracy doubles"
        }
      ],
      "correct": "A",
      "explanation": "Zero multiplied by f(x) kills derivative df/dw completely on negative instances, preventing learning on class 0."
    }
  ],
  "teacherNote": "Demonstrate the **Signed Label Rule (`y in {-1, +1}` vs `{0, 1}` Hinge Trap)** + **High-D Sparse Efficiency** directly in `Topic 0 Lab` (`linear_classifier_concept_lab.py`), proving `max(0, 1 - 0*f)` freezes negative-class learning cleanly while `y in {-1,+1}` solves `100%` cleanly!"
};

export default function Topic0() {
  return (
    <HingeLinearTopicShell
      {...topicData}
      labCode={labCode}
      labFileName="linear_classifier_concept_lab.py"
      noteText={noteText}
      questions={questions}
    />
  );
}
