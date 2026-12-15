import React from "react";
import PerceptronTopicShell from "../../perceptron/PerceptronTopicShell";
import labCode from "./topic2_files/inputs_and_features_lab.py?raw";
import noteText from "./topic2_files/topic2_note.txt?raw";
import questions from "./topic2_files/topic2_questions.js";

const topicData = {
  "topicIndex": 2,
  "title": "Inputs and features",
  "badgeCategory": "Representation • Feature Vectors x ∈ ℝᵈ, Encoding, Scaling & Homogeneous x₀ = 1",
  "heroSummary": "Inputs (`x = [x_1, x_2, ..., x_d]^T`) encode raw measurements cleanly into numerical **feature vectors**. Because the Perceptron multiplies coordinates directly (`w·x`), **categorical encoding, feature scaling, outlier clipping, and zero-padding** dramatically dictate training stability and convergence speed!",
  "kpis": [
    {
      "label": "Notation",
      "value": "x ∈ ℝᵈ",
      "sub": "Column vector of d features"
    },
    {
      "label": "Augmented Form",
      "value": "[1, x₁, ..., x_d]",
      "sub": "Prepends x₀=1 for bias w₀"
    },
    {
      "label": "Speed Radius R",
      "value": "max ||x_i||₂",
      "sub": "Governs Novikoff (R/γ)² steps!"
    },
    {
      "label": "Prep Rule",
      "value": "Scale & Encode",
      "sub": "Standardize + One-Hot"
    }
  ],
  "whatWhyHowWhen": [
    {
      "tag": "WHAT",
      "heading": "Numerical Inputs vs. Feature Space Geometry",
      "body": "Each training sample occupies one coordinate point `x^(i) in R^d`. Raw attributes (`text category, sensor voltage, age, income`) MUST become finite numeric floats—forming the axes along which the Perceptron's normal vector `w` searches for separation.",
      "bulletPoints": [
        "Binary features (`0/1` or `-1/+1`) represent presence/absence or boolean logic.",
        "Continuous numerical measurements (`height, pixel brightness`) scale dot products.",
        "Augmented vectors prepend `x_0 = 1` so bias simplifies to uniform weight `w_0`."
      ]
    },
    {
      "tag": "WHY",
      "heading": "Why Input Representation Controls Convergence Speed `(R / gamma)^2`",
      "body": "Novikoff's convergence bound says Perceptron mistakes depend squarely on **`R^2 / gamma^2`**, where **`R = max ||x||_2`** is the maximum data radius from the origin! Huge uncentered features blow up `R^2` artificially, multiplying training epochs unnecessarily.",
      "bulletPoints": [
        "Zero-centering & StandardScaler shrink `R` cleanly around origin `(0, 0)`.",
        "Unscaled `100,000`-unit column swamps `1`-unit updates `Δw_j = η * e * x_j`.",
        "Missing `NaN` values immediately poison dot products `w·x -> NaN`."
      ]
    },
    {
      "tag": "HOW",
      "heading": "Preparing Mixed Tabular Features for a Perceptron",
      "body": "1) **Impute** missing values cleanly; 2) **One-hot encode** nominal strings (avoid false ordinal rank `Red=1 < Blue=2 < Green=3`!); 3) **Standardize** continuous axes (`z = (x - mu) / sigma` fit strictly on `X_train`!); 4) **Polynomial / interaction lift** (e.g. adding `x_1 * x_2`) if a linear plane fails `XOR`!",
      "bulletPoints": [
        "Never fit scaler statistics on validation/test folds (`data leakage trap`).",
        "One-hot categories turn arbitrary discrete states into orthogonal linear dimensions.",
        "Adding crafted interaction features like `x_1 * x_2` restores linear separability!"
      ]
    },
    {
      "tag": "WHEN",
      "heading": "When Feature Engineering Turns Non-Separable Data Separable",
      "body": "Famous `XOR` is impossible in 2D `[x_1, x_2]`—YET simply lifting inputs cleanly into 3D `[x_1, x_2, x_1 * x_2]` makes `XOR` **instantly linearly separable** by a single Perceptron! Smart input representation often beats blindly tuning learning rates.",
      "bulletPoints": [
        "Polar transform `(r, θ)` or `x1^2 + x2^2` separates concentric rings cleanly!",
        "Sparse TF-IDF text vectors work well with online linear Perceptrons (`Vowpal Wabbit` style).",
        "Beware collinear duplicates (`x_2 = 2 * x_1`), which split gradient attribution."
      ]
    }
  ],
  "metaphors": [
    {
      "title": "Balanced Microphone Gains Before Mixing",
      "text": "If mic 1 whispers (`0..1`) and mic 2 shouts (`0..100,000`), adding raw tracks forces any tiny gain tweak on mic 2 to blow out the whole mix. Standardization normalizes every mic cleanly!"
    },
    {
      "title": "Folding Flat Paper in 3D (`x1 * x2` Lift)",
      "text": "Opposite corners on flat 2D `XOR` paper can't be sliced by one line—until you lift the `x1*x2 = 1` corner up into the 3rd dimension so a flat cardboard sheet cuts right underneath!"
    }
  ],
  "comparisonTable": {
    "title": "Input Representation Impact on Perceptron Behavior",
    "headers": [
      "Representation Choice",
      "Effect on `w·x + b`",
      "Convergence / Separability Outcome"
    ],
    "rows": [
      [
        "Unscaled (`[0.5, 95000]`)",
        "`Δw_2 = η*e*95000` dwarfs `Δw_1 = η*e*0.5`",
        "Violent oscillation; glacially slow alignment along axis 1"
      ],
      [
        "Standardized (`mean=0, std=1`)",
        "Smaller balanced radius `R`, uniform step magnitudes",
        "Faster Novikoff convergence; clean weight comparison"
      ],
      [
        "One-Hot vs Ordinal Strings",
        "Each category receives an independent clean axis weight",
        "Prevents nonsensical linear ordering (`Cat=1 < Dog=2`)"
      ],
      [
        "Feature Interaction (`x_1 * x_2`)",
        "Embeds quadratic synergy linearly inside `R^3`",
        "Solves `XOR` cleanly with a single linear Perceptron!"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Feature Vector (`x`)",
      "definition": "Ordered numeric column vector representing one sample's measurable attributes.",
      "relevance": "Direct numeric input to neuron."
    },
    {
      "term": "Homogeneous Coordinate (`x_0 = 1`)",
      "definition": "Constant unit entry prepended so bias merges cleanly into `w_0`.",
      "relevance": "Simplifies vector updates."
    },
    {
      "term": "Standardization",
      "definition": "Zero-mean, unit-variance scaling `(x - μ) / σ` computed strictly from training split.",
      "relevance": "Minimizes `R` & balances steps."
    },
    {
      "term": "One-Hot Encoding",
      "definition": "Binary vector representation with single `1` per nominal category.",
      "relevance": "Avoids fake numeric ranking."
    },
    {
      "term": "Feature Radius (`R`)",
      "definition": "Maximum Euclidean norm `max ||x||_2` across all dataset points.",
      "relevance": "Numerator inside `(R/γ)^2` bound."
    },
    {
      "term": "Feature Lift (`φ(x)`)",
      "definition": "Deterministic non-linear transform (e.g., `x_1*x_2`, `r^2`) projecting inputs higher.",
      "relevance": "Makes curved sets linearly separable."
    }
  ],
  "studioMode": "gate",
  "formulas": [
    {
      "name": "Novikoff Bound Dependency on Input Radius R",
      "equation": "Max Mistakes M <= (R / gamma)^2   where R = max_i ||x_i||_2",
      "note": "Shrinking unnecessarily huge offsets (`uncentered data`) directly slashes maximum mistake iterations `M`!"
    },
    {
      "name": "Exact 3D Linear Lift for XOR",
      "equation": "x_lift = [x1, x2, x1*x2]  ==>  z = +1*x1 + 1*x2 - 2*(x1*x2) - 0.5",
      "note": "`(0,0)->-0.5 (0)`, `(0,1)->+0.5 (1)`, `(1,0)->+0.5 (1)`, `(1,1)->+1+1-2-0.5=-0.5 (0)` — 100% XOR Solved!"
    }
  ],
  "caseStudies": [
    {
      "domain": "Solving Parity (`XOR`) via Feature Interaction",
      "title": "Adding `x_3 = x_1 * x_2` Allows Single-Layer Perceptron Convergence",
      "detail": "While 2D `XOR` fails every straight line (`75% max`), lifting to `[x_1, x_2, x_1*x_2]` achieves `100%` training accuracy in < 10 updates.",
      "outcome": "Precursor to SVM Kernel Trick and neural representation learning."
    },
    {
      "domain": "Text Spam Filtering (Bag-of-Words Sparse Binary Features)",
      "title": "Online Perceptron over 50,000 Sparse Word Indicators",
      "detail": "Sparse boolean vectors (`x_j in {0, 1}`) touch only active words during dot product AND mistake updates (`O(nnz)` fast!).",
      "outcome": "Scales linearly with active words per email in milliseconds."
    }
  ],
  "pitfalls": [
    "Feeding raw integer IDs (`CustomerID = 10492`) as continuous numeric features—Perceptron learns meaningless linear ramps on IDs!",
    "Fitting `StandardScaler` on the full dataset BEFORE splitting train/test (`subtle evaluation leakage`).",
    "Forgetting `x_0 = 1` inside augmented arrays (`w_aug · x_aug`), silently zeroing out bias learning!"
  ],
  "bestPractices": [
    "Wrap `SimpleImputer -> StandardScaler / OneHotEncoder` strictly inside a scikit-learn `Pipeline`.",
    "Inspect feature radius `R` vs. centered coordinates—centering high-offset signals (`[1000.1, 1000.9] -> [-0.4, +0.4]`) speeds Perceptron dramatically!",
    "Use interaction features (`PolynomialFeatures(degree=2)`) when domain geometry shows quadratic XOR/ring patterns."
  ],
  "hintPrompt": "Check the XOR Lift formula `(x1 + x2 - 2*x1*x2 - 0.5)` at all 4 corners `(0,0), (0,1), (1,0), (1,1)`! Verify why `z >= 0` matches `[0, 1, 1, 0]` cleanly.",
  "diagnosticQuestions": [
    {
      "id": "perc2_q1",
      "scenario": "You shift all positive & negative training points cleanly by `+[1000, 1000]` without changing separating shape. How does Perceptron training change?",
      "options": [
        {
          "label": "A",
          "text": "Dataset radius `R` explodes ~1000x, drastically inflating Novikoff's convergence steps `(R/γ)^2`"
        },
        {
          "label": "B",
          "text": "Shifting coordinates changes the number of classes"
        },
        {
          "label": "C",
          "text": "Perceptron becomes unable to solve AND gates"
        },
        {
          "label": "D",
          "text": "Training runs identically fast because bias cancels everything instantly"
        }
      ],
      "correct": "A",
      "explanation": "Because `Δw = η e x` scales with raw `x` while `Δb = η e` stays fixed at scale `1`, far-off translations skew step ratios and blow up `R^2`!"
    },
    {
      "id": "perc2_q2",
      "scenario": "Which single derived feature turns 2D `XOR` cleanly separable by ONE straight hyperplane in 3D?",
      "options": [
        {
          "label": "A",
          "text": "`x_3 = x_1 * x_2`"
        },
        {
          "label": "B",
          "text": "`x_3 = x_1 + x_2`"
        },
        {
          "label": "C",
          "text": "`x_3 = 5.0` (constant)"
        },
        {
          "label": "D",
          "text": "`x_3 = 2 * x_1`"
        }
      ],
      "correct": "A",
      "explanation": "Only nonlinear product `x_1 * x_2` lifts `(1, 1)` cleanly out of the plane occupied by `(0, 1)` and `(1, 0)`."
    }
  ],
  "labFileName": "inputs_and_features_lab.py",
  "teacherNote": "Garbage representation -> fragile hyperplane; centered/scaled/engineered features -> effortless convergence! Always show students the `[x1, x2, x1*x2]` XOR miracle alongside `R^2 / γ^2` centering."
};

export default function Topic2() {
  return (
    <PerceptronTopicShell
      {...topicData}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
