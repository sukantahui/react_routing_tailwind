import React from "react";
import BayesianSurfacesTopicShell from "../../bayesian-surfaces/BayesianSurfacesTopicShell";
import labCode from "./topic6_files/linear_surface_lda_geometry_lab.py?raw";
import noteText from "./topic6_files/topic6_note.txt?raw";
import questions from "./topic6_files/topic6_questions.js";

const topicData = {
  "topicIndex": 6,
  "title": "Linear decision surfaces",
  "badgeCategory": "Hyperplane Geometry • Normal Vector w, Signed Margin & Shared-Covariance LDA",
  "heroSummary": "A **Linear Decision Surface** divides feature space cleanly via a flat hyperplane **`w^T x + b = 0`**—whose normal vector **`w`** points orthogonally into Class 1, signed distance measures **`g(x) / ||w||_2`**, and whose exact **Bayesian parent (`LDA`)** arises whenever Gaussian classes share identical covariance **`Sigma_1 = Sigma_2 = Sigma`**!",
  "kpis": [
    {
      "label": "Hyperplane Eq",
      "value": "w^T x + b = 0",
      "sub": "Flat D-1 affine hyperplane"
    },
    {
      "label": "Signed Distance",
      "value": "g(x) / ||w||_2",
      "sub": "Exact Euclidean clearance to surface"
    },
    {
      "label": "Origin Offset",
      "value": "-b / ||w||_2",
      "sub": "Perpendicular distance from (0..0)"
    },
    {
      "label": "Bayes Condition",
      "value": "Sigma_1 == Sigma_2",
      "sub": "Quadratic terms cancel -> Exact LDA!"
    }
  ],
  "whatWhyHowWhen": [
    {
      "tag": "WHAT",
      "heading": "Hyperplane Parameters (`w`, `b`) & Exact Euclidean Distance Formulas",
      "body": "Take any vector `x in R^D`. Decompose `x` relative to its closest projection `x_perp` on **`w^T x + b = 0`** via **`x = x_perp + r * (w / ||w||_2)`**. Plugging straight into `g(x) = w^T x + b` proves `w^T x_perp + b = 0`, leaving **`r = g(x) / ||w||_2`**—meaning **`|w^T x + b| / ||w||_2`** measures exact perpendicular distance to the wall!",
      "bulletPoints": [
        "**Weight vector `w`**: strict **Normal Vector** perpendicular to the surface (`determines tilt/orientation`).",
        "**Bias scalar `b`**: translates the hyperplane along `w` without rotating (`distance from origin = -b / ||w||_2`).",
        "**Half-Spaces**: `w^T x + b > 0` defines `R_1`; `w^T x + b < 0` defines `R_0` (`strictly convex linear partitions`)."
      ]
    },
    {
      "tag": "WHY",
      "heading": "Why Bayes Optimal Surfaces Collapse Strictly to Linear Under Shared Covariance (`LDA`)",
      "body": "In Gaussian class models `N(mu_k, Sigma_k)`, each log discriminant contains **`-0.5 (x - mu_k)^T Sigma_k^-1 (x - mu_k)`**. When **`Sigma_1 = Sigma_2 = Sigma`**, expanding `x^T Sigma^-1 x` leaves identical quadratic terms in BOTH classes—canceling cleanly in **`g_1(x) - g_0(x)`** and leaving exact **`w = Sigma^-1 (mu_1 - mu_0)`** linear boundary!",
      "bulletPoints": [
        "Only **shared covariance (`Sigma_1 = Sigma_2`)** triggers exact linear cancellation (`if Sigma = sigma^2 I, reduces straight to perpendicular bisector!`).",
        "Notice **`Sigma^-1 (mu_1 - mu_0)`**: tilted correlated noise twists `w` away from raw Euclidean `(mu_1 - mu_0)` (`Mahalanobis whitening`!).",
        "Changing Prior ratio `P(C_1)/P(C_0)` alters **ONLY `b` (`parallel translation`)**, never `w`!"
      ]
    },
    {
      "tag": "HOW",
      "heading": "Comparing Parametric `w` Estimators That Share Linear Geometry",
      "body": "Remarkably, **LDA (`Gaussian generative`), Logistic Regression (`conditional MLE`), Linear SVM (`maximum margin`), and Perceptron (`mistake-driven`)** ALL output the identical algebraic boundary **`w^T x + b = 0`**—differing solely in how noisy boundary points pull orientation **`w`** and confidence steepness **`||w||`**!",
      "bulletPoints": [
        "**Minimum Euclidean Classifier (`Sigma = I`)**: connects centroids orthogonally right at midpoint (`(mu_1 + mu_0)/2`).",
        "**Linear Discriminant Analysis (`LDA`)**: efficient when Gaussian assumptions hold; uses full variance structure.",
        "**Logistic Regression**: safe when Gaussian assumption fails (`e.g., bimodal or skewed tails within one class`)."
      ]
    },
    {
      "tag": "WHEN",
      "heading": "Strengths, Blind Spots & Expressivity Ceilings of Linear Surfaces",
      "body": "Always benchmark a **Linear Decision Surface (`Logistic / RidgeClassifier / LDA`)** first! With only `D + 1` free parameters, it resists severe small-sample overfitting, evaluates dot products in nanoseconds (`O(D)`), and exposes human-interpretable weights `w_j`. Switch to non-linear models ONLY when residual patterns (`XOR`, rings, nested pockets) fail linearly!",
      "bulletPoints": [
        "Perfect baseline on **TF-IDF text vectors (`D = 50,000+` sparse features)** where higher-D linearly separates topics cleanly.",
        "Mathematically **CANNOT solve XOR**, concentric bullseyes, or `sin(x)` waves cleanly without lifting features first (`phi(x)`).",
        "Wait: **Two linearly inseparable 2D classes** often become 100% linearly separable after lifting into 3D/polynomial coordinates!"
      ]
    }
  ],
  "metaphors": [
    {
      "title": "Stretched Tight Laser Sheet Slicing Straight Through a 3D Cloud",
      "text": "A linear classifier tries to separate red and blue stars inside a room using **strictly ONE flat pane of glass (`w^T x + b = 0`)**. You can tilt the glass (`adjust w`) and slide it forward/back (`adjust b`), yet **never bend or curve the glass**!"
    },
    {
      "title": "Scale-Free Orientation vs. Volume Dial (`2w^T x + 2b = 0`)",
      "text": "Doubling both `w` and `b` leaves the exact flat pane of glass frozen in space (`w^T x + b = 0` identically!). What DOES double is the **steepness of sigmoid probability** as points step across the pane!"
    }
  ],
  "comparisonTable": {
    "title": "Four Famous Linear Decision Surface Classifiers Compared",
    "headers": [
      "Linear Classifier",
      "Objective / Derivation",
      "Normal `w` Formula / Driver",
      "Sensitivity & Strength"
    ],
    "rows": [
      [
        "**Bayes `LDA` (`Equal Sigma`)**",
        "Generative Bayes (`Gaussian priors`)",
        "`w = Sigma^-1 (mu_1 - mu_0)`",
        "Highest data efficiency when Gaussian clusters share covariance"
      ],
      [
        "**Minimum Euclidean Distance**",
        "Isotropic LDA (`Sigma = sigma^2 I`)",
        "`w = mu_1 - mu_0`",
        "Fast centroid midpoint bisector; breaks on stretched skewed ellipses"
      ],
      [
        "**Logistic Regression**",
        "Discriminative Conditional Log-Likelihood",
        "Gradient / IRLS over all posterior odds",
        "Ignores non-Gaussian cluster shapes; calibrated probabilities"
      ],
      [
        "**Linear Hard/Soft `SVM`**",
        "Max Euclidean margin `2 / ||w||_2`",
        "Span of boundary Support Vectors only",
        "Immune to far well-classified points; ignores dense cluster centers"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Hyperplane (w^T x + b = 0)",
      "definition": "Flat (D - 1)-dimensional affine subspace dividing R^D cleanly into two convex half-spaces.",
      "relevance": "Geometric backbone of linear models and deep network layers."
    },
    {
      "term": "Normal Vector (w)",
      "definition": "Coefficient weight vector orthogonal to w^T x + b = 0 pointing toward positive predictions.",
      "relevance": "Encodes exact feature weight direction and sensitivity."
    },
    {
      "term": "Signed Distance (g(x) / ||w||_2)",
      "definition": "Exact perpendicular Euclidean displacement of point x from the linear decision wall.",
      "relevance": "Defines classification margin and geometric confidence."
    },
    {
      "term": "Linear Discriminant Analysis (LDA)",
      "definition": "Generative Bayes classifier assuming Gaussian classes share common covariance matrix Sigma.",
      "relevance": "Exact probabilistic derivation where quadratic boundaries simplify to linear."
    },
    {
      "term": "Linear Separability",
      "definition": "Existence of at least one hyperplane partitioning training classes with zero errors.",
      "relevance": "Prerequisite for Perceptron convergence and zero-hinge SVM."
    },
    {
      "term": "Bias Intercept Translation (-b / ||w||_2)",
      "definition": "Signed perpendicular distance shifting the decision hyperplane away from coordinate origin.",
      "relevance": "Absorbs class prior odds ln(P(C_1)/P(C_0)) and cost asymmetry."
    }
  ],
  "studioMode": "surface_explorer",
  "formulas": [
    {
      "name": "Exact Euclidean Distance of Point `x` to Hyperplane `w^T x + b = 0`",
      "equation": "d(x, H) = | w^T x + b | / ||w||_2     |     Distance from Origin (0) = |b| / ||w||_2",
      "note": "Signed clearance `r = (w^T x + b) / ||w||_2` tells you BOTH **which side** (`sign`) AND **how far away** (`meters/units`)!"
    },
    {
      "name": "Bayes `LDA` Weight Vector & Bias Intercept (`Sigma_1 = Sigma_2 = Sigma`)",
      "equation": "w = Sigma^-1 (mu_1 - mu_0)   |   b = -0.5 mu_1^T Sigma^-1 mu_1 + 0.5 mu_0^T Sigma^-1 mu_0 + ln[ P(C_1) / P(C_0) ]",
      "note": "Notice quadratic `x^T Sigma^-1 x` terms cancel completely when covariances match—yielding exact linear `w^T x + b = 0`!"
    }
  ],
  "caseStudies": [
    {
      "domain": "Mahalanobis Tilt in Credit Default (`Why Raw Centroids Lose to LDA`)",
      "title": "Stretched Diagonal Income/Debt Clusters Break Perpendicular Midpoints",
      "detail": "Suppose `Income` and `Debt` correlate strongly (`r = +0.85`) inside BOTH Safe and Risky groups (`identical tilted covariance Sigma`). Connecting group centroids directly creates a wrong diagonal cut slicing into safe borrowers! Inverting **`Sigma^-1 (mu_1 - mu_0)`** tilts the line strictly parallel along the shared corridor—cutting classification error by half!",
      "outcome": "Proves why LDA outperforms Minimum Euclidean Distance on correlated features."
    },
    {
      "domain": "Intercept (`b`) Shift Under Prior Imbalance & Cost Skew",
      "title": "Keeping Weights `w` Frozen While Sliding Hyperplane Parallel",
      "detail": "Deploying a linear screening hyperplane `2x_1 - 3x_2 + 6 = 0` at a new clinic where disease prevalence triples simply adds **`+ln(3) = +1.099`** onto `b` (`2x_1 - 3x_2 + 7.099 = 0`). The hyperplane stays cleanly parallel (`||w|| = sqrt(13) unchanged`), translating `1.099 / sqrt(13) = 0.305` Euclidean units toward `C_0`!",
      "outcome": "Instant closed-form parallel boundary recalibration without retraining."
    }
  ],
  "pitfalls": [
    "Thinking **`w^T x + b` itself equals Euclidean distance** (`wrong unless ||w||_2 = 1`! You MUST divide by `||w||_2`!).",
    "Assuming **negative/positive bias `b` directly fixes which side the origin lies on** (`depends on sign of g(0) = b`: if `b > 0`, origin `(0..0)` sits inside Class `+` territory!).",
    "Using **Minimum Euclidean Midpoint (`(mu_1 + mu_0)/2`)** when feature scales differ (`e.g. Age in decades vs Salary in rupees` without dividing by `Sigma`!)."
  ],
  "bestPractices": [
    "Always compute **unit-normalized margin `(w^T x + b) / ||w||_2`** before comparing clearances across two linear classifiers.",
    "Benchmark **LDA / Logistic Regression** first cleanly on every tabular task to measure linear baseline ceiling.",
    "Check **covariance alignment across classes (`Sigma_1 ≈ Sigma_2`)** before locking strictly into LDA over QDA."
  ],
  "hintPrompt": "Given hyperplane **`3 x_1 - 4 x_2 - 10 = 0`**, find: `(1)` normal vector `w`, `(2)` perpendicular distance from the origin `(0, 0)`, and `(3)` exact signed clearance of test point **`x = (6, 1)`**!",
  "diagnosticQuestions": [
    {
      "id": "bs6_q1",
      "scenario": "Under Gaussian Bayes classification N(mu_k, Sigma_k), what exact mathematical condition guarantees the decision boundary simplifies strictly to a linear hyperplane?",
      "options": [
        {
          "label": "A",
          "text": "Class means match identically (mu_1 == mu_0)"
        },
        {
          "label": "B",
          "text": "Both classes share identical covariance matrices (Sigma_1 == Sigma_2), canceling quadratic terms cleanly"
        },
        {
          "label": "C",
          "text": "Class priors sum to strictly less than 1.0"
        },
        {
          "label": "D",
          "text": "Dataset contains zero outliers"
        }
      ],
      "correct": "B",
      "explanation": "Equality Sigma_1 = Sigma_2 guarantees -0.5 x^T Sigma_1^-1 x and +0.5 x^T Sigma_2^-1 x cancel identically in g_1(x) - g_0(x)."
    },
    {
      "id": "bs6_q2",
      "scenario": "For hyperplane 3x_1 - 4x_2 - 10 = 0, what is the signed Euclidean distance of point x = (6, 1) from the surface?",
      "options": [
        {
          "label": "A",
          "text": "+4.0 units (since 3*6 - 4*1 - 10 = +4 and ||w||_2 = 5 -> +4/5 = +0.8)"
        },
        {
          "label": "B",
          "text": "+0.80 units directly into Class +1 side (g(6,1) = +4 divided by norm ||[3,-4]||_2 = 5)"
        },
        {
          "label": "C",
          "text": "-2.00 units into Class 0 side"
        },
        {
          "label": "D",
          "text": "+4.00 / 25 = +0.16 units"
        }
      ],
      "correct": "B",
      "explanation": "g(6,1) = 18 - 4 - 10 = +4, and ||w||_2 = sqrt(3^2 + (-4)^2) = 5, yielding exact signed distance +4 / 5 = +0.80."
    }
  ],
  "teacherNote": "Connect geometry + Bayes seamlessly here! In `Topic 6 Lab`, generate two **correlated shared-covariance 2D Gaussian clusters (`Sigma_1 = Sigma_2 = Sigma`)** and verify numerically that **exact Bayes Optimal Contour matches LDA linear hyperplane `w = Sigma^-1 (mu_1 - mu_0)` to `100%` agreement** AND beats naive Euclidean centroid midpoint cleanly!"
};

export default function Topic6() {
  return (
    <BayesianSurfacesTopicShell
      {...topicData}
      labCode={labCode}
      labFileName="linear_surface_lda_geometry_lab.py"
      noteText={noteText}
      questions={questions}
    />
  );
}
