import React from "react";
import SvmTopicShell from "../../svm/SvmTopicShell";
import labCode from "./topic11_files/kernel_trick_mercer_psd_lab.py?raw";
import noteText from "./topic11_files/topic11_note.txt?raw";
import questions from "./topic11_files/topic11_questions.js";

const topicData = {
  "topicIndex": 11,
  "title": "Kernel concept",
  "badgeCategory": "Core Engine • Kernel Trick & Mercer's PSD Theorem",
  "heroSummary": "The **Kernel Trick** replaces costly explicit high-dimensional feature mappings `phi(x)^T phi(z)` inside Dual SVM with a fast scalar similarity function **`K(x, z) = <phi(x), phi(z)>`**—validated mathematically by **Mercer's Theorem** (`Symmetric & Positive Semidefinite`)!",
  "kpis": [
    {
      "label": "Kernel Definition",
      "value": "K(x, z) = <φ(x), φ(z)>",
      "sub": "Implicit dot product in RKHS"
    },
    {
      "label": "Mercer Condition",
      "value": "Symmetric + PSD (λ >= 0)",
      "sub": "All eigenvalues of Gram K >= 0"
    },
    {
      "label": "Speed Gain",
      "value": "O(P) vs O(P^d / inf)",
      "sub": "Bypass explicit lifting entirely"
    },
    {
      "label": "Non-Vector Reach",
      "value": "Strings, Graphs, DNA",
      "sub": "Any domain with PSD similarity!"
    }
  ],
  "whatWhyHowWhen": [
    {
      "tag": "WHAT",
      "heading": "Computing High-Dimensional Dot Products Without Ever Entering High-D!",
      "body": "Recall Dual SVM optimization (`Topic 5`) and test prediction (`Topic 4`) ONLY access input vectors through pairwise inner products **`x_i^T x_j`**! Swapping every dot product `x^T z` cleanly for **`K(x, z)`** evaluates similarity **as if** points lived in `phi(x)` space—without ever allocating a single lifted coordinate vector!",
      "bulletPoints": [
        "Example: `(x^T z)^2` in `R^2` costs **2 multiplications + 1 square (`O(2)`)**, yet equals exact `3D` dot `<[x1^2, sqrt(2)x1x2, x2^2], [z1^2, sqrt(2)z1z2, z2^2]>`!",
        "Gaussian RBF `exp(-gamma ||x - z||^2)` even evaluates inner product inside an **infinite-dimensional RKHS** in `O(P)` time!",
        "Kernels cleanly decouple **Geometry / Similarity Domain** from **Convex Optimizer (`SMO`)**!"
      ]
    },
    {
      "tag": "WHY",
      "heading": "Why Mercer's Theorem Keeps Dual Optimization Convex & Safe",
      "body": "Can you plug ANY random distance or function (`e.g. negative cosine or sigmoid with bad weights`) into `K(x, z)`? **No!** **Mercer's Theorem** guarantees `K(x, z)` corresponds to a genuine Hilbert-space inner product `<phi(x), phi(z)>` **iff** for every finite dataset, Gram Matrix `K_ij = K(x_i, x_j)` is **Symmetric (`K = K^T`)** and **Positive Semidefinite (`v^T K v >= 0`, zero negative eigenvalues)**!",
      "bulletPoints": [
        "Non-PSD similarity breaks concavity of Dual QP -> SMO solver fails or gets stuck non-convex!",
        "Valid PSD kernels compose cleanly: **sum `K1 + K2`**, **positive scaling `c * K` (`c > 0`)**, **product `K1 * K2`**, and **`exp(K)`** stay 100% valid PSD!",
        "`Sigmoid / Tanh` kernel is NOT PSD for all parameters (`explaining why tanh SVC often trails RBF/Poly!`)."
      ]
    },
    {
      "tag": "HOW",
      "heading": "Representer Theorem & Building Custom Domain Kernels",
      "body": "By the **Representer Theorem**, optimal solution in any infinite-D Reproducing Kernel Hilbert Space (**RKHS**) collapses strictly to a finite linear kernel sum **`f*(x) = Σ_{i=1..N} alpha_i y_i K(x_i, x) + b`**! Users can plug precomputed custom `N x N` Gram matrices straight into `SVC(kernel='precomputed')`!",
      "bulletPoints": [
        "Precompute symmetric PSD pairwise `K_train` (`(N_tr, N_tr)`) and `K_test` (`(N_te, N_tr)`).",
        "Check `np.linalg.eigvalsh(K).min() >= -1e-9` before deploying any custom domain kernel!",
        "Scale numeric features strictly BEFORE computing standard Euclidean / polynomial kernels."
      ]
    },
    {
      "tag": "WHEN",
      "heading": "Kernelized Dual vs. Primal Linear Trade-Off",
      "body": "Use the **Kernel Trick** cleanly whenever non-linear curved patterns (`RBF / Poly`) or exotic structured inputs (`DNA k-mers, graph kernels`) defeat flat hyperplanes AND **`N <= ~50,000`** (`fitting O(N^2) Gram storage`).",
      "bulletPoints": [
        "Best fit: `N < 50k`, rich curved geometry, structured biological/text similarity matrices.",
        "Skip Kernels when `N > 100k` or wide linear TF-IDF (`use LinearSVC or RBFSampler Nyström approximation!`).",
        "Always benchmark **Linear -> Poly -> RBF** cleanly on CV rather than worshipping complexity."
      ]
    }
  ],
  "metaphors": [
    {
      "title": "Comparing Two Friends via Shared Tastes (`Skip Listing 1,000,000 Traits`)",
      "text": "To score similarity between two movies (`x` and `z`), you don't need to print an endless spreadsheet listing 10 million micro-features and multiply every row—one compact rule **`K(x, z)`** measures their overlap directly in one shot!"
    },
    {
      "title": "Mercer Check as Legal Currency Minting (`v^T K v >= 0`)",
      "text": "Mercer's Theorem checks whether a similarity score actually obeys real Euclidean geometry (`all squared lengths >= 0`, zero imaginary triangle lengths!). Fake non-PSD similarities trigger mathematical debt (`non-convex QP crashes`)."
    }
  ],
  "comparisonTable": {
    "title": "Kernel Validity (`Mercer Algebra`) & Composition Rules",
    "headers": [
      "Kernel Operation / Candidate",
      "Valid Mercer Kernel?",
      "Proof / Algebraic Basis"
    ],
    "rows": [
      [
        "**`K_1(x,z) + K_2(x,z)`** (`sum`)",
        "**Yes (Guaranteed)**",
        "Direct concatenation of feature vectors `[phi_1(x), phi_2(x)]`"
      ],
      [
        "**`c * K(x,z)` with `c > 0`**",
        "**Yes (Guaranteed)**",
        "Feature map scales cleanly by `sqrt(c) * phi(x)`"
      ],
      [
        "**`K_1(x,z) * K_2(x,z)`** (`product`)",
        "**Yes (Guaranteed)**",
        "Tensor outer-product features `phi_1(x) (x) phi_2(x)`"
      ],
      [
        "**`K_1(x,z) - K_2(x,z)`** (`subtraction!`)",
        "**NOT Always (`Danger!`)**",
        "Can easily yield negative eigenvalues breaking PSD!"
      ],
      [
        "**`tanh(k * x^T z + c)`** (`Sigmoid Kernel`)",
        "**Conditional (`Often Non-PSD`!)**",
        "Violates strict Mercer condition for many `(k, c)` pairs!"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Kernel Function `K(x, z)`",
      "definition": "Symmetric scalar function equal to inner product `<phi(x), phi(z)>` in an implicit Hilbert space.",
      "relevance": "Powers non-linear SVM without explicit lift."
    },
    {
      "term": "Kernel Trick",
      "definition": "Substituting every `x_i . x_j` dot product inside Dual SVM cleanly with `K(x_i, x_j)`.",
      "relevance": "Enables infinite-D separation in O(P) per eval."
    },
    {
      "term": "Mercer's Theorem",
      "definition": "Necessary & sufficient check (`symmetry + all Gram eigenvalues >= 0`) proving `K` is an authentic inner product.",
      "relevance": "Keeps Dual QP globally concave & convergent."
    },
    {
      "term": "Gram Matrix (`K_mat`)",
      "definition": "Square `N x N` matrix holding all pairwise evaluations `K_ij = K(x_i, x_j)`.",
      "relevance": "Main O(N^2) memory bottleneck of kernel SVM."
    },
    {
      "term": "RKHS",
      "definition": "Reproducing Kernel Hilbert Space where evaluation functional `f(x) = <f, K(., x)>` stays bounded & smooth.",
      "relevance": "Theoretical home of infinite-D RBF SVMs."
    },
    {
      "term": "Representer Theorem",
      "definition": "Proves optimal regularized solution across even infinite-D RKHS always lies strictly inside finite span `Σ alpha_i K(x_i, .)`.",
      "relevance": "Guarantees finite N-term exact kernel sum!"
    }
  ],
  "studioMode": "kernel",
  "formulas": [
    {
      "name": "Exact Algebraic Identity (`No Explicit Expansion Needed!`)",
      "equation": "phi(x) = [x_1^2, sqrt(2) x_1 x_2, x_2^2]    ==>    <phi(x), phi(z)> = x_1^2 z_1^2 + 2 x_1 z_1 x_2 z_2 + x_2^2 z_2^2 = (x^T z)^2",
      "note": "Notice RHS takes ONLY `2` multiplies + `1` add + `1` square—identical numerical result!"
    },
    {
      "name": "Mercer Positive Semidefiniteness (PSD) Condition",
      "equation": "K_ij = K(x_i, x_j) = K_ji   AND   c^T K c = sum_{i,j} c_i c_j K(x_i, x_j) >= 0   for ALL real vectors c",
      "note": "Test computationally via symmetric eigenvalue check: `min(eigvalsh(K)) >= -1e-10`."
    }
  ],
  "caseStudies": [
    {
      "domain": "Bioinformatics DNA Protein Binding (`String Kernel`)",
      "title": "Applying Precomputed Spectrum Kernel Without Numeric Columns",
      "detail": "Short protein strings (`M, K, A, G, ...`) vary cleanly in length and resist fixed CSV columns. Counting shared k-mer subsequences (`Spectrum Kernel`) produces a valid symmetric PSD `N x N` matrix passed cleanly into `SVC(kernel='precomputed')`!",
      "outcome": "Predicts DNA-binding sites directly from raw sequences with zero feature hand-hacking."
    },
    {
      "domain": "Validating a Custom Blended Multimodal Kernel (`Tabular + Text`)",
      "title": "Summing Weighted PSD Kernels (`0.6 K_tab + 0.4 K_text`)",
      "detail": "Combining normalized numeric patient labs (`RBF`) with doctor notes (`Linear TF-IDF`) using convex non-negative kernel addition stays 100% Mercer-valid without distorting feature scaling.",
      "outcome": "Cleanly beats either single modality alone (`+4.8%` AUC lift)."
    }
  ],
  "pitfalls": [
    "Thinking the Kernel Trick **is an SVM algorithm itself** (`NO! Kernel Trick works across Kernel Ridge, Kernel PCA, Gaussian Processes, & RVMs too!`).",
    "Subtracting or multiplying by negative scalars (`e.g. K_1 - K_2` or `-exp(-||x-z||^2)`) -> **destroys PSD cleanly and breaks QP convexity**!",
    "Passing a test-vs-test square matrix (`(N_te, N_te)`) to `SVC(kernel='precomputed').predict()` (`WRONG! Predict expects rectangular (N_test, N_train) similarity against training rows!`)."
  ],
  "bestPractices": [
    "Verify custom kernels strictly check **symmetry** + **PSD (`min eig >= 0`)** on diverse inputs before trusting Dual solvers.",
    "Normalize kernel scales cleanly (`cosine / unit-diagonal normalization K(x,z) / sqrt(K(x,x)K(z,z))`) when summing heterogeneous modality kernels.",
    "Use **`Nyström` approximation (`Nystroem`)** + **`LinearSVC`** whenever `N` exceeds `~40,000` rows to escape `O(N^2)` Gram matrix bottlenecks."
  ],
  "hintPrompt": "Compute `phi(x) . phi(z)` explicitly for `x = (1, 2), z = (3, -1)` under `phi(u) = [u_1^2, sqrt(2) u_1 u_2, u_2^2]`, AND check `(x . z)^2` directly! Do both paths return the exact identical scalar?",
  "diagnosticQuestions": [
    {
      "id": "svm11_q1",
      "scenario": "Why MUST a valid SVM kernel Gram matrix K be Positive Semidefinite (Mercer's Theorem)?",
      "options": [
        {
          "label": "A",
          "text": "So every matrix entry stays strictly negative"
        },
        {
          "label": "B",
          "text": "It guarantees K_ij = <phi(x_i), phi(x_j)> in a genuine Hilbert space, keeping the Dual QP convex/concave with a unique global optimum!"
        },
        {
          "label": "C",
          "text": "It eliminates Support Vectors cleanly"
        },
        {
          "label": "D",
          "text": "It converts multiclass into binary automatically"
        }
      ],
      "correct": "B",
      "explanation": "Without PSD (all eigenvalues >= 0), quadratic term -0.5 alpha^T Q alpha fails concavity, breaking dual optimality."
    },
    {
      "id": "svm11_q2",
      "scenario": "If K_1(x, z) and K_2(x, z) are both valid Mercer PSD kernels, which of the following operations is NOT guaranteed to remain a valid Mercer kernel?",
      "options": [
        {
          "label": "A",
          "text": "K_1(x, z) + K_2(x, z)"
        },
        {
          "label": "B",
          "text": "3.5 * K_1(x, z)"
        },
        {
          "label": "C",
          "text": "K_1(x, z) * K_2(x, z)"
        },
        {
          "label": "D",
          "text": "K_1(x, z) - 2.0 * K_2(x, z)"
        }
      ],
      "correct": "D",
      "explanation": "Sums, positive scalars, and products preserve PSD closure; subtraction can create negative eigenvalues."
    }
  ],
  "labFileName": "kernel_trick_mercer_psd_lab.py",
  "teacherNote": "Have every student compute `phi(x) . phi(z)` vs `(x . z)^2` by hand on `(1, 2)` and `(3, -1)` right now: `(1*9 + 2*(1*2)*(3*-1) + 4*1) = 9 - 12 + 4 = 1`, while `(1*3 + 2*-1)^2 = (3 - 2)^2 = 1^2 = 1`! Nothing explains the **Kernel Trick** faster than matching `1 == 1` by hand."
};

export default function Topic11() {
  return (
    <SvmTopicShell
      {...topicData}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
