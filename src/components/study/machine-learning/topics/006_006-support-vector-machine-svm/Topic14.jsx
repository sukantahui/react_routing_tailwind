import React from "react";
import SvmTopicShell from "../../svm/SvmTopicShell";
import labCode from "./topic14_files/rbf_kernel_gamma_gram_lab.py?raw";
import noteText from "./topic14_files/topic14_note.txt?raw";
import questions from "./topic14_files/topic14_questions.js";

const topicData = {
  "topicIndex": 14,
  "title": "RBF kernel",
  "badgeCategory": "Universal Approximator • K(x, z) = exp(-gamma ||x - z||^2)",
  "heroSummary": "The **Radial Basis Function (`RBF` / Gaussian) Kernel `K(x, z) = exp(-gamma ||x - z||^2)`** measures exponential proximity (`1` when identical, `-> 0` far apart), implicitly projecting data into an **infinite-dimensional RKHS** (`universal smooth approximator`) governed jointly by `gamma` and `C`!",
  "kpis": [
    {
      "label": "Kernel Formula",
      "value": "exp(-γ ||x - z||^2)",
      "sub": "Bounded strictly inside (0, 1]"
    },
    {
      "label": "Feature Space Dim",
      "value": "Infinite (D = ∞)",
      "sub": "All Taylor polynomial degrees at once!"
    },
    {
      "label": "Large γ (10..100)",
      "value": "Tiny Narrow Spikes",
      "sub": "Memorizes islands -> Overfit!"
    },
    {
      "label": "Small γ (0.001..0.1)",
      "value": "Broad Smooth Bells",
      "sub": "High Bias -> nears Linear limit"
    }
  ],
  "whatWhyHowWhen": [
    {
      "tag": "WHAT",
      "heading": "Smooth Gaussian Similarity Bump Centered on Every Support Vector",
      "body": "**RBF (`Gaussian`) Kernel** evaluates **`K(x, z) = exp(-gamma ||x - z||_2^2)`** (`with bandwidth gamma = 1 / (2 sigma^2) > 0`). Think of every Support Vector `x_i` radiating a soft bell-shaped similarity field (`1.0` at exact match `x == x_i`, decaying smoothly toward `0.0` as Euclidean distance widens)!",
      "bulletPoints": [
        "Bounded strictly inside **`(0, 1]`** -> completely immune to polynomial overflow explosions!",
        "By Taylor series `e^u = Σ u^k / k!`, it combines **ALL finite polynomial degrees `k = 0, 1, 2, ..., ∞`** inside ONE formula!",
        "Universal approximator: can match virtually any continuous closed/curved boundary cleanly."
      ]
    },
    {
      "tag": "WHY",
      "heading": "How Bandwidth Parameter `gamma` Governs Locality vs. Smoothness",
      "body": "**`gamma = 1 / (2 sigma^2)`** sets the inverse radius of each Support Vector's bell! **Tiny `gamma`** (`broad wide sigma`) blends distant SVs together into smooth gentle curves (**High Bias**); **huge `gamma`** (`tiny skinny sigma`) shrinks each SV's bell into an isolated pinhole spike around itself (**High Variance Island Overfitting**!).",
      "bulletPoints": [
        "**Huge `gamma` (`e.g. 50`)**: `K(x_i, x_j) ~ 0` for all `i != j` (`Gram Matrix -> Identity I`!) -> `100%` train accuracy, terrible test islands!",
        "**Tiny `gamma` (`e.g. 1e-4`)**: wide overlapping bells behave nearly **Linear** (`Keerthi & Lin Theorem`) -> underfits tight moons!",
        "Notice **`sklearn` `gamma='scale'`** smartly sets **`1 / (P * X.var())`**, adapting to feature dimension & scale!"
      ]
    },
    {
      "tag": "HOW",
      "heading": "Tuning `(C, gamma)` Jointly on a 2D Log-Grid Inside a Scaled Pipeline",
      "body": "Because `C` and `gamma` interact tightly (`smaller gamma lowers boundary wiggle like smaller C`), always standardize features FIRST (`otherwise giant-scale columns squash exp(-gamma d^2) to zero!`!) and run **2D `GridSearchCV`** across **`C in [0.1, 1, 10, 100]`** x **`gamma in ['scale', 0.01, 0.1, 1.0, 10.0]`**!",
      "bulletPoints": [
        "Always verify `Train vs Validation Accuracy` + **`# Support Vectors / N`** cleanly across grid.",
        "Inspect **`clf.n_support_`**: if 85% of training rows turned into SVs, **`gamma` is almost certainly TOO BIG!**",
        "Bump `cache_size=1000` in `SVC` on `10k–40k` datasets for multi-fold speedup."
      ]
    },
    {
      "tag": "WHEN",
      "heading": "Default Nonlinear Workhorse for Clean Tabular (`N < 50k`) & Spatial Data",
      "body": "Reach cleanly for **`SVC(kernel='rbf')`** whenever **`LinearSVC` confirms genuine curved/clustered structure (`e.g. spatial blobs, sensor rings, chemical compounds, digit crops`)**, `N` sits under `~50,000` rows, and features are cleanly numeric & standardized!",
      "bulletPoints": [
        "Avoid blindly on `50k`-column sparse TF-IDF text (`LinearSVC` wins accuracy + runs 1000x faster!).",
        "Avoid on massive `N = 500,000` CSVs (`switch to RBFSampler / Nystroem + LinearSVC or GBDTs like LightGBM`!).",
        "Always keep `StandardScaler()` permanently glued in front of `SVC(rbf)` via `Pipeline`."
      ]
    }
  ],
  "metaphors": [
    {
      "title": "Campfire Heat Rings (`Radius Controlled by Inverse gamma`)",
      "text": "Imagine every Support Vector lighting a radial campfire (`warm +1` or cool `-1`). **Tiny `gamma`** sets blazing wide bonfires illuminating the entire valley smoothly (`gentle broad hills`); **huge `gamma`** lights tiny matchsticks that warm strictly the 1-inch patch beneath each shoe (**brittle isolated pockets**!)."
    },
    {
      "title": "Infinite-Degree Taylor Smoothie (`(0, 1]` Safety Cap)",
      "text": "Unlike `degree = 10` polynomials that blast off toward `10^20`, `exp(-gamma ||x - z||^2)` packs **infinitely many powers cleanly inside `(0, 1]`**, giving unlimited bending smoothness without numeric overflow!"
    }
  ],
  "comparisonTable": {
    "title": "RBF Bandwidth `gamma` Spectrum (`Fixed C`)",
    "headers": [
      "`gamma` Regime",
      "Bell Radius (`sigma ~ 1/sqrt(2γ)`)",
      "Gram Matrix `K`",
      "Decision Boundary Shape",
      "Risk / Symptom"
    ],
    "rows": [
      [
        "**Tiny `gamma` (`1e-4`)**",
        "Huge (`covers entire dataset`)",
        "Near constant `~ 1` matrix",
        "Very smooth, nearly **Linear**",
        "**High Bias / Underfit** (`fails tight twists`)"
      ],
      [
        "**Optimal `gamma` (`CV Pick`)**",
        "Matches true cluster spread",
        "Clean block cluster affinities",
        "Smoothly wraps curved boundaries",
        "**Best Generalization + Low #SV**"
      ],
      [
        "**Huge `gamma` (`50.0`)**",
        "Tiny (`smaller than neighbor gap`)",
        "Approaches **Identity `I`**!",
        "**Tiny isolated bubbles (`100%` train!)**",
        "**Severe Overfit + ~100% SVs!**"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "RBF / Gaussian Kernel",
      "definition": "Radial kernel `exp(-gamma ||x - z||^2)` measuring decaying isotropic Euclidean closeness cleanly in `(0, 1]`.",
      "relevance": "Universal default non-linear SVM kernel."
    },
    {
      "term": "Bandwidth `gamma`",
      "definition": "Inverse variance `1 / (2 sigma^2)` dictating how fast Support Vector influence drops across distance.",
      "relevance": "Primary complexity knob alongside C."
    },
    {
      "term": "Infinite-Dim RKHS",
      "definition": "Explicit Taylor expansion of `exp(2 gamma x^T z)` generates an infinite orthogonal polynomial series!",
      "relevance": "Explains universal approximation power."
    },
    {
      "term": "Gram Identity Collapse",
      "definition": "Extreme `gamma -> infinity` turning `K_ij -> 0` (`i != j`) & `1` (`i == j`), memorizing rows with zero generalization!",
      "relevance": "Signature of catastrophic overfit."
    },
    {
      "term": "`gamma='scale'` vs `'auto'`",
      "definition": "`'scale'` divides by `P * X.var()` (`default, adapts to scaling!`); `'auto'` uses `1 / P`.",
      "relevance": "Always prefer 'scale' (`or explicit log grid`)!"
    },
    {
      "term": "Support Vector Islands",
      "definition": "Disconnected tiny closed pockets circling individual training dots caused by excessive `gamma`.",
      "relevance": "Visual telltale of variance explosion."
    }
  ],
  "studioMode": "kernel",
  "formulas": [
    {
      "name": "RBF Kernel Definition & Gaussian Variance Equivalence",
      "equation": "K_RBF(x, z) = exp( -gamma * ||x - z||_2^2 ) = exp( - ||x - z||^2 / (2 sigma^2) )     ==>     gamma = 1 / (2 sigma^2)",
      "note": "Strictly bounded inside **`0 < K(x, z) <= 1`**, achieving exact `1.0` iff `x == z`!"
    },
    {
      "name": "Infinite Taylor Proof Sketch (`1D Scalar Case`)",
      "equation": "exp(-g(x-z)^2) = exp(-gx^2) exp(-gz^2) * sum_{k=0..inf} (2g)^k / k! * x^k z^k  =  <phi_inf(x), phi_inf(z)>",
      "note": "Explicitly shows how RBF spans ALL infinite polynomial powers `[1, x, x^2, x^3, ...]` weighted cleanly by decaying `1 / k!`!"
    }
  ],
  "caseStudies": [
    {
      "domain": "Two-Moons Interleaving Nonlinear Manifold",
      "title": "Diagnosing Underfit vs. Island Overfit Across `gamma = 0.01, 0.8, 40`",
      "detail": "On crescent Two-Moons (`200` rows, noise `0.2`), `gamma=0.01` drew a near-straight diagonal (`86%` acc -> missed crescents); `gamma=0.8` wrapped the crisp S-curve cleanly (`98.5%` val, `18% SVs`); `gamma=40` shrunk into `89%` SVs wrapping ragged isolated test errors (`89%` val).",
      "outcome": "Joint `(C=2, gamma=0.8)` CV cleanly maximized S-curve generalization while preserving sparse SVs."
    },
    {
      "domain": "Unscaled Feature Trap (`Income vs Age`) Killing `gamma = 'auto'`",
      "title": "Why Raw Unscaled Inputs Turn RBF Into Broken `1`-NN / Identity!",
      "detail": "When `Income` spans `$10,000..$200,000`, squared difference `||x - z||^2` jumps past `10^8`, making `exp(-0.5 * 10^8) == 0.0` for EVERY distinct pair of customers (`Gram = Identity` -> majority guessing)! Wrapping `StandardScaler()` restored healthy variance `1.0` instantly.",
      "outcome": "Validation leaped from `50%` coin-flip baseline straight to `93.8%`!"
    }
  ],
  "pitfalls": [
    "Passing **unscaled data** (`like Salary 50k, Age 30`) into RBF -> `||x-z||^2` hits millions and collapses `exp(...) == 0.0` everywhere (`broken constant predictions!`)!",
    "Confusing **`gamma` vs Gaussian width `sigma`**: BIG `gamma` means **TINY narrow radius `sigma` (`Overfit!`)**, NOT wide smooth bells!",
    "Thinking **`C`** alone fixes extreme `gamma = 100` islands (`with K ~ Identity I, lower C barely spreads locality—you MUST lower gamma too!`)."
  ],
  "bestPractices": [
    "Always pair `StandardScaler()` before `SVC(kernel='rbf')` cleanly inside a `Pipeline`.",
    "Tune **`(C, gamma)` jointly** on 2D log-grids (`C: [0.1, 1, 10, 100]`, `gamma: [0.001, 0.01, 0.1, 1, 10]`).",
    "Monitor **`# Support Vectors / N`**: healthy tuned RBF usually keeps `< 35%` SVs (`climbing past 70% signals noisy overlap or excessive gamma!`)."
  ],
  "hintPrompt": "Your `SVC(kernel='rbf', C=10, gamma=25)` model has **`100.0%` Train Accuracy**, **`68.0%` Validation Accuracy**, and **`940` Support Vectors out of `1,000` training points (`94% SVs`!)**. Explain cleanly what happened geometrically to the Gram matrix `K` and how you fix it!",
  "diagnosticQuestions": [
    {
      "id": "svm14_q1",
      "scenario": "An RBF SVM reports 100% training accuracy, 65% validation accuracy, and 92% of training rows became Support Vectors. What happened inside Gram matrix K?",
      "options": [
        {
          "label": "A",
          "text": "gamma is way TOO SMALL (near linear)"
        },
        {
          "label": "B",
          "text": "gamma is way TOO LARGE: exp(-gamma ||x-z||^2) ~ 0 between distinct samples, turning K nearly into Identity I and memorizing islands!"
        },
        {
          "label": "C",
          "text": "C is way too small"
        },
        {
          "label": "D",
          "text": "Dataset needs fewer training samples"
        }
      ],
      "correct": "B",
      "explanation": "Massive gamma shrinks Gaussian similarity radius smaller than nearest-neighbor gaps, collapsing off-diagonals to 0 and forcing almost every dot to act as its own isolated SV island."
    },
    {
      "id": "svm14_q2",
      "scenario": "Why does failing to standardize features (e.g. col1 in [0, 1], col2 in [0, 100,000]) severely break RBF SVM?",
      "options": [
        {
          "label": "A",
          "text": "RBF takes log of negative columns"
        },
        {
          "label": "B",
          "text": "Massive col2 squared gaps blow up ||x - z||^2, sending exp(-gamma * ||x-z||^2) -> 0 across almost all pairs & ignoring col1 completely!"
        },
        {
          "label": "C",
          "text": "Linear weights shrink to zero"
        },
        {
          "label": "D",
          "text": "RBF requires strictly positive targets y > 0"
        }
      ],
      "correct": "B",
      "explanation": "Euclidean distance squared ||x - z||^2 amplifies large-scale coordinates quadratically, forcing exp(-...) to underflow to zero."
    }
  ],
  "labFileName": "rbf_kernel_gamma_gram_lab.py",
  "teacherNote": "Drill the **RBF `gamma = 1 / (2 sigma^2)` Inversion Rule**: **BIG `gamma` = TINY skinny spike (`Overfit Islands + ~90% SVs`); TINY `gamma` = HUGE flat blanket (`Underfit Near-Linear`)!** And run `Topic 14 Lab` cleanly so students literally see `K_rbf` approach Identity `I` as `gamma` jumps to `50`!"
};

export default function Topic14() {
  return (
    <SvmTopicShell
      {...topicData}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
