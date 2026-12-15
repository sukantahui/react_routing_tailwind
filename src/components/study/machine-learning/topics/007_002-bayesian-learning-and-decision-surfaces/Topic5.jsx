import React from "react";
import BayesianSurfacesTopicShell from "../../bayesian-surfaces/BayesianSurfacesTopicShell";
import labCode from "./topic5_files/decision_surface_discriminants_lab.py?raw";
import noteText from "./topic5_files/topic5_note.txt?raw";
import questions from "./topic5_files/topic5_questions.js";

const topicData = {
  "topicIndex": 5,
  "title": "Decision surfaces",
  "badgeCategory": "Discriminant Geometry • Level Sets g(x) = 0, Log-Odds Contours & Regions",
  "heroSummary": "A **Decision Surface** is the **`(D - 1)`-dimensional geometric boundary inside `R^D` feature space** formed by the zero-contour **`g_i(x) - g_j(x) = 0`** where two competing classes score identical Bayesian risk or posterior probability—partitioning space cleanly into **disjoint Decision Regions `R_k`**!",
  "kpis": [
    {
      "label": "Geometric Dimension",
      "value": "(D - 1) in R^D",
      "sub": "Point in 1D, Line in 2D, Sheet in 3D"
    },
    {
      "label": "Defining Equation",
      "value": "g_i(x) = g_j(x)",
      "sub": "Exact indifference / equal-risk locus"
    },
    {
      "label": "Bayesian Form",
      "value": "P(C_1 | x) = P(C_0 | x)",
      "sub": "Zero Log-Posterior Odds contour!"
    },
    {
      "label": "Monotonic Trick",
      "value": "f(g_k(x)) Preserves",
      "sub": "Invariance under strictly increasing maps"
    }
  ],
  "whatWhyHowWhen": [
    {
      "tag": "WHAT",
      "heading": "Discriminant Functions `g_k(x)` & Partitioning Feature Space Into `R_k`",
      "body": "Every classifier—whether Logistic Regression, LDA, QDA, SVM, Decision Tree, or Neural Network—defines continuous or piecewise **Discriminant Functions `g_1(x), ..., g_K(x)`**. Assigning `x` strictly to **`argmax_k g_k(x)`** carves `R^D` into class territories **`R_k`**, glued together along **Decision Surfaces `g_i(x) = g_j(x)`**!",
      "bulletPoints": [
        "In **1D (`D = 1`)**: Decision surface is a finite set of **threshold points** (`0D`).",
        "In **2D (`D = 2`)**: Decision surface is a **line or curve** (`1D`).",
        "In **D = 784 pixel dimensions (`MNIST`)**: Decision surfaces are intricate **`783`-dimensional hypersurfaces**!"
      ]
    },
    {
      "tag": "WHY",
      "heading": "Why Monotonic Transformations (`ln`, `exp`, Constant Drop) Simplify Boundaries",
      "body": "Because we only care which `g_k(x)` is **largest** (`not its raw numerical height!`), applying any strictly increasing function **`f`** (`like natural log ln()`) to ALL discriminants leaves **the exact Decision Surface 100% unchanged**! Taking `ln(P(x | C_k) P(C_k))` wipes out ugly exponentials inside Gaussians, revealing clean linear or quadratic algebra instantly!",
      "bulletPoints": [
        "Normalizing denominator **`P(x)`** is positive & shared across every `k`—drop it cleanly from **`g_k(x)`**!",
        "Multiplying **`P(x | C_k) P(C_k)`** becomes **`ln p(x | C_k) + ln P(C_k)`** after monotonic log!",
        "On `g(x) = 0`, changing costs (`L_FP != L_FN`) shifts the surface from `ln Odds = 0` strictly to **`ln Odds = ln(L_FP / L_FN)`**!"
      ]
    },
    {
      "tag": "HOW",
      "heading": "Gradient Normal Vector & Signed Margin Topology Around `g(x) = 0`",
      "body": "At any smooth point `x_0` sitting directly on the surface `g(x_0) = 0`, calculus guarantees the **gradient `grad_x g(x_0)` points strictly perpendicular (orthogonal)** to the surface toward increasing **`Class 1`** confidence! Its magnitude **`||grad_x g||`** reveals how steeply probability flips as you cross the boundary.",
      "bulletPoints": [
        "**Orthogonal Gradient**: Tangent moves along the surface satisfy `grad g(x_0)^T dx = 0`.",
        "**Log-Odds Interpretation**: In logistic models `g(x) = ln[P(C_1|x)/P(C_0|x)]`, `g(x) = +-2.2` locates the exact **`90% / 10%`** probability iso-contours!",
        "**Singly Connected vs Disconnected**: Single hyperplane splits into 2 half-spaces; non-linear surfaces can pinch off closed islands!"
      ]
    },
    {
      "tag": "WHEN",
      "heading": "Inspecting Decision Surfaces for Model Debugging, Regularization & Bias",
      "body": "Plotting 2D cross-sections (`slices along top PCA axes or top two features`) of decision surfaces diagnoses model behavior instantaneously: jagged fragmented islands signal **high-variance overfitting**, while rigid straight boundaries cutting right across crescent spirals flag **high-bias underfitting**!",
      "bulletPoints": [
        "Compare **`P(C_1 | x) = 0.5`** boundary alongside **`0.1` and `0.9` margin bands**—not hard `0/1` paint alone!",
        "Watch out for **adversarial proximity**: images far from training data can sit just microns across high-D linear boundaries!",
        "Verify boundary shape matches structural domain physics (`smooth monotonic credit scores vs axis-aligned rules`)."
      ]
    }
  ],
  "metaphors": [
    {
      "title": "Continental Divide Watershed separating Two Oceans on a Mountain Map",
      "text": "Think of **`g_1(x) - g_0(x)`** as elevation difference (`Sea Level = 0`): rain falling on `+elevation` flows straight into Pacific (`Class 1`), rain falling on `-elevation` flows into Atlantic (`Class 0`). The razor-thin ridge crest along **`Elevation = 0`** IS the Decision Surface!"
    },
    {
      "title": "Topographic Contour Lines (`50%`, `90%`, `99%` Confidence Ribbons)",
      "text": "A bare `0/1` class plot hides everything except sea level (`50%`). Adding probability contours **`g(x) = +-1, +-2`** exposes whether your boundary is a **gentle beach** (`broad uncertain region`) or a **vertical cliff** (`instant 0% -> 100% jump`)!"
    }
  ],
  "comparisonTable": {
    "title": "Classifier Families Ranked by Resulting Decision Surface Geometry",
    "headers": [
      "Classifier Architecture",
      "Discriminant `g(x)` Form",
      "Surface Geometry in `R^D`",
      "Primary Inductive Bias"
    ],
    "rows": [
      [
        "**LDA / Logistic / Linear SVM**",
        "`w^T x + b`",
        "Single flat **`(D - 1)`-hyperplane**",
        "Assumes additive feature contributions / equal Sigma"
      ],
      [
        "**QDA / Gaussian Bayes (`Sigma_1 != Sigma_2`)**",
        "`x^T A x + b^T x + c`",
        "Conic sections: **ellipses, hyperbolas, parabolas**",
        "Captures covariance spread differences cleanly"
      ],
      [
        "**Axis-Aligned Decision Tree**",
        "Threshold cascades `x_j <= t`",
        "**Orthogonal hyper-rectangular stair-steps**",
        "Piecewise axis splits; clumsy along diagonals"
      ],
      [
        "**RBF Kernel SVM / RVM / MLP**",
        "`sum alpha_i K(x, x_i) + b`",
        "**Smooth arbitrary curved manifolds & islands**",
        "Local similarity bumps or folded hidden layers"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Discriminant Function g_k(x)",
      "definition": "Scalar scoring function for class k such that input x maps to argmax_k g_k(x).",
      "relevance": "Unifying algebraic language across all classifiers."
    },
    {
      "term": "Decision Boundary / Surface",
      "definition": "Implicit (D - 1)-dimensional hypersurface { x : g_i(x) = g_j(x) } dividing adjacent class territories.",
      "relevance": "Geometric location of ties and maximum uncertainty."
    },
    {
      "term": "Decision Region R_k",
      "definition": "Subset of input space R^D where class k beats every competitor g_k(x) > g_j(x).",
      "relevance": "Exhaustive disjoint partition covering R^D."
    },
    {
      "term": "Monotonic Invariance",
      "definition": "Replacing all g_k(x) with f(g_k(x)) for strictly increasing f leaves decision boundaries unchanged.",
      "relevance": "Lets us simplify Gaussians via ln() cleanly."
    },
    {
      "term": "Surface Normal (grad g)",
      "definition": "Gradient vector orthogonal to level set g(x) = 0 pointing toward positive predictions.",
      "relevance": "Measures local feature sensitivity at the boundary."
    },
    {
      "term": "Log-Posterior Odds",
      "definition": "g(x) = ln[ P(C_1 | x) / P(C_0 | x) ] whose zero contour marks symmetric Bayes boundary.",
      "relevance": "Clean additive separation of Prior Odds + Likelihood Ratio."
    }
  ],
  "studioMode": "surface_explorer",
  "formulas": [
    {
      "name": "Bayesian Log-Discriminant Surface (`Dropping Shared Evidence P(x)`) ",
      "equation": "g_k(x) = ln p(x | C_k) + ln P(C_k)   ==>   Boundary:  g_1(x) - g_0(x) = ln[p(x|C_1)/p(x|C_0)] + ln[P(C_1)/P(C_0)] = ln(L_FP / L_FN)",
      "note": "Notice cleanly how **Likelihood Ratio**, **Prior Odds**, and **Asymmetric Costs** shift the exact same decision locus!"
    },
    {
      "name": "Local Orthogonal Geometry on Any Smooth Boundary `g(x) = 0`",
      "equation": "n_hat(x_0) = grad_x g(x_0) / || grad_x g(x_0) ||_2   (Perpendicular Unit Normal Vector)",
      "note": "Moving `dx` perpendicular along **`n_hat`** flips classification **fastest per unit step**!"
    }
  ],
  "caseStudies": [
    {
      "domain": "Diagnosing Overfitting via 2D Contour Slices",
      "title": "Spotting Fragile Overfit Neural Nets Despite `99.8%` Training Accuracy",
      "detail": "A `1-Nearest-Neighbor` (`or unregularized deep ReLU net`) wraps isolated noisy training points inside tiny closed islands surrounded by opposing territory. Plotting **`P(C_1 | x)` level contours** exposes ragged jagged boundaries immediately even before checking validation scores!",
      "outcome": "Visualizing decision surfaces reveals high-variance overfitting far clearer than scalar loss logs."
    },
    {
      "domain": "Prior-Driven Boundary Translation Without Changing Likelihood Shapes",
      "title": "Watching a Boundary Slide Smoothly as Fraud Base-Rate Doubles",
      "detail": "Suppose fraud feature densities `p(x | Fraud)` and `p(x | Clean)` stay identical, while holiday prevalence doubles **`P(Fraud): 1% -> 2%`**. The log-odds surface shifts purely by exact **`+ln(2) = +0.693`** constant offset—preserving all feature slopes!",
      "outcome": "Separates stable sensor physics cleanly from dynamic business priors."
    }
  ],
  "pitfalls": [
    "Thinking **`g(x) = 0`** has topological dimension `D` (`wrong: removing 1 scalar equality constraint reduces R^D down to (D-1)-dimensional surface!`).",
    "Transforming discriminants with a **non-monotonic function (`like g_k(x)^2`)** (`flips negative scores positive cleanly destroying all boundary regions!`).",
    "Assuming **`P(C_1 | x) = 0.50` always represents `g_1(x) = g_0(x)`** even under asymmetric cost matrices (`under cost skew, boundary sits at P = L_FP / (L_FP + L_FN)!`)."
  ],
  "bestPractices": [
    "Plot **`g(x) = 0` alongside confidence bands (`g = +-2.2`)** whenever auditing binary classifiers in 2D.",
    "Always simplify Bayes discriminants cleanly via **monotone `ln()`** before solving algebraically for boundaries.",
    "Verify surface smoothness (`grad_x g` bounded) across unseen gaps to flag brittle adversarial regions."
  ],
  "hintPrompt": "You have a `3`-feature medical dataset (`Height, Weight, Age` in `R^3`), trained with a quadratic Bayes classifier (`g_1(x) - g_0(x) = 0`). What is the **exact geometric dimension** of the decision surface inside `R^3`, and does replacing `g_k` with `exp(g_k)` move the surface?",
  "diagnosticQuestions": [
    {
      "id": "bs5_q1",
      "scenario": "In a 5-dimensional feature space (R^5), one single scalar equality equation g_1(x) - g_0(x) = 0 defines a geometric decision surface of what dimension?",
      "options": [
        {
          "label": "A",
          "text": "5-dimensional hypercube"
        },
        {
          "label": "B",
          "text": "4-dimensional hypersurface ((D - 1) manifold inside R^5)"
        },
        {
          "label": "C",
          "text": "1-dimensional line segment"
        },
        {
          "label": "D",
          "text": "0-dimensional single dot"
        }
      ],
      "correct": "B",
      "explanation": "Every single continuous scalar equation g(x) = 0 removes 1 degree of freedom, creating a (D - 1)-dimensional hypersurface."
    },
    {
      "id": "bs5_q2",
      "scenario": "Why can Bayes optimal decision surfaces drop the normalizing denominator P(x) safely when writing g_k(x) = P(x | C_k) P(C_k)?",
      "options": [
        {
          "label": "A",
          "text": "Because P(x) is strictly zero along every class boundary"
        },
        {
          "label": "B",
          "text": "Because P(x) > 0 is identical across all K competing classes, leaving argmax_k untouched"
        },
        {
          "label": "C",
          "text": "Because P(x) is always equal to 1.0 everywhere"
        },
        {
          "label": "D",
          "text": "Only when covariances match across classes"
        }
      ],
      "correct": "B",
      "explanation": "Dividing positive numbers by the exact same positive denominator P(x) preserves strict ranking order across all classes."
    }
  ],
  "teacherNote": "Connect algebra straight into geometry here! Our `Topic 5 Lab` evaluates Bayes Log-Discriminants numerically on a `200 x 200` 2D grid, proving **`ln(P*p)` matches raw `Posterior = 0.5` contours identically** AND computes orthogonal gradient normals right on `g(x) = 0`!"
};

export default function Topic5() {
  return (
    <BayesianSurfacesTopicShell
      {...topicData}
      labCode={labCode}
      labFileName="decision_surface_discriminants_lab.py"
      noteText={noteText}
      questions={questions}
    />
  );
}
