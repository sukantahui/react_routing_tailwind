import React from "react";
import BayesianSurfacesTopicShell from "../../bayesian-surfaces/BayesianSurfacesTopicShell";
import labCode from "./topic7_files/nonlinear_qda_and_cover_lift_lab.py?raw";
import noteText from "./topic7_files/topic7_note.txt?raw";
import questions from "./topic7_files/topic7_questions.js";

const topicData = {
  "topicIndex": 7,
  "title": "Nonlinear decision surfaces",
  "badgeCategory": "Curved Manifolds • QDA Conics, Kernel Feature Maps & Deep Folded Boundaries",
  "heroSummary": "When real classes wrap in concentric rings, XOR pockets, or differing covariance ellipsoids (`Sigma_1 != Sigma_2`), **Nonlinear Decision Surfaces** curve, bend, or pinch off closed territories—powered by **Bayes QDA (`x^T A x + b^T x + c = 0`)**, **Kernel / Polynomial lifts `phi(x)`**, and **Multi-Layer Neural Compositions**!",
  "kpis": [
    {
      "label": "QDA Condition",
      "value": "Sigma_1 != Sigma_2",
      "sub": "Quadratic difference matrix A survives!"
    },
    {
      "label": "Conic Shapes",
      "value": "Ellipse / Parabola / Hyperbola",
      "sub": "Depends on eigenvalues of Sigma_0^-1 - Sigma_1^-1"
    },
    {
      "label": "Kernel Principle",
      "value": "Linear in phi(x)",
      "sub": "Curved in original raw space x!"
    },
    {
      "label": "Capacity Tradeoff",
      "value": "Lower Bias / Higher Var",
      "sub": "Needs regularization & N to stay smooth"
    }
  ],
  "whatWhyHowWhen": [
    {
      "tag": "WHAT",
      "heading": "Three Canonical Mechanisms Producing Nonlinear Decision Boundaries",
      "body": "Nonlinear boundaries arise cleanly from three fundamental mathematical mechanisms across Machine Learning: **(1) Unequal Bayesian Covariances (`QDA`)** yielding quadratic conics, **(2) Basis / Kernel Feature Mapping (`phi(x)`)** drawing hyperplanes inside curved feature expansions, and **(3) Multi-Layer Compositions (`ReLU / Tanh / k-NN`)** gluing piecewise segments or local similarity shells!",
      "bulletPoints": [
        "**Generative Bayes QDA**: computes `g_k(x) = -0.5 x^T Sigma_k^-1 x + ... - 0.5 ln|Sigma_k|`, preserving exact `x^T A x` curves!",
        "**Basis / Kernel RBF (`SVM / RVM`)**: overlays circular similarity bells centered at support/relevance anchors.",
        "**Neural Networks & Trees**: fold hyperplanes sequentially (`deep nets`) or intersect hyper-rectangles (`GBDT / RF`)."
      ]
    },
    {
      "tag": "WHY",
      "heading": "Geometry of QDA Conics: Why Tight Clusters Close Into Bounded Ellipses",
      "body": "Inspect **`A = 0.5 (Sigma_0^-1 - Sigma_1^-1)`** in QDA's quadratic equation **`x^T A x + b^T x + c = 0`**: when Class 1 sits tightly clustered inside wide noisy Class 0 (`Sigma_1 << Sigma_0`), precision difference `Sigma_1^-1 - Sigma_0^-1` stays **Positive Definite**—bending the Bayes optimal surface into a **closed bounded Ellipse/Sphere** wrapping strictly around `Class 1`!",
      "bulletPoints": [
        "**Same-sign eigenvalues of `A` (`Positive/Negative Definite`)**: **Closed Ellipse / Circle** (e.g. outlier/anomaly zone!).",
        "**Opposite-sign eigenvalues of `A` (`Indefinite`)**: **Open Hyperbola / Saddle** splitting space smoothly into hyperbolic sheets.",
        "**Zero eigenvalue (`rank-1 difference`)**: **Parabola** curving cleanly around one axis."
      ]
    },
    {
      "tag": "HOW",
      "heading": "Cover's Theorem: Lifting Nonlinear 2D Data Until Flat Hyperplanes Succeed",
      "body": "Thomas Cover proved a stunning principle: patterns tangled nonlinearly in low dimension (`like concentric circles r^2 < 1 vs r^2 > 1`) become **exponentially more likely to be linearly separable when mapped nonlinearly into higher dimensions** `phi(x) = (x_1, x_2, x_1^2 + x_2^2)`—where linear **`w^T phi(x) + b = 0`** slices `z_3 = x_1^2 + x_2^2` flat horizontally, projecting back to 2D as an exact **Circle**!",
      "bulletPoints": [
        "**Explicit Polynomial Map**: `phi(x) = [x_1, x_2, x_1^2, x_1 x_2, x_2^2]` learns ANY quadratic conic via ordinary Logistic Regression!",
        "**Implicit Kernel Trick (`Module 006_006 / 006_007`)**: RBF `K(x, x_i)` reaches infinite-D curved capacity without storing huge `phi(x)`!",
        "**Deep Networks (`Segment 7`)**: learn `phi(x)` directly end-to-end instead of hand-coding polynomials!"
      ]
    },
    {
      "tag": "WHEN",
      "heading": "Navigating Nonlinear Flex vs. Variance Blowup Safely",
      "body": "Reach for **QDA** when `D` is compact (`D <= 30`) and covariance shapes genuinely differ (`remember QDA estimates D(D+1)/2 covariance params per class!`). Reach for **RBF / MLP / Tree ensembles** on twisted clusters (`moons, images, tabular interactions`), protected cleanly by **regularization (`C, gamma, L2, dropout`)** + validation curves to stop fragmented boundary memorization!",
      "bulletPoints": [
        "**Shrinkage QDA (`Regularized Discriminant Analysis`)** interpolates smoothly between LDA and QDA when `N` isn't huge.",
        "Watch out for **`k = 1` Nearest Neighbor / large-gamma RBF** slicing Swiss-cheese island artifacts over single stray noisy labels!",
        "Always verify **linear vs quadratic vs RBF validation improvement** before deploying heavy nonlinear machinery."
      ]
    }
  ],
  "metaphors": [
    {
      "title": "Bubble-Wrapped Safety Zone (`Closed Elliptical Bayes Island`)",
      "text": "When manufacturing defects (`wide variance Sigma_0`) scatter everywhere outside tight `'healthy engine spec'` limits (`tight Sigma_1`), linear planes fail completely—only a **closed QDA egg/ellipse** wrapping tightly around spec centers correctly approves inside and alarms anywhere outside!"
    },
    {
      "title": "Pulling Concentric Circles Up Into 3D Like a Tent (`Cover's Theorem Lift`)",
      "text": "Draw an inner ring (`red`) inside an outer donut (`blue`) flat on paper (`cannot cut with straight scissors!`). Push the center upward like a circus tent along **`z = x_1^2 + x_2^2`**, then slice horizontally with ONE flat sheet—returning cleanly back down onto paper as an **exact curved circle**!"
    }
  ],
  "comparisonTable": {
    "title": "Covariance & Structural Origins of Nonlinear Decision Surfaces",
    "headers": [
      "Nonlinear Surface Source",
      "Mathematical Form",
      "Parameter Count Scaling",
      "Risk / Failure Mode"
    ],
    "rows": [
      [
        "**Bayesian `QDA`**",
        "`x^T A x + b^T x + c = 0`",
        "`O(K * D^2 / 2)`",
        "Blows up (`singular Sigma_k`) if `N_k <= D` without shrinkage"
      ],
      [
        "**Quadratic Feature Lift `phi(x)`**",
        "Linear `w^T phi(x) + b = 0`",
        "`O(D^2)` weights (`no N^3 kernel!`) ",
        "Lacks local tiny bumps unless degree >= 4"
      ],
      [
        "**RBF Gaussian Kernel (`SVM/RVM`)**",
        "`sum alpha_i exp(-gamma ||x - x_i||^2)`",
        "Anchor Vectors (`SVs / RVs`)",
        "Tiny bandwidth (`gamma` huge) creates overfit bubble dots"
      ],
      [
        "**Multi-Layer ReLU Network**",
        "Piecewise linear hyperplane folds",
        "`sum L_i L_{i+1}` weights",
        "Needs careful init & regularization on small tabular `N`"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Quadratic Discriminant Analysis (QDA)",
      "definition": "Gaussian Bayes classifier fitting distinct covariance Sigma_k per class, generating quadratic conic surfaces.",
      "relevance": "Optimal Bayes boundary under unequal class spreads."
    },
    {
      "term": "Conic Sections",
      "definition": "Planar quadratic curves (circles, ellipses, parabolas, hyperbolas) produced by x^T A x + b^T x + c = 0.",
      "relevance": "Complete classification of 2nd-order Gaussian Bayes boundaries."
    },
    {
      "term": "Cover's Theorem",
      "definition": "Complex nonlinear patterns become far easier to separate linearly when embedded into higher-dimensional feature spaces.",
      "relevance": "Mathematical foundation behind polynomial lifts, kernels, and wide MLPs."
    },
    {
      "term": "Eigenvalues of Difference Precision (A)",
      "definition": "Signs of eigenvalues of Sigma_0^-1 - Sigma_1^-1 dictating bounded ellipse (same sign) vs saddle hyperbola (mixed signs).",
      "relevance": "Predicts global closed vs open boundary topology instantaneously."
    },
    {
      "term": "Piecewise-Linear Polytope",
      "definition": "Zig-zag / polygonal curved boundary built by composing ReLU linear folds.",
      "relevance": "Explains how deep nets curve smoothly using many linear cuts."
    },
    {
      "term": "Regularized Discriminant Analysis (RDA)",
      "definition": "Blending individual class Sigma_k toward pooled LDA covariance to stabilize small-N QDA.",
      "relevance": "Fixes covariance matrix singularity safely."
    }
  ],
  "studioMode": "surface_explorer",
  "formulas": [
    {
      "name": "Full Bayesian `QDA` Discriminant (`Unequal Sigma_k` -> Quadratic Term Survives!)",
      "equation": "g_k(x) = -0.5 (x - mu_k)^T Sigma_k^-1 (x - mu_k) - 0.5 ln|Sigma_k| + ln P(C_k)",
      "note": "Remember **`-0.5 ln|Sigma_k|`**! Wider Gaussians spread probability thinner across space, shifting peaks downward!"
    },
    {
      "name": "Cover's Circle Lift (`Flat Hyperplane -> Closed Circle Boundary`)",
      "equation": "phi(x_1, x_2) = [x_1, x_2, x_1^2 + x_2^2]   |   Hyperplane  0*z_1 + 0*z_2 - z_3 + R^2 = 0  ==>  x_1^2 + x_2^2 = R^2",
      "note": "One flat plane in `R^3` draws an **exact nonlinear circle** of radius `R` back down in `(x_1, x_2)`!"
    }
  ],
  "caseStudies": [
    {
      "domain": "Concentric Manufacturing Spec (`Healthy Bullseye Inside Wide Fault Ring`)",
      "title": "Why Tight `Sigma_1 = 0.25 I` Inside Broad `Sigma_0 = 2.0 I` Creates Exact Bayes Circle",
      "detail": "Sensors cluster tightly around `(0, 0)` during normal operation (`variance 0.25`) while erratic faults spray outward (`variance 2.0`) sharing the exact same centroid **`mu_1 = mu_0 = (0, 0)`**! Any linear classifier scores **`50%` coin-flip failure** (`difference mu_1 - mu_0 = 0`!). QDA immediately draws the exact Bayes optimal circular boundary **`x_1^2 + x_2^2 = R^2`**, hitting `95%+` accuracy effortlessly!",
      "outcome": "Classic proof of QDA solving concentric same-mean classes where LDA scores zero signal."
    },
    {
      "domain": "XOR via Explicit Degree-2 Interaction (`phi(x) = [x_1, x_2, x_1 x_2]`)",
      "title": "Fixing Single-Layer Perceptron Impossibility With One Single Product Feature",
      "detail": "Corners `(-1, -1), (+1, +1)` vs `(-1, +1), (+1, -1)` share zero linear split in `(x_1, x_2)`. Adding `z_3 = x_1 * x_2` lifts corners to `+1` vs `-1`, letting linear boundary `z_3 = 0` slice `100%` cleanly (`mapping back to x_1 * x_2 = 0` cross curves!).",
      "outcome": "Illustrates Cover's Theorem directly with zero deep machinery."
    }
  ],
  "pitfalls": [
    "Omitting the **`-0.5 ln|Sigma_k|` determinant term** when implementing QDA by hand (`wrongly shifts closed ellipse boundaries toward narrow variance clusters!`).",
    "Running raw unregularized QDA when a class only holds `N_k <= D` samples (`Sigma_k` lacks full rank, exploding **`Sigma_k^-1` with LinAlgError!**`).",
    "Confusing **nonlinear feature separation (`XOR / circles`)** with messy label noise—never blindly throw high-degree polynomials onto overlapping noisy blobs!"
  ],
  "bestPractices": [
    "Always inspect **covariance difference `Sigma_1 != Sigma_2`** or plot `x_1^2, x_1 x_2` features before choosing complex RBF/DNN stacks.",
    "Stabilize QDA with tiny shrinkage **`(1 - a) Sigma_k + a Sigma_pooled + eps I`** on limited datasets.",
    "Use **Cover's lift `phi(x)`** deliberately whenever domain physics knows circular/interaction geometry (`e.g. radius r^2`)."
  ],
  "hintPrompt": "Suppose Class `1` (`Normal`) is centered at `(0, 0)` with **`Sigma_1 = 0.3 I`** and Class `0` (`Defect`) is ALSO centered at **`(0, 0)`** with **`Sigma_0 = 2.5 I`**. What happens to **LDA `w = Sigma^-1 (mu_1 - mu_0)`**, and what exact **2D geometric curve** does **QDA** trace?",
  "diagnosticQuestions": [
    {
      "id": "bs7_q1",
      "scenario": "If two Gaussian classes share the exact same mean (mu_1 = mu_0 = [0, 0]) but unequal isotropic variances (Sigma_1 = 0.25 I, Sigma_0 = 2.0 I), how do LDA and QDA behave?",
      "options": [
        {
          "label": "A",
          "text": "LDA computes w = 0 and collapses; QDA recovers the exact optimal circular closed decision boundary"
        },
        {
          "label": "B",
          "text": "Both LDA and QDA achieve identical accuracy cleanly"
        },
        {
          "label": "C",
          "text": "QDA creates a straight vertical line separating x_1 > 0"
        },
        {
          "label": "D",
          "text": "QDA requires k-NN to break zero mean ties"
        }
      ],
      "correct": "A",
      "explanation": "Because mu_1 - mu_0 = 0, LDA loses all signal, while QDA's variance difference forms an optimal concentric circle around the tight class."
    },
    {
      "id": "bs7_q2",
      "scenario": "Why does omitting -0.5 ln|Sigma_k| corrupt QDA boundaries even when Sigma_k^-1 terms are right?",
      "options": [
        {
          "label": "A",
          "text": "It forces all covariances strictly diagonal"
        },
        {
          "label": "B",
          "text": "Gaussian normalization volume sqrt(|2 pi Sigma_k|) differs across unequal spreads; omitting log|Sigma_k| breaks calibrated Bayes ratios"
        },
        {
          "label": "C",
          "text": "Eigenvalues flip purely imaginary"
        },
        {
          "label": "D",
          "text": "It turns ellipses into straight lines automatically"
        }
      ],
      "correct": "B",
      "explanation": "Tight distributions concentrate density higher at the center by factor 1/sqrt(|Sigma_k|); -0.5 ln|Sigma_k| encodes that exact Bayes peak normalization."
    }
  ],
  "teacherNote": "Show **Same-Mean Concentric Bullseye failure of LDA (`~50%`) vs QDA Bayes Optimal Closed Ellipse (`~93%`)**, AND demonstrate **Cover's Theorem 3D Lift (`Linear Logistic in [x1, x2, x1^2+x2^2]`)** solving a circular ring `>98%` cleanly in `Topic 7 Lab`!"
};

export default function Topic7() {
  return (
    <BayesianSurfacesTopicShell
      {...topicData}
      labCode={labCode}
      labFileName="nonlinear_qda_and_cover_lift_lab.py"
      noteText={noteText}
      questions={questions}
    />
  );
}
