import React from "react";
import NeuralNetTopicShell from "../../neural-networks/NeuralNetTopicShell";
import labCode from "./topic8_files/weighted_sum_variance_and_dot_lab.py?raw";
import noteText from "./topic8_files/topic8_notes.txt?raw";
import questions from "./topic8_files/topic8_faqs.json";

const TOPIC_DATA = {
  "topicIndex": 8,
  "title": "Weighted sum",
  "badgeCategory": "Affine Hyperplane Engine • Dot Products, Vectorized Z = XW + b & Cosine Similarity",
  "heroSummary": "The **Weighted Sum (`z = w_1 x_1 + w_2 x_2 + ... + w_D x_D + b`)** is the universal linear collector inside every layer—computing **signed alignment (`||w|| ||x|| cos theta + b`)** between inputs and learned templates, vectorizing whole batches cleanly as **`Z = X @ W + b`**, and slicing space along flat **decision hyperplanes**!",
  "kpis": [
    {
      "label": "Scalar Form",
      "value": "z = sum(w_i * x_i) + b",
      "sub": "Linear evidence accumulator before activation"
    },
    {
      "label": "Geometric Meaning",
      "value": "||w||*||x||*cos(th) + b",
      "sub": "Template similarity matching + signed margin!"
    },
    {
      "label": "Batch Vector Form",
      "value": "Z = X @ W + b",
      "sub": "Single GEMM multiply computes all B*H sums!"
    },
    {
      "label": "Zero Contour",
      "value": "w^T x + b = 0",
      "sub": "Exact flat separating hyperplane orthogonal to w"
    }
  ],
  "whatWhyHowWhen": [
    {
      "tag": "WHAT",
      "heading": "Affine Linear Collector: Weighted Dot Product Plus Broadcast Bias",
      "body": "Inside every single neuron, before any nonlinear Sigmoid or ReLU curve applies, raw evidence combines linearly via the **Weighted Sum `z = sum_{i=1}^D w_i x_i + b`**. Look at its algebraic beauty: **`w^T x = ||w|| ||x|| cos(theta)`** measures **how strongly input `x` aligns with the neuron's learned filter pattern `w`**! When `x` matches template `w` (`angle ~ 0 deg`), `z` spikes sharply positive; orthogonal (`90 deg`) yields `0`; opposite (`180 deg`) drops sharply negative!",
      "bulletPoints": [
        "Every column `W[:, k]` of a dense weight matrix IS literally **Neuron `k`'s learned template detector**!",
        "Across a whole mini-batch `X (B, D)`, `Z = X @ W + b` executes **all `B * H` weighted sums simultaneously** in one hardware matrix operation."
      ]
    },
    {
      "tag": "WHY",
      "heading": "Why Weighted Sums Alone Are Expressively Trapped Without Nonlinear Activations",
      "body": "Look at what weighted sums can and CANNOT compute: because `z(x)` is a strictly flat **hyperplane (`linear combination`)**, its sensitivity `dz / dx_i = w_i` stays **100% constant everywhere (`no conditional feature interactions!`)**. Weighted sums cannot multiply `x_1 * x_2`, threshold intervals `1 < x < 3`, or separate XOR diagonals—that's why Weighted Sum ALWAYS forms **Stage 1**, paired immediately with **Stage 2 (`Activation` — next topic!)**!",
      "bulletPoints": [
        "Without normalizing large inputs `x`, `z` scales linearly huge (`variance = D * var(w) * var(x)`!), saturating downstream curves.",
        "Notice **`z = 0` divides space evenly**, while `z / ||w||` gives exact Euclidean perpendicular distance to that separating hyperplane!"
      ]
    },
    {
      "tag": "HOW",
      "heading": "Matrix Shape Hygiene: Row-Batch (`X @ W + b`) vs. Column-Vector (`W x + b`)",
      "body": "Two textbook notations coexist everywhere in ML literature—know how to translate fluently between them: **(1) Textbook Column Convention**: single sample `x (D, 1)`, weights `W (H, D)`, `z = W @ x + b` -> `(H, 1)`; **(2) Framework Batch Convention (`NumPy / Keras / PyTorch Linear`)**: batch `X (B, D)`, weight `W (D, H)`, `Z = X @ W + b` (`where b shape (H,) broadcasts identically onto every sample row!`).",
      "bulletPoints": [
        "Transpose Identity: **`(W_col @ x)^T == x^T @ W_col^T`**, explaining why PyTorch wraps `nn.Linear` weights as `X @ W_stored.T + b`!",
        "Watch **Variance Explosion Rule**: summing `D` independent unit inputs weighted by `sigma_w` yields **`Var(z) = D * sigma_w^2`**!"
      ]
    },
    {
      "tag": "WHEN",
      "heading": "Exploiting Weighted Sum Variance Laws (`Variance-Preserving Scale`) & Template Probes",
      "body": "Control weighted sum variance explicitly: whenever input dimension `D` jumps (`e.g. D = 10 -> 1,000`), shrink random weight std-dev by **`1 / sqrt(D)`** so **`Var(sum_{i=1}^D w_i x_i) = D * (1/D) = 1.0`** stays invariant cleanly across arbitrary widths! And remember you can inspect **learned `W[:, k]` reshaped back into `28x28` pixels** right after training MNIST to literally *see* each neuron's weighted template!",
      "bulletPoints": [
        "Huge unclipped `z > 20` before Softmax/Sigmoid triggers numerical stabilization checks (`logsumexp`).",
        "Even Self-Attention in Transformers is fundamentally normalized weighted sums over Value vectors (`softmax(QK^T / sqrt(d_k)) V`)!"
      ]
    }
  ],
  "metaphors": [
    {
      "title": "Weighted Exam Rubric Combining Homework, Midterm & Final (`z = 0.2*HW + 0.3*Mid + 0.5*Fin + Bonus`)",
      "text": "Each component score `x_i` multiplies by its rubric weight `w_i`, adding curve adjustment `b`. Every linear combination `z` is literally a custom weighted scorecard evaluated simultaneously across an entire class (`matrix multiply`)!"
    },
    {
      "title": "Pattern Stencil Matching (`Dot Product = Geometric Overlap`)",
      "text": "Maximizing `w^T x` happens when vector `x` points cleanly parallel to pattern vector `w`—making every neuron's weighted sum a similarity radar!"
    }
  ],
  "comparisonTable": {
    "title": "Weighted Sum Conventions & Variance Scaling Across ML",
    "headers": [
      "Context / Notation",
      "Matrix Formula",
      "Tensor Shapes",
      "Key Property / Variance"
    ],
    "rows": [
      [
        "**Single Neuron Scalar**",
        "`sum_{i=1}^D w_i x_i + b`",
        "`w:(D,), x:(D,) -> scalar`",
        "Equals `||w|| ||x|| cos(theta) + b`"
      ],
      [
        "**Textbook Column Vector**",
        "`z = W x + b`",
        "`W:(H, D) @ (D, 1) -> (H, 1)`",
        "Rows of `W` = each neuron's weights"
      ],
      [
        "**NumPy / DL Batch Row**",
        "`Z = X @ W + b`",
        "`X:(B, D) @ W:(D, H) + (H,)`",
        "Columns of `W` = each neuron's weights"
      ],
      [
        "**Width-Normalized Scaling**",
        "`Var(w) = 1 / D` (`or 2/D`)",
        "`Var(z) = D * (1/D) * 1 = 1.0`",
        "Keeps `z` variance invariant to layer width `D`!"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Weighted Sum (Pre-Activation z)",
      "definition": "Linear combination sum(w_i * x_i) + b computed by multiplying inputs with weights before applying activation.",
      "relevance": "Accumulates total positive vs inhibitory evidence per neuron."
    },
    {
      "term": "Affine Transformation",
      "definition": "Linear matrix multiplication plus constant translation offset (X @ W + b).",
      "relevance": "Generalizes y = mx + c cleanly to arbitrary dimensions."
    },
    {
      "term": "Template Alignment (Dot Product)",
      "definition": "Geometric projection w^T x = ||w|| ||x|| cos(theta) peeking when input matches weight pattern direction.",
      "relevance": "Intuition behind why first-layer weights look like edge/digit stencils."
    },
    {
      "term": "Sum Variance Law (D * Var(w))",
      "definition": "Summing D independent zero-mean unit-variance inputs yields variance D * Var(w).",
      "relevance": "Exact derivation proving why Xavier/He divide weight variance by D."
    }
  ],
  "studioMode": "forward",
  "formulas": [
    {
      "name": "Geometric Similarity & Variance Scaling Across Input Width D",
      "equation": "z = w^T x + b = ||w||_2 ||x||_2 cos(theta) + b     |     Var(sum_{i=1}^D w_i x_i) = D * Var(w) * Var(x)",
      "note": "Setting **`Var(w) = 1 / D`** cancels width multiplier `D` identically (`Var(z) == 1.0` for `D=10` OR `D=10,000`!)."
    }
  ],
  "caseStudies": [
    {
      "domain": "Empirical Sum-Variance Law Verification (`D = 10` vs `D = 2,000`: Unscaled vs `1/sqrt(D)`)",
      "title": "Proving `Z = X @ W` Spread Explodes as `sqrt(D) = 44.7` Without Scaling vs Exact `1.00` With `1/sqrt(D)`!",
      "detail": "Sampling `X ~ N(0, 1)` across `D = 2,000` dimensions with unscaled `w ~ N(0, 1)` explodes weighted sum std-dev to **`~44.7`** (`saturating Sigmoid completely!`). Dividing `w` cleanly by `sqrt(2000)` locks `std(z)` rock-steady at exact **`1.00`** (`identical for D = 10 and D = 2,000`!), plus **BLAS matrix multiply matches naive dot-product loops to `10^-13`**!",
      "outcome": "Makes matrix multiplication variance scaling concrete and memorable."
    }
  ],
  "pitfalls": [
    "Summing `D = 1,000` random `N(0, 1)` weights WITHOUT dividing by `sqrt(D)` (`immediate activation saturation`!).",
    "Confusing **Column-Convention `W (H, D)`** and **Batch Row-Convention `W (D, H)`** shapes when multiplying arrays (`ValueError: matmul mismatch!` ).",
    "Thinking **Weighted Sums alone (`without bias +b` or `activation f(z)`)** can bend or translate arbitrarily."
  ],
  "bestPractices": [
    "Explicitly annotate tensor shapes (`(B, D) @ (D, H) -> (B, H)`) in comments beside every layer matrix multiply.",
    "Always scale initial weights inversely with **`sqrt(D_in)`** so weighted sums keep unit scale regardless of width.",
    "Standardize inputs `x` first so no single column scale hijacks weighted sums."
  ],
  "hintPrompt": "You sum `D = 400` independent standardized zero-mean unit-variance features (`x_i ~ N(0, 1)`) using weights `w_i ~ N(0, sigma^2)`. What exact standard deviation `sigma` guarantees weighted sum **`z = sum(w_i * x_i)`** also keeps exact **`Var(z) = 1.0`**?",
  "diagnosticQuestions": [
    {
      "id": "nn8_q1",
      "scenario": "If inputs x_i are zero-mean unit-variance across D = 100 dimensions and initial weights draw i.i.d. from N(0, sigma_w^2), what is Var(sum w_i x_i)?",
      "options": [
        {
          "label": "A",
          "text": "sigma_w^2"
        },
        {
          "label": "B",
          "text": "100 * sigma_w^2 (variance scales linearly with input fan-in D, requiring sigma_w = 1/sqrt(100) = 0.1 to hold Var(z) = 1!)"
        },
        {
          "label": "C",
          "text": "sigma_w^2 / 100"
        },
        {
          "label": "D",
          "text": "100^2 * sigma_w^2"
        }
      ],
      "correct": "B",
      "explanation": "Independent variances add linearly: sum_{i=1}^D Var(w_i x_i) = D * Var(w) * Var(x) = D * sigma_w^2."
    },
    {
      "id": "nn8_q2",
      "scenario": "Geometrically, when does weighted dot product w^T x reach its maximum for fixed lengths ||w|| and ||x||?",
      "options": [
        {
          "label": "A",
          "text": "When x is orthogonal (90 deg) to w"
        },
        {
          "label": "B",
          "text": "When x points strictly parallel (0 deg, cos = +1) along template vector w!"
        },
        {
          "label": "C",
          "text": "When x points opposite (-w, 180 deg)"
        },
        {
          "label": "D",
          "text": "When ||x|| = 0"
        }
      ],
      "correct": "B",
      "explanation": "Dot product w^T x = ||w|| ||x|| cos(theta) peaks at cos(0) = +1 when input aligns directly with weight template."
    }
  ],
  "teacherNote": "Prove BOTH Weighted Sum properties cleanly inside `Topic 8 Lab`: **(1) Exact Variance Law `std(X@w)` exploding to `~sqrt(2000) = 44.7` vs `1/sqrt(D)` locking at `1.00`**, AND **(2) Exact Matrix Equivalence `(X @ W + b) == Column (W.T @ x_i + b)` + Cosine Alignment Check!**"
};

export default function Topic8() {
  return (
    <NeuralNetTopicShell
      {...TOPIC_DATA}
      labCode={labCode}
      labFileName="weighted_sum_variance_and_dot_lab.py"
      noteText={noteText}
      questions={questions}
    />
  );
}
