import React from "react";
import RegTopicShell from "../../regularization/RegTopicShell";
import labCode from "./topic1_files/polynomial_features_lab.py?raw";
import noteText from "./topic1_files/topic1_note.txt?raw";
import questions from "./topic1_files/topic1_questions.js";

const topicData = {
  "topicIndex": 1,
  "title": "Polynomial features",
  "badgeCategory": "Feature Engineering • Powers, Interactions xᵢxⱼ, Combinatorial Growth C(n+d, d)",
  "heroSummary": "**Polynomial Features** expand an `n`-feature vector `[x_1, ..., x_n]` cleanly into **pure powers (`x_i^2, x_i^d`) AND cross-product interactions (`x_i x_j`)** of total degree `<= d`. The exact generated column count equals **`C(n + d, d)`** (`including bias 1`)—explaining why **combinatorial feature explosion** blows up memory & variance for large `n` and `d`!",
  "kpis": [
    {
      "label": "Total Count (w/ 1)",
      "value": "C(n + d, d)",
      "sub": "(n+d)! / (n! d!)"
    },
    {
      "label": "2 Inputs, Deg 2",
      "value": "6 Cols (5 feat)",
      "sub": "1, x1, x2, x1², x1x2, x2²"
    },
    {
      "label": "3 Inputs, Deg 2",
      "value": "10 Cols (9 feat)",
      "sub": "3 lin + 3 sq + 3 cross + 1"
    },
    {
      "label": "Interaction-Only",
      "value": "O(n^2) Cross",
      "sub": "Drops x_i² keeps x_i x_j"
    }
  ],
  "whatWhyHowWhen": [
    {
      "tag": "WHAT",
      "heading": "Exact Anatomy of Multivariate Polynomial Expansion",
      "body": "Given **2 features `[a, b]`** and **degree `d = 2`**, `PolynomialFeatures(2)` constructs every monomial `a^p * b^q` satisfying `p + q <= 2`: **`[1, a, b, a^2, a*b, b^2]`** (`6` columns, `5` excluding constant `1`!). Notice the crucial **`a*b` interaction column** (`captures joint synergy when BOTH a & b rise simultaneously!`).",
      "bulletPoints": [
        "Pure squared powers `[a^2, b^2]` curve responses along individual coordinate axes.",
        "Cross-interaction `[a*b]` tilts contours diagonally (`needed for XOR & rotated ellipses!`).",
        "General formula for exact total column count with `1` is `(n + d choose d)`!"
      ]
    },
    {
      "tag": "WHY",
      "heading": "Why Combinatorial Growth `(n + d choose d)` Creates Dimensionality Danger",
      "body": "Watch what happens cleanly if `n = 50` tabular columns expand to **Degree 3**: `(50 + 3 choose 3) = (53 * 52 * 51) / 6 = 23,426` columns!! On `1,000` training samples, `p = 23,426 >> n = 1,000` guarantees severe **high-dimensional overfitting + memory exhaustion** unless regularized heavily or kept sparse/pruned!",
      "bulletPoints": [
        "`n = 10, d = 2 -> 66` columns (`safe`); `n = 100, d = 3 -> 176,851` columns (`explodes RAM!`).",
        "Collinear powers (`x` vs `x^3` when positive) inflate condition number enormously.",
        "Prefer `interaction_only=True` (`drops pure powers x_i^k`), PCA reduction before expansion, or **Kernel SVM (`RBF / Poly Kernel`)** (`computes inner products implicitly without ever materializing all columns!`)."
      ]
    },
    {
      "tag": "HOW",
      "heading": "Smart Feature Control: `include_bias=False` & `interaction_only=True`",
      "body": "In scikit-learn `PolynomialFeatures(degree=2, include_bias=False)`: **Always set `include_bias=False`** whenever feeding `LinearRegression`, `Ridge`, or `Lasso` (`since they compute unregularized fit_intercept=True natively!`). Set `interaction_only=True` on pure **One-Hot binary columns** (`because x^2 == x identically for {0, 1} bits!`!).",
      "bulletPoints": [
        "Binary bit trick: `0^2 = 0` and `1^2 = 1`, so `x^2 == x` (`100% collinear waste on binary columns!`).",
        "`interaction_only=True` expands binary/categorical pairs cleanly (`e.g., Country=India * Role=Student`) without pointless duplicate squares.",
        "Inspect `poly.get_feature_names_out()` to keep coefficient audits crystal clear."
      ]
    },
    {
      "tag": "WHEN",
      "heading": "Explicit Polynomial Features vs. Kernel Trick vs. Neural Nets",
      "body": "Use **explicit Polynomial Features** when `n <= 20` and `d = 2 or 3` (`interpretable column-level attribution + fast linear inference`). Once `n > 50` or `d >= 4`, switch to **Implicit Polynomial / RBF Kernels (`KernelRidge` / `SVR`)**, **Tree Ensembles**, or **Neural Nets** (`learned compact representations`)!",
      "bulletPoints": [
        "Small `n`, `d <= 3`: Explicit `PolynomialFeatures -> StandardScaler -> Ridge/Lasso` (`interpretable weights!`).",
        "Large `n`, moderate `d`: `Kernel` avoids `O(n^d)` explicit column storage.",
        "Complex hierarchies (`images, sound, large tables`): Deep MLPs / GBDTs."
      ]
    }
  ],
  "metaphors": [
    {
      "title": "All-You-Can-Eat Menu Combos (`Combinatorial Explosion`)",
      "text": "Picking 2 toppings (`d=2`) out of 3 ingredients (`n=3`) yields only `10` combos. Picking 4 toppings (`d=4`) out of 30 ingredients creates `46,376` combinations (`overwhelming the kitchen = RAM & overfitting`)!"
    },
    {
      "title": "One-Hot Bit Identity (`1² = 1, 0² = 0`)",
      "text": "Squaring a light switch (`ON=1, OFF=0`) doesn't create a new brightness level—it leaves the exact duplicate switch! `interaction_only=True` avoids cloning light switches needlessly."
    }
  ],
  "comparisonTable": {
    "title": "Exact Combinatorial Feature Counts `C(n + d, d)` (With vs. Without Constant `1`)",
    "headers": [
      "Raw Inputs `n`",
      "Degree `d`",
      "Exact Formula `(n+d choose d)`",
      "Total Cols (`include_bias=True`)",
      "Feature Cols (`include_bias=False`)"
    ],
    "rows": [
      [
        "`n = 2` (`a, b`)",
        "`d = 2`",
        "`C(4, 2) = 6`",
        "`6` (`1, a, b, a^2, ab, b^2`)",
        "**`5`**"
      ],
      [
        "`n = 2` (`a, b`)",
        "`d = 3`",
        "`C(5, 3) = 10`",
        "`10`",
        "**`9`**"
      ],
      [
        "`n = 3` (`a, b, c`)",
        "`d = 2`",
        "`C(5, 2) = 10`",
        "`10`",
        "**`9`**"
      ],
      [
        "`n = 10`",
        "`d = 3`",
        "`C(13, 3) = 286`",
        "`286`",
        "**`285`**"
      ],
      [
        "`n = 50`",
        "`d = 3`",
        "`C(53, 3) = 23,426`",
        "`23,426`",
        "**`23,425`** (`Caution!`)"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Interaction Term (`x_i x_j`)",
      "definition": "Product coupling two distinct predictors (`captures synergy where combined effect != sum`).",
      "relevance": "Detects diagonal/XOR nonlinearities."
    },
    {
      "term": "Pure Power Term (`x_i^k`)",
      "definition": "Single variable raised cleanly to integer degree `k`.",
      "relevance": "Bends marginal 1D response curves."
    },
    {
      "term": "Combinatorial Growth",
      "definition": "`(n + d choose d)` stars-and-bars count exploding polynomially as `O(n^d)`.",
      "relevance": "Governs RAM & sample complexity."
    },
    {
      "term": "`include_bias=False`",
      "definition": "Setting omitting constant column `1` from `PolynomialFeatures`.",
      "relevance": "Avoids penalizing/duplicating model intercept."
    },
    {
      "term": "`interaction_only=True`",
      "definition": "Generates cross-products of distinct features without powers `x_i^2`.",
      "relevance": "Stops `x^2 == x` clones on binary cols."
    },
    {
      "term": "Feature Mapping (`φ(x)`) ",
      "definition": "Deterministic projection mapping `R^n -> R^P` before linear learning.",
      "relevance": "Foundation of Basis Expansion & Kernels."
    }
  ],
  "studioMode": "poly",
  "formulas": [
    {
      "name": "Stars-and-Bars Polynomial Dimension Formula",
      "equation": "P_total = (n + d)! / (n! * d!)   |   P_no_bias = C(n + d, d) - 1",
      "note": "Derived via choosing `d` degrees with replacement across `(n + 1)` symbols `[1, x_1, ..., x_n]`."
    },
    {
      "name": "Exact Degree-2 General Expansion",
      "equation": "n linear (n) + n pure squares (n) + n*(n-1)/2 cross terms = n*(n + 3)/2 features (excl. 1)",
      "note": "Check `n = 3`: `3 * 6 / 2 = 9` non-bias features (`+1 = 10 total`) cleanly!"
    }
  ],
  "caseStudies": [
    {
      "domain": "Marketing Budget Synergy (`TV * Digital` Interaction)",
      "title": "Why `TV` + `Search` Alone Underpredicts Combined Multi-Channel Lift",
      "detail": "Customers seeing BOTH TV ads and Search ads convert at higher multipliers (`+w_12 * TV * Search`), which additive linear features miss while `PolynomialFeatures(2)` captures cleanly!",
      "outcome": "Interaction feature discovers real cross-channel marketing synergy."
    },
    {
      "domain": "One-Hot Binary Collinearity Bug (`x_flag^2 == x_flag`)",
      "title": "Expanding 20 One-Hot Columns with `interaction_only=False` Creates 20 Duplicate Singular Columns!",
      "detail": "Every binary `0/1` indicator equals its own square `x^2 == x`, creating exact singularity in `(Phi^T Phi)` unless `interaction_only=True` or `Ridge` regularizes!",
      "outcome": "Always flag `interaction_only=True` on binary indicator subsets."
    }
  ],
  "pitfalls": [
    "Thinking `n = 2, d = 2` produces ONLY `[1, x_1, x_2, x_1^2, x_2^2]` (`5` columns)—forgetting crucial **cross-term `x_1 * x_2`** (`6` total columns)!",
    "Leaving `include_bias=True` BEFORE `StandardScaler()` + `Ridge()` (`causes 1-column scaling degeneracy and risks penalizing intercept if solver isn't cautious`).",
    "Running `PolynomialFeatures(3)` blindly on `100+` features (`176,851` columns crashes laptop memory instantly!)."
  ],
  "bestPractices": [
    "Always pass `include_bias=False` cleanly to `PolynomialFeatures` and let the downstream estimator handle `fit_intercept=True`.",
    "Inspect exact count `C(n + d, d) - 1` BEFORE fitting on wide datasets (`verify P << N_samples` or regularize strongly!).",
    "Use `ColumnTransformer` selectively (`apply PolynomialFeatures strictly to key numeric columns, interaction_only to binary pairs!`)."
  ],
  "hintPrompt": "Use the **Feature Explosion Counter (`C(n+d, d) - 1`)** slider in the Studio above! Check how fast `n = 8, d = 5` explodes compared to `n = 3, d = 2`.",
  "diagnosticQuestions": [
    {
      "id": "reg1_q1",
      "scenario": "How many **non-constant features** (`include_bias=False`) does `PolynomialFeatures(degree=2)` create from **`n = 4` raw inputs** `[a, b, c, d]`?",
      "options": [
        {
          "label": "A",
          "text": "**`14`** (`4 linear + 4 squared + 6 cross interactions = C(6, 2) - 1 = 15 - 1 = 14`)"
        },
        {
          "label": "B",
          "text": "`8` (only linear + squared)"
        },
        {
          "label": "C",
          "text": "`16` (`4^2`)"
        },
        {
          "label": "D",
          "text": "`10`"
        }
      ],
      "correct": "A",
      "explanation": "Use exact formula `n*(n+3)/2 = 4*7/2 = 14` (`plus 1 intercept = C(4+2, 2) = 15 total`)."
    },
    {
      "id": "reg1_q2",
      "scenario": "Why should `interaction_only=True` be preferred when creating degree-2 polynomial features strictly from **binary One-Hot columns (`0/1`)**?",
      "options": [
        {
          "label": "A",
          "text": "Because for binary `{0, 1}` values, `x^2 == x` identically—so pure squared terms create exact collinear duplicate columns!"
        },
        {
          "label": "B",
          "text": "Because `0 * 1` throws ZeroDivisionError otherwise"
        },
        {
          "label": "C",
          "text": "Because One-Hot columns cannot multiply each other"
        },
        {
          "label": "D",
          "text": "Because `interaction_only=True` converts integers to text"
        }
      ],
      "correct": "A",
      "explanation": "Every `{0, 1}` bit satisfies `x^k = x`, making pure powers 100% redundant with original columns."
    }
  ],
  "labFileName": "polynomial_features_lab.py",
  "teacherNote": "Teach **`C(n + d, d)` Stars-and-Bars** and the **`x^2 == x` binary identity** cleanly—students immediately calculate exact dimension budgets before running memory-hungry `PolynomialFeatures`!"
};

export default function Topic1() {
  return (
    <RegTopicShell
      {...topicData}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
