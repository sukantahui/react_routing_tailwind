import React from "react";
import RegTopicShell from "../../regularization/RegTopicShell";
import labCode from "./topic19_files/practice_problems_lab.py?raw";
import noteText from "./topic19_files/topic19_note.txt?raw";
import questions from "./topic19_files/topic19_questions.js";

const topicData = {
  "topicIndex": 19,
  "title": "Practice Problems",
  "badgeCategory": "Capstone Drills • Production Bugs, Data Leakage, Collinear Poly Curves & Hybrid Pipes",
  "heroSummary": "Conquer **five applied ML engineering & exam Practice Problems**: (1) debugging an unscaled `PolynomialFeatures -> Ridge` unit-bias bug, (2) fixing `ElasticNet` grouping on duplicated sensors, (3) picking `d` + `λ` jointly via nested validation, (4) diagnosing `ConvergenceWarning` in Lasso, and (5) isolating sparse interactions out of Degree-3 expansions!",
  "kpis": [
    {
      "label": "Drill 1",
      "value": "Scale Order Bug",
      "sub": "Poly THEN StandardScaler"
    },
    {
      "label": "Drill 2",
      "value": "Twin Grouping",
      "sub": "ElasticNet saves pairs cleanly"
    },
    {
      "label": "Drill 3",
      "value": "Joint (d, λ) Grid",
      "sub": "Deg-4 + Ridge beats Deg-2!"
    },
    {
      "label": "Drill 4 & 5",
      "value": "Lasso Poly Prune",
      "sub": "Extracts exact x1*x2 cleanly"
    }
  ],
  "whatWhyHowWhen": [
    {
      "tag": "WHAT",
      "heading": "5 Production Case Challenges & Exact Solutions",
      "body": "**Problem 1 (Scaling Unit Bug)**: Engineer puts `StandardScaler()` *before* `PolynomialFeatures(3)` ONLY (`no scaler after!`), leaving `x^3` (`std = sqrt(15) ~= 3.87`) 4x larger than `x` (`std = 1`) before `Ridge`! **Fix**: Scale *after* expansion too (`or Pipeline(Scale -> Poly -> Scale -> Ridge)`!). **Problem 2 (Twin Sensors)**: `Sensor_A` & `Sensor_B` duplicate `x_1 = x_2`. Lasso sets `w_B = 0` (`bad if Sensor_A breaks in live traffic!`); **`ElasticNet`** splits `0.5 / 0.5` cleanly! **Problem 3 (Sparse Degree-3 Interaction)**: Target `y = 3*x_1*x_2 + 2*x_3^2` inside Degree-3 `n=4` (`34` terms!). **`Lasso`** recovers strictly those exact `2` non-zero monomials!",
      "bulletPoints": [
        "**Drill 1 Fix**: Wait—note for zero-mean Gaussian `x ~ N(0, 1)`, `Var(x^2) = 2`, `Var(x^3) = 15` (`never assume expanded powers stay unit variance after StandardScaler -> Poly!`)!",
        "**Drill 2 Fix**: Always test fault tolerance (`ElasticNet / Ridge` distributes weights smoothly across duplicate sensors).",
        "**Drill 4 Fix**: `Lasso ConvergenceWarning` vanishes immediately once `StandardScaler` + sensible `alpha` grid replace unscaled columns."
      ]
    },
    {
      "tag": "WHY",
      "heading": "Why Real-World ML Breaks When Subtle Scaling & Solver Assumptions Slip",
      "body": "Textbook equations pretend features enter already zero-mean orthogonal unit-variance! Real data arrives in mismatched units (`age` vs `revenue`), skewed power expansions (`Var(z^3) = 15 * Var(z)`), and twin collinear backups—requiring deliberate `Pipeline` craftsmanship (`Scale -> Poly -> Scale -> Regularize`) to unlock theoretical textbook performance!",
      "bulletPoints": [
        "`Var(Z^3) = 15` (`for standard normal Z`)! Without scaling *post-poly*, Ridge favors cubic powers unfairly (`15x` easier per squared unit!).",
        "`StandardScaler -> PolyFeatures(False) -> StandardScaler -> Ridge/Lasso` keeps BOTH numerical conditioning AND penalty fairness optimal!",
        "Always verify active pipeline weights in real-world deployment tests."
      ]
    },
    {
      "tag": "HOW",
      "heading": "Designing Fault-Tolerant & Interpretable Hybrid Polynomial Pipelines",
      "body": "Build cleanly: **(1) Train/Test Split**; **(2) `Pipeline` (`SimpleImputer` -> `StandardScaler` -> `PolynomialFeatures(d, include_bias=False)` -> `StandardScaler` -> `RidgeCV / LassoCV / ElasticNetCV`)**; **(3) Inspect CV curves + surviving coefficients + edge extrapolation safety**; **(4) Serialize complete `Pipeline` atomically!**",
      "bulletPoints": [
        "Check `np.sum(np.abs(coef) > 1e-6)` to confirm sparse pruning (`Drill 3`).",
        "Simulate sensor dropout (`zeroing 1 duplicate sensor at test time`) cleanly comparing ElasticNet vs Lasso!",
        "Use joint `(degree, alpha)` search rather than optimizing `d` and `λ` greedily in separate isolated loops."
      ]
    },
    {
      "tag": "WHEN",
      "heading": "Graduating Cleanly From Regularized Linear Models to Trees & Deep Learning",
      "body": "When **even Tuned Degree-3 Polynomial + Ridge/ElasticNet** hits a high Validation Error plateau (`High Bias`), your data contains **deep non-linear hierarchies, sharp discontinuous thresholds (`if Income > 50k`), or massive image/text grid complexity**—time to move cleanly to **SVM (`RBF`), Gradient Boosted Trees (`XGBoost`), or Neural Networks (`MLP/CNN`)**!",
      "bulletPoints": [
        "`Poly + Ridge/Lasso` provides an ultra-fast, interpretable, zero-black-box benchmark on any tabular project.",
        "If non-linear trees beat `Poly + ElasticNet` cleanly across CV, step up confidently knowing a true linear/smooth polynomial wasn't enough!",
        "Every downstream neural layer still reuses L2 Weight Decay & Bias-Variance diagnostics learned here!"
      ]
    }
  ],
  "metaphors": [
    {
      "title": "Why Scaling BEFORE Poly Doesn't Stay Scaled AFTER Poly (`Var(z³) = 15`!)",
      "text": "You weigh ingredients carefully (`std = 1`) *before* baking (`PolyFeatures`), then cube one ingredient (`std` balloons to `sqrt(15) = 3.87`)! Re-scaling **after** polynomial expansion equalizes every cooked term before Ridge/Lasso weighs them."
    },
    {
      "title": "Two Engine Redundancy (`ElasticNet vs Lasso` on Twin Sensors)",
      "text": "Lasso puts 100% power on Twin Sensor A and switches Twin B completely OFF (`0.0`). If Sensor A fails mid-flight, prediction halves/zeroes out cleanly—**ElasticNet** shares `50%/50%` so single-sensor faults degrade gracefully!"
    }
  ],
  "comparisonTable": {
    "title": "Practice Problem Resolution Reference",
    "headers": [
      "Engineering Challenge",
      "Broken Naive Approach",
      "Verified Optimal Practice"
    ],
    "rows": [
      [
        "Power Variance Explosion (`x³`)",
        "`StandardScaler -> Poly -> Ridge` (`x³ has Var=15!`)",
        "**`Scale -> Poly -> Scale -> Ridge`** (`Var = 1 everywhere!`)"
      ],
      [
        "Sensor Redundancy Dropout Risk",
        "Plain **Lasso** (`puts 100% weight on 1 sensor`)",
        "**ElasticNet (`l1_ratio ~ 0.5`) / Ridge** (`smooth equal backup`)"
      ],
      [
        "Extracting `2` True Terms Out of `34` Deg-3 Cols",
        "OLS or plain Ridge (`keeps all 34 noisy terms`)",
        "**Lasso (`L1`)** recovers exact active monomial subset!"
      ],
      [
        "`Lasso ConvergenceWarning`",
        "Unscaled columns + tiny `alpha = 1e-6`",
        "**Standardize inputs** + raise `max_iter` / `tol` + search `alpha` via `LassoCV`"
      ],
      [
        "Choosing `(d, λ)` Jointly",
        "Fix `λ=0` -> pick `d=2`; NEVER try `d=4+Ridge`",
        "**GridSearch `(d, λ)` jointly** cleanly inside CV `Pipeline`!"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Double Scaling Pattern",
      "definition": "`Scale -> Poly -> Scale`: first scaler cures ill-conditioning (`year-2017`), second normalizes `Var(x^k)` before penalties.",
      "relevance": "Gold-standard polynomial preprocessing."
    },
    {
      "term": "Variance Expansion (`z³ -> 15`)",
      "definition": "Standard normal `Z ~ N(0, 1)` has `Var(Z^2) = 2` and `Var(Z^3) = 15`, skewing unscaled `L1/L2` penalties.",
      "relevance": "Why post-poly scaling matters!"
    },
    {
      "term": "Fault-Tolerant Weighting",
      "definition": "Distributing predictive weights across redundant backup sensors via L2/ElasticNet instead of single-sensor L1.",
      "relevance": "Production sensor robustness."
    },
    {
      "term": "Joint `(d, λ)` GridSearch",
      "definition": "Optimizing discrete polynomial complexity alongside continuous penalty smoothly inside CV.",
      "relevance": "Finds higher-`d` + Ridge sweet spots."
    },
    {
      "term": "Support Recovery",
      "definition": "Exact match between non-zero learned Lasso indices and ground-truth causal features.",
      "relevance": "Sparse signal verification metric."
    },
    {
      "term": "Gradient Boosting / MLP Pivot",
      "definition": "Upgrading cleanly when regularized polynomials plateau cleanly at High Bias.",
      "relevance": "Model selection escalation path."
    }
  ],
  "studioMode": "worked",
  "formulas": [
    {
      "name": "Gaussian Standard-Normal Power Variance Law",
      "equation": "If Z ~ N(0, 1):  Var(Z) = 1,   Var(Z^2) = 2,   Var(Z^3) = 15   ==>   MUST re-scale after Poly!",
      "note": "Remember `E[Z^6] = 5*3*1 = 15` (`and E[Z^3]^2 = 0`), so `std(Z^3) = sqrt(15) = 3.87`!"
    },
    {
      "name": "Production Fault-Tolerance Test on Twin Features (`w₁ = w₂ = c/2`)",
      "equation": "If Sensor 1 drops to 0: Lasso output loses 100% (or 0%) randomly vs Ridge/ElasticNet retains exact 50% signal reliably!",
      "note": "Distributing L2 energy hedges against single-feature outage."
    }
  ],
  "caseStudies": [
    {
      "domain": "Double-Scaling Proof (`Var(Z^3) = 15`) & Deg-3 Sparse Recovery",
      "title": "Lasso Extracting `[x₁·x₂, x₃²]` Out of 34 Degree-3 Monomials!",
      "detail": "Expanding 4 standardized features cleanly up to Degree 3 generates `34` non-bias columns. Generating `y = 3*x_1*x_2 + 2*x_3^2 + noise` (`re-scaled!`), **Lasso (`α = 0.25`)** eliminates `>28` decoy cubic/cross terms and captures BOTH exact true interaction drivers sharply!",
      "outcome": "Clean automated symbolic-like model discovery without manual guesses."
    },
    {
      "domain": "Twin Sensor Failure Test: ElasticNet vs. Lasso",
      "title": "Graceful Degradation Under Single-Sensor Outage",
      "detail": "On exact twin sensors `s_1 ≈ s_2`, `Lasso` loads `[+4.0, 0.0]` (`failing 100% if s_1 drops offline!`); **`ElasticNet` splits `[+2.0, +2.0]`**, retaining `50%` smooth accuracy automatically during `s_1` maintenance!",
      "outcome": "Resilient hardware modeling design pattern."
    }
  ],
  "pitfalls": [
    "Thinking scaling ONCE *before* `PolynomialFeatures` leaves `x^2, x^3` standardized (`no! Var(Z^3) jumps to 15!` -> add second `StandardScaler` *after* `Poly`!).",
    "Using plain Lasso on life-critical redundant sensor pairs (`creates fragile single-point failure` -> choose `ElasticNet / Ridge`).",
    "Ignoring `alpha_max` scale when switching `Degree 1 -> Degree 4` (`re-run LassoCV / RidgeCV over full logspace`)."
  ],
  "bestPractices": [
    "Follow **`Scale -> Poly(include_bias=False) -> Scale -> Regularized Estimator`** inside one leak-free `Pipeline`.",
    "Benchmark **Ridge, Lasso & ElasticNet** alongside **joint `(d, alpha)`** tuning inside Cross-Validation.",
    "Verify fault sensitivity, OOD extrapolation limits, and residual checks before deploying weights cleanly to production."
  ],
  "hintPrompt": "Check **Gaussian Moments (`Z ~ N(0, 1)`)**: `Var(Z^3) = E[Z^6] - (E[Z^3])^2 = 15 - 0 = 15` (`std = 3.87`)! Notice why scaling AFTER `PolynomialFeatures(3)` prevents Ridge from shrinking `Z^3` **15x less** than `Z`!",
  "diagnosticQuestions": [
    {
      "id": "reg19_q1",
      "scenario": "You build `Pipeline([('scale1', StandardScaler()), ('poly', PolynomialFeatures(3, include_bias=False)), ('ridge', Ridge())])` WITHOUT a second `StandardScaler` after `'poly'`. What subtle bug enters?",
      "options": [
        {
          "label": "A",
          "text": "Expanded power `Z^3` has `Var = 15` (`3.87x` larger std than linear `Z`), causing Ridge to shrink cubic terms unfairly weakly relative to linear terms!"
        },
        {
          "label": "B",
          "text": "`PolynomialFeatures(3)` drops negative inputs automatically"
        },
        {
          "label": "C",
          "text": "`Ridge()` throws a missing-scaler exception cleanly"
        },
        {
          "label": "D",
          "text": "Linear `Z` variance inflates to 15 instead"
        }
      ],
      "correct": "A",
      "explanation": "Because `Var(Z^3) = 15 * Var(Z)` for standardized `Z`, adding a second `StandardScaler` post-poly balances every monomial fairly!"
    },
    {
      "id": "reg19_q2",
      "scenario": "An IoT monitoring system uses two tightly correlated redundant temperature sensors `T_A ≈ T_B`. Why does an engineer choose **ElasticNet / Ridge** over plain **Lasso** for live production fault tolerance?",
      "options": [
        {
          "label": "A",
          "text": "Plain Lasso often loads `100%` weight onto `T_A` (`zeroing T_B = 0.0`) creating single-sensor failure risk, whereas L2 splits weight across BOTH (`~50% / 50%`)"
        },
        {
          "label": "B",
          "text": "ElasticNet achieves `0` Training MSE always"
        },
        {
          "label": "C",
          "text": "Plain Lasso cannot fit positive weights"
        },
        {
          "label": "D",
          "text": "Ridge automatically deletes broken sensors at inference"
        }
      ],
      "correct": "A",
      "explanation": "L2's grouping property preserves balanced weight across twin backup channels for graceful fault tolerance!"
    }
  ],
  "labFileName": "practice_problems_lab.py",
  "teacherNote": "Wrap Module `006_005` by running all 4 capstone scenarios (`Var(Z^3) = 15`, Deg-3 Sparse Interaction Discovery, ElasticNet Twin Fault Resilience, and Joint `(d, λ)` tuning) right inside the final NumPy lab!"
};

export default function Topic19() {
  return (
    <RegTopicShell
      {...topicData}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
