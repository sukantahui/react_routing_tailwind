import React from "react";
import BackpropTopicShell from "../../backpropagation/BackpropTopicShell";
import labCode from "./topic3_files/chain_rule_fork_broadcast_ties_lab.py?raw";
import noteText from "./topic3_files/topic3_notes.txt?raw";

const TOPIC_DATA = {
  "title": "Chain rule concept",
  "badgeCategory": "Multivariable Calculus Foundation • Scalar Composition, Jacobian Products & Fork Paths",
  "studioMode": "chain",
  "heroSummary": "The **Chain Rule** is the mathematical heartbeat enabling ALL deep learning: differentiating nested composite functions **`dL/dw = (dL/dy_hat) * (dy_hat/dz) * (dz/dw)`** by multiplying local adjacent sensitivities sequentially along paths—and **SUMMING** across multi-branch paths (`dL/dx = sum_k (dL/dh_k) * (dh_k/dx)`)!",
  "kpis": [
    {
      "label": "1D Chain Rule",
      "value": "dL/dx = (dL/da)(da/dz)(dz/dx)",
      "sub": "Decomposes giant nested formulas into local ops!"
    },
    {
      "label": "Multi-Path Sum Rule",
      "value": "sum_k (dL/du_k)(du_k/dx)",
      "sub": "Hidden layers/skips merge incoming blames additively"
    },
    {
      "label": "Locality Advantage",
      "value": "Each Op Needs Local Only",
      "sub": "ReLU doesn't care if network has 2 or 200 layers!"
    },
    {
      "label": "Scalar -> Matrix Lift",
      "value": "dL/dW = X.T @ dL/dZ",
      "sub": "Vectorizes 1D Chain Rule across B x D x H seamlessly"
    }
  ],
  "whatWhyHowWhen": [
    {
      "tag": "WHAT",
      "heading": "Factoring Complex End-to-End Neural Networks Into Tiny Local Derivatives",
      "body": "Nobody can write out and simplify the raw symbolic calculus formula `L(w_1) = 0.5*(sig(w_3*ReLU(w_2*ReLU(w_1*x))))` by hand cleanly across 100 layers! Instead, the **Chain Rule (`Leibniz 1676`)** breaks ANY huge pipeline into modular blocks (`Loss <- Activation <- Linear <- ...`): each node needs to know ONLY **(1) upstream blame incoming from right `(dL/d_out)`**, and **(2) its own tiny local derivative `(d_out/d_in)`**, multiplying them cleanly to pass backward!",
      "bulletPoints": [
        "**1D Chain**: `x -> g(x)=u -> f(u)=y -> L(y)` satisfies **`dL/dx == (dL/dy) * (dy/du) * (du/dx)`** identically!",
        "**Multivariable Fork Rule**: if scalar `x` feeds BOTH neuron `h_1` AND neuron `h_2`, **`dL/dx = (dL/dh_1)(dh_1/dx) + (dL/dh_2)(dh_2/dx)`** (`the exact reason matrix multiply sums across hidden units!` )."
      ]
    },
    {
      "tag": "WHY",
      "heading": "Why Modular Chain-Rule Abstraction Allows Plug-and-Play Layer Engineering (`PyTorch Autograd`)",
      "body": "Look why framework creators love the Chain Rule: the author of `ReLU` writes strictly ONE local backward method `grad_in = grad_out * (z > 0)`—having **ZERO knowledge** whether ReLU sits inside a `2`-layer XOR toy or a `175B`-parameter GPT model! Because Chain-Rule multiplication composes associatively, plugging ANY differentiable module (`Conv, Attention, BatchNorm, SwiGLU`) automatically links end-to-end exact gradients seamlessly!",
      "bulletPoints": [
        "Without modular Chain Rule, inventing every new neural layer would require re-deriving derivatives of every downstream block.",
        "**Total Derivative Alert**: NEVER drop secondary branches (`like forgetting residual skip +x` or coupling shared weights `W_enc = W_dec.T`!)—all dependent paths MUST sum!"
      ]
    },
    {
      "tag": "HOW",
      "heading": "Step-by-Step Algebraic Verification (`Simple Polynomial + Transcendental Chain + Matrix Form`)",
      "body": "Test the Multivariable Chain Rule directly on a classic branching computation: `u = 2*x`, `v = x^2`, `L = 3*u + u*v` at **`x = 2.0`**. Watch BOTH ways match identically: **(A) Direct Substitution**: `L(x) = 6x + 2x^3` => `dL/dx = 6 + 6x^2 = 6 + 24 = 30.0`! **(B) Reverse Chain Rule**: `dL/du = 3 + v = 3 + 4 = 7`, `dL/dv = u = 4`; now pull backward across branches: **`dL/dx = (dL/du)*(du/dx) + (dL/dv)*(dv/dx) = (7)*(2) + (4)*(2*2) = 14 + 16 = 30.0`**!",
      "bulletPoints": [
        "Notice **`14 + 16 = 30.0`**: clean demonstration of fork path summing!",
        "In matrix networks, `dW = A_prev.T @ dZ` IS literally summing `delta_j * a_i` over all `B` batch paths via Chain Rule!"
      ]
    },
    {
      "tag": "WHEN",
      "heading": "Common Chain-Rule Traps When Differentiating Custom Modules & Vector Losses",
      "body": "Whenever writing custom neural loss or backprop rules cleanly in NumPy/C++, verify 3 classic traps: **(1) Branch Omission** (`forgetting shared weight / skip path`), **(2) Broadcasting Sum Missing** (`when one bias broadcasts across B rows forward, Chain Rule MUST SUM along row axis backward -> axis=0!` ), and **(3) Reusing Detached Tensors** (`stop_gradient cuts partial chains cleanly when intended`!).",
      "bulletPoints": [
        "**Broadcast Duality Rule**: *Broadcast Forward = Sum Backward!* Adding `(H,)` across `(B, H)` forward means summing `(B, H)` down to `(H,)` backward (`db = np.sum(dZ, axis=0)`)!",
        "Always double check shapes & centered finite differences cleanly."
      ]
    }
  ],
  "metaphors": [
    {
      "title": "Gearbox Ratios Multiplying Sequentially (`Pedal -> Chain -> Rear Wheel`)",
      "text": "If Pedal spins Gear A **`2x` faster** (`du/dx = 2`) and Gear A turns Wheel B **`3x` faster** (`dL/du = 3`), total mechanical gain `dL/dx` equals **`3 * 2 = 6x`**—and two parallel drive belts (`multivariable fork`) simply add their torques together!"
    },
    {
      "title": "Broadcast Forward = Sum Backward (`Universal AutoDiff Duality`)",
      "text": "When one single parent weight `b` supplies copies to `32` batch children simultaneously (`forward broadcast`), every one of the 32 children sends an accountability bill backward—summing all `32` bills cleanly recovers `dL/db`!"
    }
  ],
  "comparisonTable": {
    "title": "Chain-Rule Pattern Dictionary Inside Deep Neural Graphs",
    "headers": [
      "Forward Graph Pattern",
      "Backward Chain-Rule Identity",
      "Concrete Neural Net Example"
    ],
    "rows": [
      [
        "**Serial Chain (`x -> u -> y`)**",
        "`dL/dx = (dL/dy)*(dy/du)*(du/dx)`",
        "Input -> Linear -> ReLU -> Output"
      ],
      [
        "**Fork / Skip Split (`x -> u, v -> L`)**",
        "**`dL/dx = g_u*(du/dx) + g_v*(dv/dx)`**",
        "ResNet `x + F(x)`, Multi-Head Losses, Multi-Neuron Layer"
      ],
      [
        "**Broadcast (`(H,) -> (B, H)`)**",
        "**`Sum` along broadcasted axis (`axis=0`)!**",
        "Bias Gradient `db = np.sum(dZ, axis=0)`!"
      ],
      [
        "**Shared Weights (`t = 1..T`)**",
        "**`Sum` weight grads across all uses!**",
        "RNN `W_hh`, Weight-Tied AE `W_enc + dW_dec.T`!"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Chain Rule",
      "definition": "Calculus theorem differentiating composite nested functions by multiplying adjacent local partial derivatives step-by-step.",
      "relevance": "Enables modular layer-by-layer Autograd across arbitrary network depth."
    },
    {
      "term": "Multivariable Fork Sum Rule",
      "definition": "Summing partial path derivatives across all outgoing paths leaving an intermediate variable x.",
      "relevance": "Exact foundation behind dA = dZ_next @ W_next.T summing across downstream neurons."
    },
    {
      "term": "Broadcast-Sum Duality",
      "definition": "Forward broadcasting a vector across an axis corresponds identically to summing reverse gradients over that same axis.",
      "relevance": "Derives exact bias update rule sum(dZ, axis=0) cleanly from first principles."
    },
    {
      "term": "Symbolic Substitution vs Modular Chain",
      "definition": "Expanding nested algebra explicitly (infeasible deeply) vs multiplying local numeric node sensitivities dynamically.",
      "relevance": "Why Backpropagation scales trivially to 1,000+ layer networks."
    }
  ],
  "formulas": [
    {
      "name": "Multivariable Total Derivative & Reverse Chain Rule Across Hidden Layer",
      "equation": "dL / da_i = sum_{j=1}^{n_out} (dL / dz_j) * (dz_j / da_i) = sum_{j=1}^{n_out} delta_j * W_{i, j}     (exact matrix row: delta @ W.T!)",
      "note": "Matrix transpose multiplication `delta @ W.T` IS literally the multivariable fork-sum Chain Rule over all `n_out` downstream neurons!"
    }
  ],
  "caseStudies": [
    {
      "domain": "Exact Algebraic Fork Proof (`u = 2x, v = x^2, L = 3u + uv`) + Shared Weight Check",
      "title": "Verifying Both `dL/dx = 14 + 16 = 30.0` AND `Broadcast -> Sum(axis=0)` to Machine Precision `1e-12`!",
      "detail": "Executing `Topic 3 Lab` compares explicit expanded derivative `6 + 6x^2` against modular Reverse Chain Rule `(dL/du)(du/dx) + (dL/dv)(dv/dx)` on both **`x = 2.0` (`30.0000`)** and **`x = -3.0` (`60.0000`)**, PLUS verifies **Weight-Tied `L = sum((W @ x) * (W.T @ h))`** gradient summing cleanly against Centered Finite Differences (`rel_err < 1e-9`!)!",
      "outcome": "Makes multivariable forks and weight sharing crystal-clear algebraically."
    }
  ],
  "pitfalls": [
    "Thinking `dL/da_i` depends ONLY on 1 downstream neuron instead of **SUMMING across ALL connected downstream neurons** (`missing the fork sum!` ).",
    "Forgetting **`np.sum(..., axis=0)`** when differentiating a **broadcasted bias vector `b`** or **LayerNorm parameters**.",
    "Dropping **secondary shared-weight path gradients** (`e.g. tied input/output embedding weights only updating once instead of summing both contributions!` )."
  ],
  "bestPractices": [
    "Draw tiny **Forward Computational DAGs** (`x -> u, v -> L`) whenever deriving custom functions so no fork path hides.",
    "Apply the universal rule: **Broadcast Forward <-> Sum Backward (`keepdims` carefully matched)**.",
    "Verify custom derivative chains cleanly via Finite-Diff checks before deploying."
  ],
  "hintPrompt": "Suppose weight scalar `w` enters an MLP cleanly in TWO places (`weight tying`): `z_1 = w * 2`, `z_2 = 3 * w + z_1^2`, `L = z_2`. Evaluate exact **`dL / dw`** at **`w = 1.5`** carefully via Reverse Chain Rule (`remember BOTH paths from w contribute!` )!",
  "diagnosticQuestions": [
    {
      "id": "bp3_q1",
      "scenario": "In an MLP, hidden activation a_1 feeds into ALL 10 Output logits z_1..z_10. By the Multivariable Chain Rule, what is dL / da_1?",
      "options": [
        {
          "label": "A",
          "text": "Only (dL/dz_1) * W_{1,1}"
        },
        {
          "label": "B",
          "text": "Exact SUM across all 10 paths: sum_{k=1}^{10} (dL/dz_k) * W_{1, k} (computed cleanly via delta @ W.T!)"
        },
        {
          "label": "C",
          "text": "Maximum across the 10 paths"
        },
        {
          "label": "D",
          "text": "Average divided by 100"
        }
      ],
      "correct": "B",
      "explanation": "Every downstream dependency splits blame backward; the multivariable chain rule sums all outgoing branches cleanly."
    },
    {
      "id": "bp3_q2",
      "scenario": "Why does summing bias gradients `db = np.sum(dZ, axis=0)` occur across batch samples in Backpropagation?",
      "options": [
        {
          "label": "A",
          "text": "Because Bias uses ReLU"
        },
        {
          "label": "B",
          "text": "Broadcast-Sum Duality: broadcasting 1 bias vector b across B sample rows forward adds B paths, whose Chain-Rule derivatives sum backward!"
        },
        {
          "label": "C",
          "text": "Because NumPy forbids 1D vectors"
        },
        {
          "label": "D",
          "text": "To square learning rate"
        }
      ],
      "correct": "B",
      "explanation": "Each sample row adds 1*b into Z_ij; summing partial errors across rows recovers total sensitivity to b."
    }
  ],
  "teacherNote": "Prove ALL Chain-Rule calculus identities numerically in `Topic 3 Lab`: **(1) Multivariable Fork (`u=2x, v=x^2, L=3u+uv` -> `14 + 16 = 30.0`)**, **(2) Hint Check (`weight-tied w = 1.5 -> dL/dw = 15.0`)**, AND **(3) Broadcast Forward <-> Sum Backward (`db`) Verified by Finite Diffs (`< 1e-9`)!**",
  "faqs": [
    {
      "id": "bp3_faq_1_chain_1d",
      "question": "State the 1D Chain Rule clearly in calculus.",
      "answer": "If L depends on y, which depends on u(x), then dL/dx = (dL/dy) * (dy/du) * (du/dx).",
      "hint": "1D Chain."
    },
    {
      "id": "bp3_faq_2_modular",
      "question": "Why is the Chain Rule essential to deep neural frameworks (`PyTorch / TensorFlow`)?",
      "answer": "It lets every layer define only its own small local forward & backward rule without knowing total network architecture!",
      "hint": "Modular AD."
    },
    {
      "id": "bp3_faq_3_fork_sum",
      "question": "Explain the Multivariable Fork Sum Rule (`when x feeds BOTH u and v`).",
      "answer": "dL/dx = (dL/du)*(du/dx) + (dL/dv)*(dv/dx) — sum contributions across ALL outgoing branches from x.",
      "hint": "Fork sum."
    },
    {
      "id": "bp3_faq_4_mat_fork",
      "question": "How does `delta @ W.T` implement Multivariable Fork Sum inside MLPs?",
      "answer": "Hidden unit a_i feeds all n_out downstream logits z_j; row matrix multiplication sums `(dL/dz_j) * W_{i,j}` across every j!",
      "hint": "Matrix fork."
    },
    {
      "id": "bp3_faq_5_fork_30",
      "question": "Check our Fork math: `u = 2x, v = x^2, L = 3u + uv` at `x = 2.0`. Evaluate `(dL/du)*(du/dx) + (dL/dv)*(dv/dx)`.",
      "answer": "`7 * 2 + 4 * 4 = 14 + 16 = 30.0` matching explicit `6 + 6(4) = 30`!",
      "hint": "Exact 30."
    },
    {
      "id": "bp3_faq_6_bcast_sum",
      "question": "What is the **Broadcast-Sum Duality Law**?",
      "answer": "Whenever forward operations broadcast an array across an axis (`e.g. b (H,) -> (B, H)`), Backprop sums reversed gradients across that exact same axis (`axis=0`)!",
      "hint": "Broadcast->Sum."
    },
    {
      "id": "bp3_faq_7_sum_bcast",
      "question": "What dual happens if Forward SUMS an array across an axis (`e.g. Global Sum Pooling`)?",
      "answer": "Symmetric opposite: Forward SUM propagates identical scalar gradients (`Broadcasts backward`!) evenly across all summed inputs!",
      "hint": "Sum->Broadcast."
    },
    {
      "id": "bp3_faq_8_hint_15",
      "question": "Verify Hint check: `z1 = 2w, z2 = 3w + z1^2, L = z2` at `w = 1.5`. What equals `dL/dw`?",
      "answer": "Direct path (+3.0) + Nested path (`2*z1 * 2 = 12.0`) = `15.0` total!",
      "hint": "Hint 15.0."
    },
    {
      "id": "bp3_faq_9_tie_trap",
      "question": "Why did ignoring Weight Tying (`updating w from nested path alone`) give wrong `12.0` instead of `15.0`?",
      "answer": "Dropped the direct `3*w` contribution! Total derivatives always sum across ALL forward appearances of shared parameters.",
      "hint": "Keep all paths."
    },
    {
      "id": "bp3_faq_10_int_break",
      "question": "What happens if a chain includes an intermediate non-differentiable integer cast (`int(z)`)?",
      "answer": "Slope `d(int(z))/dz == 0` breaks the Chain Rule cleanly to zero (`blocking backward updates to earlier layers`!).",
      "hint": "Integer break."
    },
    {
      "id": "bp3_faq_11_three_chain",
      "question": "Verify Chain Rule through **3 composed layers** `L(f3(f2(f1(x))))`.",
      "answer": "dL/dx = L' * f3' * f2' * f1' — every layer factor scales the backward running product cleanly.",
      "hint": "4-factor chain."
    },
    {
      "id": "bp3_faq_12_zero_link",
      "question": "What happens if ANY single middle local derivative inside a long Chain Rule equals exact `0.0`?",
      "answer": "Multiplies the entire backward chain downstream strictly to `0.0` (`Dead ReLU / Clipped Saturation`!).",
      "hint": "Zero bottleneck."
    },
    {
      "id": "bp3_faq_13_fork_60",
      "question": "In `Topic 3 Lab`, look at `print`: wait — why did we check `x_val == 2` cleanly for printout? Check `x = -3.0` fork output too!",
      "answer": "At `x = -3.0`: `u=-6, v=9`, `dL/du = 12`, `dL/dv = -6` -> `12*2 + (-6)*(-6) = 24 + 36 = 60.0` (`6 + 6*9 = 60`!).",
      "hint": "Exact 60."
    },
    {
      "id": "bp3_faq_14_vjp",
      "question": "Why is Reverse Chain Rule strictly superior in RAM/compute order `(L' * W3.T) * W2.T` vs multiplying big Jacobians `W3.T @ W2.T` first?",
      "answer": "Multiplying vector `(1, K) @ (K, H)` left-to-right keeps all intermediates vectors `(B, H)`, NEVER allocating giant `(D, H)` product Jacobians!",
      "hint": "Vector-Jacobian."
    },
    {
      "id": "bp3_faq_15_vjp_def",
      "question": "What does **VJP (`Vector-Jacobian Product`)** mean inside JAX / PyTorch?",
      "answer": "Exact Reverse-Mode Chain Rule step computing `v^T J` directly without ever constructing the dense Jacobian matrix `J`!",
      "hint": "VJP core."
    },
    {
      "id": "bp3_faq_16_no_jac",
      "question": "Why does VJP require `O(B * H)` memory instead of `O(H^2 * D)` Jacobian memory?",
      "answer": "Projects sensitivities sequentially as compact row vectors backward from scalar `L` rather than forming dense `dZ^(l) / dZ^(1)` matrices.",
      "hint": "No full Jac."
    },
    {
      "id": "bp3_faq_17_ste",
      "question": "How does **Straight-Through Estimator (`STE`)** hack the Chain Rule cleanly for quantized / binary networks?",
      "answer": "Runs exact hard step/round forward, yet pretends slope `d(round)/dz = 1.0` inside backward Chain Rule!",
      "hint": "STE trick."
    },
    {
      "id": "bp3_faq_18_parens",
      "question": "What breaks if a developer forgets parentheses in ReLU Chain Rule `dZ = dA * Z > 0` vs `dA * (Z > 0)` in Python?",
      "answer": "Precedence trap (`dA * Z` evaluates before `> 0`) turning gradients completely into boolean `{0, 1}` masks!!",
      "hint": "Parens bug!"
    },
    {
      "id": "bp3_faq_19_prec_bug",
      "question": "Explain that Python precedence trap: `dA * Z > 0`!",
      "answer": "`*` binds tighter than `>`, so `dA * Z > 0` returns boolean `[True, False]` instead of `dA` masked by `(Z > 0)`!",
      "hint": "Deadly bug!"
    },
    {
      "id": "bp3_faq_20_bn_chain",
      "question": "How does Chain Rule interact with BatchNorm's mean and variance dependencies?",
      "answer": "Slightly coupled (`changing z_i shifts mu and sigma slightly across batch`), so full BatchNorm backward couples rows cleanly inside autograd.",
      "hint": "Coupled BN."
    },
    {
      "id": "bp3_faq_21_exp_chain",
      "question": "Check Chain Rule on exponentiation `y = e^(a*x)`: what is `dy/dx`?",
      "answer": "`a * e^(a*x) = a * y` — note `y` is reused directly from Forward Cache!",
      "hint": "Exp reuse."
    },
    {
      "id": "bp3_faq_22_lin_chain",
      "question": "Check Chain Rule on `L = (w*x + b - y)^2 / 2`: differentiate cleanly wrt `w` and `b`.",
      "answer": "dL/dz = (w*x+b-y); dL/dw = dL/dz * x; dL/db = dL/dz * 1.",
      "hint": "Linear trace."
    },
    {
      "id": "bp3_faq_23_assoc",
      "question": "Why doesn't the order of associative scalar multiplication `(a * b) * c == a * (b * c)` change mathematical Chain Rule?",
      "answer": "Scalars commute & associate cleanly; ONLY tensor computation order (`VJP left-to-right`) governs memory & speed dramatically!",
      "hint": "Assoc speed."
    },
    {
      "id": "bp3_faq_24_fd_unit",
      "question": "How can you assert every Chain-Rule layer backward implementation is bug-free?",
      "answer": "Run numeric Centered Finite Differences (`rel_err < 1e-8`) on toy randomized `(B, D)` inputs!",
      "hint": "Unit finite-diff."
    },
    {
      "id": "bp3_faq_25_summary",
      "question": "Summarize the Chain Rule Concept concisely.",
      "answer": "Local slope products along serial paths + additive summing across forks + broadcast-sum duality power reverse-mode learning.",
      "hint": "Sharp summary."
    }
  ]
};

export default function Topic3() {
  return (
    <BackpropTopicShell
      topicIndex={3}
      labCode={labCode}
      noteText={noteText}
      {...TOPIC_DATA}
    />
  );
}
