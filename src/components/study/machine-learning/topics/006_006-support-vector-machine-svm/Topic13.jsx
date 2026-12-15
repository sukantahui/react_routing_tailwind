import React from "react";
import SvmTopicShell from "../../svm/SvmTopicShell";
import labCode from "./topic13_files/polynomial_kernel_homogeneous_vs_inhom_lab.py?raw";
import noteText from "./topic13_files/topic13_note.txt?raw";
import questions from "./topic13_files/topic13_questions.js";

const topicData = {
  "topicIndex": 13,
  "title": "Polynomial kernel",
  "badgeCategory": "Curved Interactions • K(x, z) = (gamma x^T z + r)^d",
  "heroSummary": "The **Polynomial Kernel `K(x, z) = (gamma x^T z + r)^d`** implicitly compares all monomial combinations (`x_i^a * x_j^b`) up to total degree **`d`** in `O(P)` operations—capturing quadratic rings, XOR interactions (`r > 0`), and global polynomial curves without blowing up memory!",
  "kpis": [
    {
      "label": "Kernel Formula",
      "value": "(γ x^T z + r)^d",
      "sub": "Inhomogeneous poly up to deg d"
    },
    {
      "label": "Homogeneous (`r = 0`)",
      "value": "(γ x^T z)^d",
      "sub": "Strictly degree-d terms ONLY"
    },
    {
      "label": "Inhomogeneous (`r > 0`)",
      "value": "1 + lower + deg-d",
      "sub": "Balances lower & cross powers!"
    },
    {
      "label": "Key Risk (`d >= 5`)",
      "value": "Overflow / Brittle Tails",
      "sub": "RBF preferred above d = 3..4"
    }
  ],
  "whatWhyHowWhen": [
    {
      "tag": "WHAT",
      "heading": "Computing All Cross-Interactions up to Degree `d` in One Scalar Power",
      "body": "Instead of enumerating all `C(P + d, d)` powers and cross-terms explicitly, **Polynomial Kernel** simply computes **`(gamma * x^T z + r)^d`** (`where r = coef0`, `d = degree`). By binomial expansion, nonzero `r > 0` cleanly weights every lower degree `1, 2, ..., d` simultaneously!",
      "bulletPoints": [
        "**Degree `d = 1, r = 0`**: collapses right back to standard **Linear Kernel** (`gamma x^T z`).",
        "**Homogeneous (`coef0 = 0`)**: retains **ONLY exact total degree `d`** monomials (`e.g. only x_1^2, x_1 x_2, x_2^2` -> misses linear slopes!).",
        "**Inhomogeneous (`coef0 = r > 0`, e.g. `1.0`)**: keeps **linear `x_j` + quadratic `x_1 x_2` + constant bias** together!"
      ]
    },
    {
      "tag": "WHY",
      "heading": "Why Pairwise Feature Interactions Matter (`NLP Bigrams & Physics`)",
      "body": "In sentiment text (`'not'` + `'good'` flips sign via **`x_not * x_good`**!), geometry (`ellipses x_1^2 + x_2^2`), and recommendation pairing (`User x Item` affinity), **explicit pairwise interaction terms** hold the entire signal cleanly without needing arbitrary local radial blobs!",
      "bulletPoints": [
        "**`d = 2, coef0 = 1`**: classic NLP & tabular winner for smooth quadratic bends & pairwise interactions.",
        "**Global extrapolation shape**: continues smooth quadratic curves rather than decaying flat to `sign(b)` like RBF.",
        "Notice **`coef0 = 0` default trap in `scikit-learn`** (`SVC(kernel='poly')` defaults `coef0=0.0`—frequently underperforming `coef0=1.0`!)."
      ]
    },
    {
      "tag": "HOW",
      "heading": "Taming Explosion Risk Across `(degree, gamma, coef0, C)`",
      "body": "Because `(gamma * x^T z + r)^d` grows exponentially with `d` whenever `|gamma x^T z + r| > 1` (`e.g. 5^6 = 15,625` vs `0.2^6 = 0.000064`), **ALWAYS standardize `X`** first, keep **`degree in {2, 3}`**, and test **`coef0 in {0.0, 1.0}`** carefully!",
      "bulletPoints": [
        "Notice `gamma='scale'` inside `sklearn` (`1 / (P * X.var())`) stabilizes inner product magnitudes safely near `<= 1`.",
        "Above **`degree >= 5`**: extreme numerical underflow (`<1 -> 0`) or overflow (`>1 -> infinity`) ruins SMO convergence -> use **RBF** instead!",
        "For large `N` + small `P` + `d=2`: `PolynomialFeatures(2) + LinearSVC` beats `SVC(poly)` dramatically in speed!"
      ]
    },
    {
      "tag": "WHEN",
      "heading": "Choosing Polynomial Kernel (`d = 2, 3`) vs. RBF Kernel",
      "body": "Pick **Polynomial Kernel (`d = 2` or `3, coef0 = 1`)** when interactions between raw features carry structured algebraic/NLP power (`e.g. MNIST digit pairs, quadratic risk surfaces, sparse text combinations`); switch to **RBF** for unconstrained localized multi-pocket topologies (`>= d=4`).",
      "bulletPoints": [
        "Classic OCR / MNIST digits (`SVC(kernel='poly', degree=2..3, coef0=1)`) historically scored near peak benchmarks cleanly.",
        "Too many 4 interacting knobs (`C, degree, gamma, coef0`) -> longer GridSearch CV than RBF (`2` knobs!).",
        "Avoid `degree >= 5` on unbounded noisy tabular data (`wild tail swings`)."
      ]
    }
  ],
  "metaphors": [
    {
      "title": "Automatic Pairwise Matchmaker (`Without Printing All Couples`)",
      "text": "Think of `(x^T z + 1)^2` as expanding a room of `1,000` single traits cleanly into **all `500,000` possible power-couples (`trait_A * trait_B`)** inside ONE fast dot-product multiplication!"
    },
    {
      "title": "Notice `coef0 = r`: Adding Linear & Quadratic Layers Together",
      "text": "With `r = 0` (`homogeneous`), you get ONLY `x^2` terms (`zero straight slope x!`). Setting `r = 1` mixes **raw `x` + quadratic `x^2`** cleanly inside one smooth curve (`(a + 1)^2 = a^2 + 2a + 1`)!"
    }
  ],
  "comparisonTable": {
    "title": "Homogeneous (`r = 0`) vs. Inhomogeneous (`r > 0`) & Degree Trade-Offs",
    "headers": [
      "Variant",
      "Kernel Expression",
      "Induced Features (`2D`)",
      "Best Behavior / Caution"
    ],
    "rows": [
      [
        "**Linear** (`d=1, r=0`)",
        "`γ x^T z`",
        "`[x1, x2]` (`2 dims`)",
        "Strictly straight boundary baseline"
      ],
      [
        "**Homogeneous `d=2` (`r=0`)**",
        "`(γ x^T z)^2`",
        "`[x1^2, sqrt(2)x1x2, x2^2]` (`3 dims`)",
        "Symmetric quadratic origins (`misses linear x1, x2 tilts!`)"
      ],
      [
        "**Inhomogeneous `d=2` (`r=1`)**",
        "**`(γ x^T z + 1)^2`**",
        "`[1, sqrt(2γ)x1, sqrt(2γ)x2, γx1^2, ...]` (`6 dims`)",
        "**Best practical poly default!** Mixes linear + curved interactions"
      ],
      [
        "**High Poly (`d >= 5`)**",
        "`(γ x^T z + r)^d`",
        "`C(P + d, d)` dims (`huge!`)",
        "**Wild magnitude blowup (`>1 -> inf, <1 -> 0`)!** Prefer RBF instead"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Polynomial Kernel",
      "definition": "Mercer kernel `K(x, z) = (gamma x^T z + r)^d` projecting inputs into all degree `<= d` monomials.",
      "relevance": "Captures curved polynomial interactions cleanly."
    },
    {
      "term": "Degree (`d`)",
      "definition": "Integer exponent governing maximum polynomial interaction order (`2 = quadratic, 3 = cubic`).",
      "relevance": "Controls bending complexity like Poly Regression."
    },
    {
      "term": "`coef0` (`r`)",
      "definition": "Independent offset constant controlling balance between higher-order `d` (`small r`) vs lower-order terms (`large r`).",
      "relevance": "Default r=0 omits pure linear terms — try r=1!"
    },
    {
      "term": "Homogeneous Poly (`r = 0`)",
      "definition": "Only keeps monomials of exact total degree `d` (`e.g. x_1^2, x_1 x_2, x_2^2`).",
      "relevance": "Lacks direct linear terms unless r > 0."
    },
    {
      "term": "Inhomogeneous Poly (`r > 0`)",
      "definition": "Includes constant `1` and all lower degrees `1..d-1` alongside top degree `d`.",
      "relevance": "Much smoother regularization across scales."
    },
    {
      "term": "Numerical Blowup (`|gamma x.z + r| > 1`)",
      "definition": "Exponential divergence of `K` magnitudes when `x^T z` exceeds `1` raised to `d = 5..10`.",
      "relevance": "Why RBF beats high-degree Polynomials!"
    }
  ],
  "studioMode": "kernel",
  "formulas": [
    {
      "name": "2D Inhomogeneous Quadratic (`d = 2, gamma = 1, r = 1`) Exact 6-D Expansion",
      "equation": "(x^T z + 1)^2 = 1 + 2 x_1 z_1 + 2 x_2 z_2 + x_1^2 z_1^2 + 2 x_1 x_2 z_1 z_2 + x_2^2 z_2^2 = <phi(x), phi(z)>",
      "note": "Exact 6D basis `phi(x) = [1, sqrt(2)x_1, sqrt(2)x_2, x_1^2, sqrt(2)x_1 x_2, x_2^2]` in **ONE scalar square**!"
    },
    {
      "name": "Feature Space Dimension Formula (`Inhomogeneous vs Homogeneous`)",
      "equation": "Dim_Inhomogeneous = C(P + d, d)     |     Dim_Homogeneous (r=0) = C(P + d - 1, d)",
      "note": "Example `P=10, d=3`: `C(13, 3) = 286` total features evaluated in just 10 multiplications!"
    }
  ],
  "caseStudies": [
    {
      "domain": "Digit Recognition (MNIST Pairwise Pixel Correlations)",
      "title": "Why `SVC(kernel='poly', degree=3..4)` Hit Classic Pre-CNN Peaks",
      "detail": "Neighboring pixel pairs turning on simultaneously capture strokes, corners, and curved hooks naturally inside degree-3/4 pixel combinations (`x_i * x_j * x_k`). Tuning `C` & `coef0=1` suppressed background jitter.",
      "outcome": "Classic degree-3/4 Poly SVM matched RBF on clean digit crops cleanly (`> 98%`)."
    },
    {
      "domain": "Diagnosing the `coef0 = 0` Default Bug on Slanted Rings",
      "title": "Missing Linear Off-Center Clusters Until Setting `coef0 = 1.0`",
      "detail": "When an ellipse sits off-center (`(x_1 - 3)^2 + (x_2 - 2)^2 = 4`), pure homogeneous `(x^T z)^2` (`coef0=0`) lacks `x_1, x_2` linear shifts! Switching `coef0=1.0` restored `[x_1, x_2]` terms immediately.",
      "outcome": "Accuracy climbed smoothly from `82%` (`coef0=0`) straight to **`99.5%` (`coef0=1`)**."
    }
  ],
  "pitfalls": [
    "Leaving **`coef0 = 0`** silently on uncentered off-origin curved boundaries (`omits crucial linear x_j shifts! Try coef0 = 1.0`).",
    "Setting **`degree = 8` or `12`** blindly (`(x^T z)^12` overflows toward `1e30` or collapses to `1e-30`, crashing convergence — keep `d <= 3` or switch to RBF!).",
    "Forgetting **`C(P + d, d)`** dimensionality growth ignores feature scaling (`unscaled features cause wildly exploding cross-terms`)."
  ],
  "bestPractices": [
    "Test **`degree in [2, 3]`** paired with **`coef0 in [0.0, 1.0]`** and scaled `StandardScaler()` features.",
    "Compare `PolynomialFeatures(2)` + `LinearSVC` (`fast O(N)`) whenever `N > 30,000` and `P <= 20`.",
    "When curves demand `d >= 4`, skip high-degree Polynomial and adopt **`RBF Kernel`** cleanly (`bounded (0, 1]` stability!)."
  ],
  "hintPrompt": "Expand `(x_1 z_1 + x_2 z_2 + 1)^2` for `x = (2, 1), z = (1, 3)` cleanly (`scalar way vs explicit 6D feature vector way`). Notice why off-center quadratic `(x_1 - 1)^2 + x_2^2 <= 4` NEEDS `coef0 > 0` (`what terms carry -2*x_1?`)!",
  "diagnosticQuestions": [
    {
      "id": "svm13_q1",
      "scenario": "What crucial feature terms are completely MISSING when you use a Homogeneous Polynomial Kernel (`coef0 = 0, degree = 2`)?",
      "options": [
        {
          "label": "A",
          "text": "Quadratic squares x_1^2 and x_2^2"
        },
        {
          "label": "B",
          "text": "Linear degree-1 terms (x_1, x_2) and constant bias 1 inside phi(x)!"
        },
        {
          "label": "C",
          "text": "Pairwise cross terms x_1 * x_2"
        },
        {
          "label": "D",
          "text": "Support vector dual multipliers"
        }
      ],
      "correct": "B",
      "explanation": "With r = coef0 = 0, (x^T z)^2 only expands degree-2 homogeneous terms, dropping all degree-1 linear shifts needed for off-origin curves."
    },
    {
      "id": "svm13_q2",
      "scenario": "Why do practitioners almost universally prefer RBF Kernel over degree-8 or degree-10 Polynomial Kernels?",
      "options": [
        {
          "label": "A",
          "text": "High-degree polynomial magnitudes explode/vanish wildly ((x^T z)^10) and need 4 tuned knobs, whereas RBF stays safely bounded inside (0, 1]"
        },
        {
          "label": "B",
          "text": "Polynomial kernels cannot handle continuous numbers"
        },
        {
          "label": "C",
          "text": "RBF runs faster than O(P)"
        },
        {
          "label": "D",
          "text": "Degree 8 is mathematically non-Mercer"
        }
      ],
      "correct": "A",
      "explanation": "RBF is permanently bounded in (0, 1], numerically rock-solid, captures infinite polynomial orders cleanly, and tunes only (C, gamma)."
    }
  ],
  "labFileName": "polynomial_kernel_homogeneous_vs_inhom_lab.py",
  "teacherNote": "Always point out the **`coef0=0` scikit-learn trap** cleanly! Students test `SVC(kernel='poly', degree=2)` on off-center shifted circles and wonder why it stalls until setting **`coef0=1.0`** unlocks `1 + 2 x_1 z_1 + ...` linear offsets."
};

export default function Topic13() {
  return (
    <SvmTopicShell
      {...topicData}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
