import React from "react";
import SvmTopicShell from "../../svm/SvmTopicShell";
import labCode from "./topic10_files/nonlinear_lifting_xor_rings_lab.py?raw";
import noteText from "./topic10_files/topic10_note.txt?raw";
import questions from "./topic10_files/topic10_questions.js";

const topicData = {
  "topicIndex": 10,
  "title": "Nonlinear classification",
  "badgeCategory": "Dimensional Lifting • Curved Decision Boundaries via Phi(x)",
  "heroSummary": "When real clusters curve into **concentric bullseyes, XOR quadrants, spirals, or half-moons**, every straight line stays stuck near `50%` guessing (**High Bias**). **Nonlinear SVM Classification** lifts raw points `x` into a higher-dimensional space `phi(x)` where classes pull apart linearly along a flat hyperplane!",
  "kpis": [
    {
      "label": "Cover's Theorem",
      "value": "High-D -> Separable",
      "sub": "Nonlinear maps turn knots flat"
    },
    {
      "label": "Lifted Space Map",
      "value": "x -> phi(x) in R^D",
      "sub": "D > P (even D = infinity!)"
    },
    {
      "label": "Back Projection",
      "value": "Curved Boundary",
      "sub": "Flat plane in D slices circles in P"
    },
    {
      "label": "Avoid Combinatorics",
      "value": "Kernel Trick K(x,z)",
      "sub": "Zero explicit phi(x) needed!"
    }
  ],
  "whatWhyHowWhen": [
    {
      "tag": "WHAT",
      "heading": "Untangling Curved Clusters by Adding New Spatial Dimensions",
      "body": "Picture red coins piled in a tight circle (`r <= 1`) surrounded by blue coins in a ring (`r >= 2`) flat on a table (`2D`). You cannot slice a straight knife through the table to split them! Lift height coordinate **`z_3 = x_1^2 + x_2^2`**—red floats LOW (`<= 1`), blue floats HIGH (`>= 4`)—now ONE flat horizontal knife slices cleanly between them!",
      "bulletPoints": [
        "**Cover's Theorem (1965)**: nonlinearly transforming points into higher dimensions increases linear separability probability sharply!",
        "A flat plane `w^T phi(x) + b = 0` inside lifted space maps right back to **conics, waves, or blobs** in original 2D space.",
        "Exact same convex max-margin SVM guarantees apply inside lifted space (`zero local minima`!)."
      ]
    },
    {
      "tag": "WHY",
      "heading": "Why Naive Explicit Feature Expansion Blows Up RAM (`O(P^d)`)",
      "body": "Suppose `X` has `1,000` sensor features and you materialize all degree-4 polynomial combinations explicitly: combinatorial count `C(1000 + 4, 4)` explodes past **`41 BILLION` new columns per sample (`~330 GB per row!`)**! Explicit `phi(x)` crashes any workstation immediately—demanding the implicit **Kernel Trick**!",
      "bulletPoints": [
        "Explicit degree `d` features scale combinatorially `O(P^d)`.",
        "Infinite-dimensional Gaussian RBF space (`Taylor series x^k / k!`) CANNOT even be materialized as a finite vector!",
        "Kernel functions compute exact inner products **`<phi(x), phi(z)>`** directly in `O(P)` time without leaving `R^P`!"
      ]
    },
    {
      "tag": "HOW",
      "heading": "Two Paths to Nonlinear SVM: Explicit Lift vs. Kernelized Dual",
      "body": "For **small raw `P` and huge `N`**, build explicit basis **`PolynomialFeatures(2)`** or **`RBFSampler()`** -> run lightning-fast primal `LinearSVC`. For **rich `P` and moderate `N < 50k`**, keep raw `x` intact inside dual **`SVC(kernel='rbf' / 'poly')`**!",
      "bulletPoints": [
        "Always verify Linear baseline FIRST (`high-D linear data doesn't need curved distortion!`).",
        "Scale inputs (`StandardScaler`) rigorously before non-linear kernels (`since ||x - z||^2 and x^T z scale explosively otherwise`).",
        "Plot `train vs validation` error against complexity knobs (`C, gamma, degree`) to block island overfitting."
      ]
    },
    {
      "tag": "WHEN",
      "heading": "Recognizing True Nonlinear Boundaries vs. Overfitting Noise",
      "body": "Switch cleanly to Nonlinear classification only when diagnostic plots (`U-residuals, 2D clusters, CV gap`) confirm that **ANY straight line underfits cleanly (`high train AND val error together`)**.",
      "bulletPoints": [
        "XOR / Checkerboard / Concentric rings / Spirals / Half-Moons -> strictly nonlinear.",
        "Diagonal wedges / Linear threshold combinations / TF-IDF bags -> keep Linear (`much less overfitting!`).",
        "Never skip checking `StandardScaler + LinearSVC` before firing `SVC(rbf)`."
      ]
    }
  ],
  "metaphors": [
    {
      "title": "Slapping the Table Upward (`3rd Dimension Untangles Coins`)",
      "text": "Red inner coins (`lightweight`) and blue outer coins (`heavy`) sit concentric on a flat table (`impossible 2D straight cut`). Vibrate the table by height **`z = r^2`**: inner coins hover `1 inch` up while outer coins soar `4 inches` high—one horizontal pizza slice splits them effortlessly!"
    },
    {
      "title": "Casting Shadows From a Bent Sheet of Paper",
      "text": "Inside `3D` space the hyperplane stays a **completely flat rigid cardboard sheet**, yet where it intersects a curved parabolic bowl, its projected shadow in `2D` looks like an **ellipse**!"
    }
  ],
  "comparisonTable": {
    "title": "Explicit Feature Map (`phi(x)`) vs. Kernel Trick (`K(x, z)`)",
    "headers": [
      "Strategy",
      "Representative Algorithm",
      "Memory per Sample",
      "Handles Infinite Dim (`RBF`)?",
      "Sweet-Spot Dataset Scale"
    ],
    "rows": [
      [
        "Explicit Polynomial Lift",
        "`PolynomialFeatures(d)` + `LinearSVC`",
        "`O(C(P+d, d))` (`blows up`!)",
        "**No** (finite polynomial only)",
        "**Huge `N` (`>100k`), tiny `P` (`<= 20`), low `d` (`<=3`)**"
      ],
      [
        "Dual Kernel Trick",
        "`SVC(kernel='rbf'/'poly')`",
        "**`O(P)` raw + `O(N^2)` Gram**",
        "**YES! Exact infinite Taylor space!**",
        "**Moderate `N` (`<= 50k`), arbitrary rich `P`!**"
      ],
      [
        "Random Fourier Features",
        "`RBFSampler` + `LinearSVC`",
        "`O(D)` (`e.g. D=1000` random cosines)",
        "Approximates RBF cleanly in `O(D)`",
        "**Giant `N` (`> 200k`) needing smooth curved boundaries!**"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Nonlinear Classification",
      "definition": "Learning curved, closed, or disconnected class boundaries beyond single affine hyperplanes.",
      "relevance": "Required for XOR, concentric circles, spirals."
    },
    {
      "term": "Feature Map (`phi(x)`)",
      "definition": "Transformation lifting raw `P`-dim inputs `x` into higher `D`-dim space (`e.g. [x1^2, sqrt(2)x1x2, x2^2]`).",
      "relevance": "Turns curved boundaries linear in R^D."
    },
    {
      "term": "Cover's Theorem",
      "definition": "Complex classification patterns cast into sufficiently high-D non-linear spaces become linearly separable with high probability.",
      "relevance": "Mathematical basis for kernels & deep layers."
    },
    {
      "term": "Concentric Rings Benchmark",
      "definition": "Classic bullseye pattern `{r < 1: +1, r > 2: -1}` impossible for linear lines yet `100%` quadratic/RBF separable.",
      "relevance": "Universal sanity check for non-linear models."
    },
    {
      "term": "XOR Non-Separability",
      "definition": "Opposite diagonal pairs sharing labels `(0,0),(1,1)->-1` vs `(0,1),(1,0)->+1` cleanly split by `x_1 * x_2` interaction!",
      "relevance": "Exposes linear underfitting immediately."
    },
    {
      "term": "Pre-Image Problem",
      "definition": "Attempting to invert an arbitrary point inside RKHS back to exact input space `x` (`not always uniquely possible`).",
      "relevance": "Note flat high-D weight vector lacks direct input x coordinate."
    }
  ],
  "studioMode": "kernel",
  "formulas": [
    {
      "name": "2D Ring Linearization in Explicit 3D Quadratic Map `phi(x)`",
      "equation": "phi(x_1, x_2) = [ x_1^2,  sqrt(2) x_1 x_2,  x_2^2 ]^T    ==>    x_1^2 + x_2^2 <= R^2  turns flat:  z_1 + z_3 - R^2 <= 0",
      "note": "Notice exact inner product `phi(x)^T phi(z) = (x^T z)^2`—only squaring one scalar!"
    },
    {
      "name": "XOR Exact Interactive Linearization",
      "equation": "y_XOR(x_1, x_2) = sign( (x_1 - 0.5) * (x_2 - 0.5) )   (pure bilinear interaction x_1 x_2 term!)",
      "note": "Degree-2 Polynomial Kernel `(x^T z + 1)^2` natively contains `x_1 * x_2`!"
    }
  ],
  "caseStudies": [
    {
      "domain": "Audio Voice Activity & Pitch Formant Clusters",
      "title": "Separating Vowels in 2D Mel-Frequency Clusters via Curvature",
      "detail": "Vowel phoneme pockets form concentric kidney-bean pockets inside Formant `(F1, F2)` space (`linear models clip neighboring vowels`). Quadratic / RBF SVM wraps tight smooth ovals around each vowel pocket.",
      "outcome": "Error rate plunged from `26.4%` (`Linear`) down cleanly to `6.8%` (`RBF`)."
    },
    {
      "domain": "Concentric Anomaly Zone (`Safe Thermal Operating Core`)",
      "title": "Normal CPU Core Centered Inside Extreme Cold & Hot Failure Zone",
      "detail": "Failure triggers both at `-20C` AND `+95C` while normal sits at `[20C..60C]`. Even in 1D (`x`), two intervals `(-inf, 20]` and `[60, +inf)` cannot split with ONE threshold cut—mapping `phi(x) = [x, x^2]` lifts safe range cleanly below an upside-down parabola!",
      "outcome": "`100%` separation achieved via 1-line quadratic expansion `x^2`."
    }
  ],
  "pitfalls": [
    "Reaching blindly for slow RBF Nonlinear SVM BEFORE checking whether `LinearSVC` already solves your data cleanly!",
    "Thinking XOR requires deep 10-layer neural networks (`one single quadratic term x_1 * x_2 inside Polynomial kernel solves XOR 100% cleanly!`).",
    "Forgetting that high-degree nonlinear curves (`high gamma / high deg`) overfit outlier dust rapidly without **`C`** tuning."
  ],
  "bestPractices": [
    "Always inspect 2D PCA/UMAP scatter or residual failures of `LinearSVC` before adding curved kernel complexity.",
    "Benchmark **`PolynomialFeatures(degree=2)` + `LinearSVC`** against **`SVC(kernel='rbf')`** to spot huge-`N` scaling opportunities.",
    "Keep validation curves mandatory across every nonlinear knob (`gamma, degree, C`)."
  ],
  "hintPrompt": "In 1D, `-1` labels sit at `x in {-3, -2, +2, +3}` and `+1` sits in the center `{-0.5, 0, +0.5}` (`Linear model stuck near ~50%`). Write down a single simple feature map `phi(x)` lifting 1D points into 2D (`[x, x^2]`) that separates `+1` and `-1` cleanly with a flat line!",
  "diagnosticQuestions": [
    {
      "id": "svm10_q1",
      "scenario": "Why can a flat plane in lifted space phi(x) produce an ellipse or closed circle when projected back onto raw inputs (x_1, x_2)?",
      "options": [
        {
          "label": "A",
          "text": "Because coordinates like z_1 = x_1^2 and z_2 = x_2^2 satisfy w_1 x_1^2 + w_2 x_2^2 + b = 0, which IS a flat equation in z yet an ellipse in x!"
        },
        {
          "label": "B",
          "text": "SVM randomly shakes the plane edges dynamically"
        },
        {
          "label": "C",
          "text": "Hinge loss turns into sine waves"
        },
        {
          "label": "D",
          "text": "Linear solvers ignore w^T phi(x)"
        }
      ],
      "correct": "A",
      "explanation": "Affine equations linear in squared/cross-product lifted coordinates trace exact quadratic curves back in raw input space."
    },
    {
      "id": "svm10_q2",
      "scenario": "Why does Cover's Theorem encourage lifting non-separable data into higher dimensions carefully alongside margin regularization?",
      "options": [
        {
          "label": "A",
          "text": "Raising dimension decreases feature count cleanly"
        },
        {
          "label": "B",
          "text": "Points become more likely linearly separable in higher dimensions, while max-margin regularization controls overfitting capacity"
        },
        {
          "label": "C",
          "text": "Higher dimension eliminates need for labels"
        },
        {
          "label": "D",
          "text": "Dual Gram matrices shrink when P grows"
        }
      ],
      "correct": "B",
      "explanation": "Cover's theorem gives separability via dimensional lifting, while margin regularization (0.5 ||w||^2) prevents runaway variance."
    }
  ],
  "labFileName": "nonlinear_lifting_xor_rings_lab.py",
  "teacherNote": "Do the **1D `[x, x^2]` trick** right on the board: put `-1` at `x = -2, +2` and `+1` at `x = 0` (`impossible to cut a straight 1D point`). Lift `x -> (x, x^2)` -> `(-2, 4), (0, 0), (+2, 4)` -> flat horizontal line **`x^2 = 2`** separates them instantaneously! Students grasp kernels permanently in 30 seconds."
};

export default function Topic10() {
  return (
    <SvmTopicShell
      {...topicData}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
