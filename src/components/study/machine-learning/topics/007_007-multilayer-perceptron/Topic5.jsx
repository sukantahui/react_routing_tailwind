import React from "react";
import MLPTopicShell from "../../mlp/MLPTopicShell";
import labCode from "./topic5_files/mlp_forward_variance_and_broadcast_lab.py?raw";
import noteText from "./topic5_files/topic5_notes.txt?raw";
import questions from "./topic5_files/topic5_faqs.json";

const TOPIC_DATA = {
  "topicIndex": 5,
  "title": "Forward propagation in MLP",
  "badgeCategory": "Matrix Recurrence Engine • Batch GEMM (B x H), Shape Audit & Activation Variance Drift",
  "heroSummary": "**Forward Propagation in an MLP** turns multi-layer equations cleanly into a **vectorized batch matrix recurrence**: **`A^(0) = X`, `Z^(l) = A^(l-1) @ W^(l) + b^(l)`, `A^(l) = f^(l)(Z^(l))`**—processing whole `(B, D)` batches concurrently, enforcing exact **shape alignment**, and monitoring **hidden activation variance across depth (`He vs Bad Scaling`)**!",
  "kpis": [
    {
      "label": "Layer Recurrence",
      "value": "Z = A_prev@W + b",
      "sub": "Vectorized (B, n_prev)@(n_prev, n_cur) + (n_cur,)"
    },
    {
      "label": "Bias Broadcast",
      "value": "(B, H) + (H,) -> (B, H)",
      "sub": "Identical offset b added to every batch sample row!"
    },
    {
      "label": "Depth Memory Cost",
      "value": "O(B * sum n_l)",
      "sub": "Cached (Z^(l), A^(l)) awaits Backprop backward pass"
    },
    {
      "label": "Step-0 Variance Law",
      "value": "Var(A^(l)) ~ Var(A^0)",
      "sub": "He/Xavier keeps deep signal std ~1 vs explode/vanish!"
    }
  ],
  "whatWhyHowWhen": [
    {
      "tag": "WHAT",
      "heading": "Exact Vectorized Loop Driving Predictions From Input `X` to Output `A^(L)`",
      "body": "Look how elegantly any depth-`L` MLP writes in **5 clean lines of vectorized matrix code**: initialize `A = X` (`shape (B, n_0)`). Loop `for l in range(L)`: compute **`Z = A @ W[l] + b[l]`**, cache **`(A, Z)`** cleanly on a training stack (`ignored during no_grad inference!`), apply **`A = activation[l](Z)`**, and emit final predictions `A`! Every batch row passes concurrently through dense BLAS hardware.",
      "bulletPoints": [
        "Notice **Broadcast Addition `+ b[l]`**: `1D` vector `(n_l,)` aligns automatically across trailing dimension `axis=-1` of `(B, n_l)`!",
        "During inference (`eval + no_grad`), keep zero cache array overhead (`O(1)` activation reuse)."
      ]
    },
    {
      "tag": "WHY",
      "heading": "Why Tracking Per-Layer Statistics During Forward Passes Catches Deep Training Bugs Fast",
      "body": "Before updating a single weight on a brand-new `4+`-layer MLP, run **1 dummy Forward Pass** and print `(mean, std, dead_fraction)` of `A^(1), A^(2), ..., A^(L)`! What catastrophic bugs surface in `0.1` seconds? **(1) Exploding Forward Variance (`1.0 -> 25 -> 600 -> NaN` from unscaled weights)**, **(2) Vanishing Forward Variance (`1.0 -> 0.2 -> 0.04 -> 0.001` from too-tiny weights)**, and **(3) Dead Layer Collapse (`all zeros from mis-signed biases`)**!",
      "bulletPoints": [
        "**Karpathy Activation Histogram Check**: healthy initial hidden layers keep **`std ~ 0.6–1.4`** cleanly across ALL layers!",
        "With **BatchNorm (`Z_bn = (Z - mu)/sd`)**, layer variance auto-corrects toward `1.0` even under slightly mis-scaled weights!"
      ]
    },
    {
      "tag": "HOW",
      "heading": "Step-by-Step Cache Structure Bridging Forward Propagation Straight Into Backpropagation",
      "body": "Why does training cache **BOTH pre-activation `Z^(l)` AND post-activation input `A^(l-1)`** inside each layer tuple? Look directly at Backprop's two formulas: **`dW^(l) = A^(l-1).T @ dZ^(l)`** (`needs incoming input A^(l-1)!`) and **`dZ^(l) = dA^(l) * f'(Z^(l))`** (`needs pre-activation Z^(l)!`). Together, caching `(A^(l-1), Z^(l))` lets backward sweeps compute every gradient in ONE backward pass without recomputing dot products!",
      "bulletPoints": [
        "**Exception (`Sigmoid/Tanh`)**: derivative `a*(1-a)` or `(1-a^2)` reuses post-activation `A^(l)` directly (`no need to cache Z^(l)` separately!).",
        "ReLU slope `(Z > 0)` uses exact sign of `Z^(l)` cleanly."
      ]
    },
    {
      "tag": "WHEN",
      "heading": "Debugging Matrix Shape & Broadcast Bugs Immediately Inside MLP Forward Passes",
      "body": "Explicitly insert **`assert`** shape checks during development (`assert A.ndim == 2`, `assert W.shape == (in_dim, out_dim)`, `assert b.shape == (out_dim,)`). Avoid dangerous silent 1D numpy broadcasting bugs (`e.g. (32,) + (32, 1) -> silent unintended (32, 32) outer matrix!!`) by ALWAYS maintaining strict 2D `(B, Width)` shapes (`reshape(-1, 1)` for 1-output targets & logits!).",
      "bulletPoints": [
        "The **`(N,) + (N, 1) -> (N, N)` silent outer-broadcast** is the most notorious subtle NumPy ML bug (`turns scalar vector residuals into gigantic N x N error tables silently!`).",
        "Enforcing `(B, 1)` everywhere prevents shape drift cleanly."
      ]
    }
  ],
  "metaphors": [
    {
      "title": "Multi-Stage Water Pipes Maintaining Exact Pressure (`1.0 atm -> 1.0 atm -> 1.0 atm`)",
      "text": "Too-wide valves (`unscaled init`) burst pipes (`NaN`); pinched valves (`tiny init`) trickle to zero drops by Floor 5 (`vanishing activations`). **He Initialization** calibrates valve diameters across every floor so pressure holds crisp `~1.0` cleanly from basement to roof!"
    }
  ],
  "comparisonTable": {
    "title": "Per-Layer Forward Cache & Shape Blueprint (`Batch Size B`)",
    "headers": [
      "Component",
      "Exact Shape",
      "Saved in Train Cache?",
      "Consumed By Later Step"
    ],
    "rows": [
      [
        "**Incoming `A^(l-1)`**",
        "`(B, n_{l-1})`",
        "**Yes**",
        "`dW^(l) = A^(l-1).T @ dZ^(l)` in Backprop"
      ],
      [
        "**Weight `W^(l)`**",
        "`(n_{l-1}, n_l)`",
        "Model parameter (live)",
        "Multiplies `A^(l-1)` forward & `dZ^(l)` backward"
      ],
      [
        "**Bias `b^(l)`**",
        "`(n_l,)` (broadcast row-wise)",
        "Model parameter (live)",
        "`db^(l) = sum(dZ^(l), axis=0)`"
      ],
      [
        "**Pre-Activation `Z^(l)`**",
        "`(B, n_l)`",
        "**Yes** (or via `A^(l)`)",
        "`dZ^(l) = dA^(l) * f'(Z^(l))` local slope!"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Forward Cache",
      "definition": "Per-layer stored tuple (A^(l-1), Z^(l)) retained during training forward pass for reverse-mode gradient evaluation.",
      "relevance": "Enables O(1) pass backprop cost without re-evaluating layer dot products."
    },
    {
      "term": "Bias Broadcasting",
      "definition": "NumPy/PyTorch automatic expansion adding a 1D (n_out,) bias vector identically across every batch row of (B, n_out).",
      "relevance": "Keeps bias updates compact without duplicating bias rows in memory."
    },
    {
      "term": "1D-2D Outer Broadcast Bug",
      "definition": "Silent error where adding a 1D array (N,) to a 2D column (N, 1) explodes into an unintended (N, N) matrix.",
      "relevance": "Always keep targets and single-unit outputs explicitly shaped (B, 1) or cleanly 1D."
    },
    {
      "term": "Activation Variance Drift",
      "definition": "Compound shrinking or exploding of hidden tensor std-dev across depth caused by mismatched weight initialization variance.",
      "relevance": "Diagnosed instantly via a single Step-0 Forward stats audit."
    }
  ],
  "studioMode": "forward",
  "formulas": [
    {
      "name": "Complete Multi-Layer Forward Vector Recurrence & Variance Conservation",
      "equation": "A^(0) = X   |   Z^(l) = A^(l-1) @ W^(l) + b^(l)   |   A^(l) = f^(l)(Z^(l))     =>     Std(A^(l)) ~ Std(X)  under He Init!",
      "note": "Always enforce `assert Z.shape == (B, n_l)` and verify finite `np.isfinite(Z).all()` across deep chains."
    }
  ],
  "caseStudies": [
    {
      "domain": "6-Layer Forward Signal Audit (`0.1x Under-Init` vs `He Init` vs `3x Over-Init`) Across Width `128`",
      "title": "Measuring Activation Std-Dev Drift at Layer 6: `1e-6` (Dead) vs `~1.0` (Healthy He) vs `> 1e+4` (Exploding)!",
      "detail": "Propagating `(256, 128)` unit-normal `X` through **6 ReLU dense layers (`width 128`)**: shrinking std to `0.5 * sqrt(2/128)` collapses Layer-6 std down near **`~0.015`** (`vanishing!`); stretching to `2.0 * sqrt(2/128)` rockets Layer-6 std past **`~64.0+`** (`exploding!`); exact **He `sqrt(2/128)`** stabilizes all 6 layers right around **`~0.90–1.10`** cleanly!",
      "outcome": "Quantifies exact forward propagation stability governed by weight scale."
    }
  ],
  "pitfalls": [
    "Mixing 1D `(B,)` predictions with 2D `(B, 1)` ground-truth targets inside `P - y`, triggering silent **`(B, B)` matrix explosion** (`catches bugs 10x harder later!` ).",
    "Running `Training` forward cache inside **Validation Loops (`forgetting no_grad`)**, leaking VRAM across batches cleanly.",
    "Passing unstandardized `[0..1000]` inputs straight into Layer 1 without watching first-layer logit explosion."
  ],
  "bestPractices": [
    "Enforce strict 2D `(B, Width)` tensor invariants at EVERY layer transition via shape assertions.",
    "Run a **1-second Step-0 Forward Statistics Audit (`mean, std` per layer)** whenever increasing depth past `3` layers.",
    "Cache only `(A_prev, Z)` (`or A_cur` for Sigmoid/Tanh) during training; discard caches cleanly in inference."
  ],
  "hintPrompt": "In NumPy, suppose `P` has shape `(32, 1)` (from `A @ W_out + b_out`) and `y` accidentally holds shape `(32,)` (`1D flat labels`). Evaluate `(P - y).shape` mentally! Why is `(32, 32)` such a dangerous silent bug vs `ValueError`?",
  "diagnosticQuestions": [
    {
      "id": "mlp5_q1",
      "scenario": "Why does `MLP Forward Propagation` during training cache incoming A^(l-1) AND pre-activation Z^(l) for every layer?",
      "options": [
        {
          "label": "A",
          "text": "To plot histograms only"
        },
        {
          "label": "B",
          "text": "Because Backpropagation computes dW^(l) = A^(l-1).T @ dZ^(l) and multiplies dA^(l) by f'(Z^(l)), reusing forward tensors cleanly without re-evaluating!"
        },
        {
          "label": "C",
          "text": "To double Softmax accuracy at inference"
        },
        {
          "label": "D",
          "text": "Because GPUs cannot discard matrices"
        }
      ],
      "correct": "B",
      "explanation": "Cached forward intermediates power reverse-mode gradient calculations cleanly in one backward pass."
    },
    {
      "id": "mlp5_q2",
      "scenario": "If P has shape `(64, 1)` and y holds 1D shape `(64,)`, what silent bug happens inside NumPy subtraction `P - y`?",
      "options": [
        {
          "label": "A",
          "text": "Returns `(64, 1)` cleanly"
        },
        {
          "label": "B",
          "text": "NumPy broadcasts `(64, 1)` against `(1, 64)` silently producing a giant WRONG `(64, 64)` outer difference matrix!!"
        },
        {
          "label": "C",
          "text": "Raises an immediate TypeError"
        },
        {
          "label": "D",
          "text": "Divides by 64 automatically"
        }
      ],
      "correct": "B",
      "explanation": "Implicit trailing broadcast creates cross-sample differences (i vs j) instead of matching sample residuals!"
    }
  ],
  "teacherNote": "Demonstrate BOTH Forward Propagation truths inside `Topic 5 Lab`: **(1) 6-Layer ReLU Activation Std Stability (`Under-Init` collapse vs `He Init ~1.0` vs `Over-Init` blowup)** AND **(2) Proving the Silent `(B, 1) - (B,) -> (B, B)` Outer-Broadcast Trap vs Safe `(B, 1)` Guard!**"
};

export default function Topic5() {
  return (
    <MLPTopicShell
      {...TOPIC_DATA}
      labCode={labCode}
      labFileName="mlp_forward_variance_and_broadcast_lab.py"
      noteText={noteText}
      questions={questions}
    />
  );
}
