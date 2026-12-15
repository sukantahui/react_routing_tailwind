import React from "react";
import BackpropTopicShell from "../../backpropagation/BackpropTopicShell";
import labCode from "./topic2_files/error_propagation_vanish_explode_gate_lab.py?raw";
import noteText from "./topic2_files/topic2_notes.txt?raw";

const TOPIC_DATA = {
  "title": "Error propagation",
  "badgeCategory": "Reverse Layer Transport • Transpose Coupling (delta @ W.T), Gating & Vanishing/Exploding",
  "studioMode": "flow",
  "heroSummary": "**Error Propagation** transports terminal blame cleanly backward from Layer `L` -> `L-1` -> ... -> `1` via **`delta^(l) = (delta^(l+1) @ W^(l+1).T) * f'(Z^(l))`**—routing errors strictly proportional to **connecting weights `W.T`**, **blocking errors across Dead ReLUs (`f'=0`)**, and guarding deep chains against **Vanishing or Exploding Jacobian norms**!",
  "kpis": [
    {
      "label": "Reverse Layer Step",
      "value": "(dZ_next @ W.T) * f'(Z)",
      "sub": "Weight transpose routes error along exact forward links"
    },
    {
      "label": "ReLU Masking Gate",
      "value": "Passes iff Z > 0!",
      "sub": "Silent zero units block backward error completely!"
    },
    {
      "label": "Deep Risk 1 (Vanish)",
      "value": "||W||*||f'|| < 1 -> 0",
      "sub": "Layer 1 starves cleanly (`0.5^15 ~ 3e-5`)"
    },
    {
      "label": "Deep Risk 2 (Explode)",
      "value": "||W||*||f'|| > 1 -> NaN",
      "sub": "Solved via He Init + Norm + Gradient Clipping!"
    }
  ],
  "whatWhyHowWhen": [
    {
      "tag": "WHAT",
      "heading": "How Downstream Blame Flows Back Into Upstream Hidden Neurons via `W.T`",
      "body": "Look at Forward vs. Backward symmetry across Layer `l+1`: Forward multiplied incoming hidden vector `A^(l)` by **`W^(l+1)`** (`shape (n_l, n_{l+1})`) to affect downstream outputs `Z^(l+1)`. Therefore, how much does a tiny nudge in `A^(l)` change Loss? Every outgoing edge `W_{i,j}` passes downstream error `delta_{j}^(l+1)` backward proportionally **`W^(l+1).T` (`shape (n_{l+1}, n_l)`)**! Multiplying element-wise by hidden neuron `l`'s local activation slope **`f'(Z^(l))`** yields exact hidden error **`delta^(l)`**!",
      "bulletPoints": [
        "**Weight Transpose Intuition**: connections with **weight = 0** forward (`or tiny weights`) receive **0 error** backward (`zero causal effect -> zero blame!` ).",
        "**Strong Weights Route Strong Blame**: large `|W_{ij}|` carries proportionately larger error signals backward."
      ]
    },
    {
      "tag": "WHY",
      "heading": "The Twin Pathologies of Deep Error Propagation: Vanishing vs. Exploding Gradients",
      "body": "Look at an `L`-layer network multiplying **`delta^(L) @ W_L.T * f'_L ... @ W_2.T * f'_1`**: just like compound interest! If each hidden matrix multiplication + derivative shrinks error norm by factor **`0.5`**, across `16` layers error decays **`(0.5)^16 = 1.5e-5` (`Vanishing Gradient` — early layers freeze completely!)**. Conversely, if weights scale `2.0x` too large, `(2.0)^16 = 65,536` blasts early layers straight into **`Exploding NaN` (`cured cleanly by Norm Gradient Clipping, Residual Skips, & He Initialization!`)**!",
      "bulletPoints": [
        "**Skip Connections (`x + F(x)`)** inject exact additive `+ delta` bypass term so backward norm stays **`>= 1.0`** cleanly at any depth!",
        "**Dead ReLU Error Block**: whenever hidden unit outputs `0` (`Z <= 0`), local gate `f'(Z) = 0` shuts backward propagation cleanly off for that neuron on that sample."
      ]
    },
    {
      "tag": "HOW",
      "heading": "Exact Matrix Shapes Across Every Reverse Step (`Zero Dimensional Mismatches`)",
      "body": "Verify exact reverse dimensions beside forward dimensions: if Forward computes `Z^(l+1) = A^(l) @ W^(l+1)` with shapes `(B, n_l) @ (n_l, n_{l+1}) -> (B, n_{l+1})`, then Backward MUST multiply downstream error `dZ^(l+1)` (`(B, n_{l+1})`) by **`W^(l+1).T` (`(n_{l+1}, n_l)`)**, returning `dA^(l)` shape **`(B, n_l)`**—matching `A^(l)` and `Z^(l)` identically!",
      "bulletPoints": [
        "Notice **`dA^(l)` ALWAYS holds identical shape `(B, n_l)` to forward `A^(l)`!**",
        "Element-wise Hadamard gate `* f'(Z^(l))` operates strictly inside `(B, n_l)` without altering shape."
      ]
    },
    {
      "tag": "WHEN",
      "heading": "Auditing Layer-by-Layer Gradient Norms (`grad_norm[L] vs grad_norm[1]`) During Training",
      "body": "Print **`||dW^(l)||`** across ALL layers `1..L` during Epoch 1! Healthy well-conditioned backprop spreads comparable log-scale magnitudes cleanly across every layer (`within 1–10x of each other`). Seeing Layer 1 shrink **`10,000x` smaller** flags Vanishing Gradients (`add ResNet skip / switch Sigmoid -> ReLU + He`); seeing Layer 1 jump **`10,000x` bigger** flags Exploding Gradients (`add Norm + Clipping + cut LR`!).",
      "bulletPoints": [
        "**Dropout Masks in Backward**: the EXACT binary mask saved during forward Dropout zeroes identical silenced units during Error Propagation cleanly (`scaling active survivors by 1/(1-p)`!).",
        "Check `Z > 0` mask reuse cleanly across ReLU blocks."
      ]
    }
  ],
  "metaphors": [
    {
      "title": "Reverse Pipe Pressure Across Depth (`Vanish Drip vs Burst Pipe vs Skip Bypass`)",
      "text": "Sending blame backwards through `16` leaky `0.5x` reducers (`Sigmoid`) drains pressure to a microscopic `0.000015` drip before reaching Floor 1; oversized `2.0x` amplifiers burst Pipe 1 (`Exploding NaN`); **He Init + Residual Express Bypass Pipes** deliver clean balanced signal to every floor simultaneously!"
    }
  ],
  "comparisonTable": {
    "title": "Error Propagation Regimes Across Network Depth (`16`-Layer Stress Check)",
    "headers": [
      "Gradient Transport Configuration",
      "Per-Layer Error Multiplier",
      "Layer 1 Error Strength (`Depth=16`)",
      "Engineering Fix"
    ],
    "rows": [
      [
        "**Deep Sigmoid Stack (`0.25^15`)**",
        "`<= 0.25` per layer",
        "`< 10^-9` (**Frozen Solid!**)",
        "Replace Sigmoid hidden with **ReLU / GELU**"
      ],
      [
        "**Too-Small Weight Init (`0.5 * He`)**",
        "`~ 0.50` per layer",
        "`~ 3e-5` (**Vanishing!**)",
        "Use exact **He `sqrt(2/n_in)`** + BatchNorm/LN"
      ],
      [
        "**Too-Large Weight Init (`2.0 * He`)**",
        "`~ 2.00` per layer",
        "**`> 30,000` (`Exploding NaN!`)**",
        "He Init + Norm + **Global Norm Gradient Clipping**"
      ],
      [
        "**He ReLU + Pre-Norm Residual Skip**",
        "**`~ 1.00 + residual`**",
        "**Balanced `~ 0.5–2.0` (`Healthy!`)**",
        "Modern Gold Standard Deep Architecture!"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Error Propagation (delta^(l))",
      "definition": "Computing upstream pre-activation loss sensitivity (delta^(l+1) @ W^(l+1).T) * f'(Z^(l)) across layers from output to input.",
      "relevance": "Allocates proportional responsibility backward along forward weights."
    },
    {
      "term": "Jacobian Product Chain",
      "definition": "Multiplying transposed layer weight matrices and diagonal activation derivatives sequentially across depth.",
      "relevance": "Governs whether backward errors vanish (<1^L) or explode (>1^L)."
    },
    {
      "term": "Gradient Norm Diagnostic",
      "definition": "Tracking Euclidean norm ||dW^(l)|| across every layer depth l = 1..L to monitor healthy error flow.",
      "relevance": "Immediate radar catching vanishing or exploding layer bottlenecks."
    },
    {
      "term": "Dropout Backward Masking",
      "definition": "Multiplying incoming reverse error by the exact same forward-saved binary survival mask / (1 - p).",
      "relevance": "Silenced units forward receive zero credit/error backward on that step."
    }
  ],
  "formulas": [
    {
      "name": "Core Vectorized Reverse Layer Error Propagation Law",
      "equation": "dA^(l) = delta^(l+1) @ W^(l+1).T     =>     delta^(l) = dA^(l) * f'(Z^(l))",
      "note": "Note exact shape invariants: `(B, n_{l+1}) @ (n_{l+1}, n_l) -> (B, n_l)`, matching `Z^(l)` and `A^(l)` cleanly!"
    }
  ],
  "caseStudies": [
    {
      "domain": "15-Layer Reverse Jacobian Chain Audit (`0.5x Vanish` vs `1.0x He Balanced` vs `1.8x Explode`)",
      "title": "Watching Layer-1 Error Norms Span `10^-6` (Dead) vs `~1.0` (He) vs `>10^4` (Exploding)!",
      "detail": "Propagating unit terminal error `(1.0)` cleanly backward across **15 width-64 ReLU layers**: shrinking weights by `0.5x` squashes Layer-1 error down to **`~10^-5`** (`vanished!`); inflating by `1.8x` rockets Layer-1 error past **`> 10^4`** (`exploding!`); exact **He scaling (`sqrt(2/64)`)** delivers healthy **`~0.5–1.5`** signal straight back to Layer 1!",
      "outcome": "Quantifies reverse error preservation across deep architectures."
    }
  ],
  "pitfalls": [
    "Multiplying by **`W` instead of `W.T` transpose** during reverse propagation (`shapes fail or corrupt layer indices`!).",
    "Forgetting to mask backward Dropout error cleanly with the **exact same forward dropout mask** (`leaks gradients into dropped neurons!` ).",
    "Forgetting element-wise **`* f'(Z^(l))`** when stepping across hidden activations (`corrupts all upstream layer signs and magnitudes!`)."
  ],
  "bestPractices": [
    "Enforce `assert dA.shape == A.shape` at every backward step.",
    "Log Layer 1 vs Output gradient norms across first 10 steps (`detect vanish/explode immediately`!).",
    "Use **Residual Skips (`+ x`)**, **Layer/BatchNorm**, **He Init**, and **Gradient Clipping (`||g|| <= C`)** on deep networks."
  ],
  "hintPrompt": "During Error Propagation inside a `2`-layer ReLU network, Hidden Neuron `3` receives large positive upstream blame **`dA^(1)_3 = +12.5`** from Layer 2, yet its cached forward pre-activation was **`Z^(1)_3 = -0.4` (`clamped to 0 by ReLU`)**. How much exact error **`delta^(1)_3`** continues backward to Neuron 3's incoming Layer-1 weights?",
  "diagnosticQuestions": [
    {
      "id": "bp2_q1",
      "scenario": "If Forward Layer l+1 computes Z^(l+1) = A^(l) @ W^(l+1) + b^(l+1), how does Backward Error Propagation transport delta^(l+1) back to dA^(l)?",
      "options": [
        {
          "label": "A",
          "text": "delta^(l+1) @ W^(l+1)"
        },
        {
          "label": "B",
          "text": "delta^(l+1) @ W^(l+1).T (matrix transpose maps (B, n_{l+1}) -> (B, n_l) cleanly!)"
        },
        {
          "label": "C",
          "text": "delta^(l+1) + b^(l+1)"
        },
        {
          "label": "D",
          "text": "W^(l+1) @ delta^(l+1)"
        }
      ],
      "correct": "B",
      "explanation": "Transpose routes error along each weighted edge backward from every downstream neuron back to its incoming hidden units."
    },
    {
      "id": "bp2_q2",
      "scenario": "During Error Propagation, a deep network prints ||grad W1|| = 1e-8 while ||grad W12|| = 1.0. What occurred, and what fixes it?",
      "options": [
        {
          "label": "A",
          "text": "Exploding Gradients; multiply LR by 100"
        },
        {
          "label": "B",
          "text": "Vanishing Gradients across depth; switch Sigmoid -> ReLU/GELU + He Init, BatchNorm/LayerNorm, and Residual Skip Connections!"
        },
        {
          "label": "C",
          "text": "Learning rate = 0"
        },
        {
          "label": "D",
          "text": "Overfitting on Validation"
        }
      ],
      "correct": "B",
      "explanation": "Compounding <1 multipliers starved Layer 1; non-saturating activations, variance scaling, and skip connections restore healthy flow."
    }
  ],
  "teacherNote": "Prove BOTH Error Propagation diagnostics in `Topic 2 Lab`: **(1) 14-Layer Error Norm Audit (`0.5x` Vanishing `<1e-4` vs `He Balanced ~1.0` vs `1.8x` Exploding `>10^3`)**, AND **(2) Exact ReLU Dead-Unit Gate Masking (`dA=12.5 * ReLU'(-0.4) == 0.0` vs Dropout Backward Mask Sync!)**!",
  "faqs": [
    {
      "id": "bp2_faq_1_eq2",
      "question": "Write the two backward equations propagating error delta^(l+1) back to layer l.",
      "answer": "dA^(l) = delta^(l+1) @ W^(l+1).T, followed element-wise by delta^(l) = dA^(l) * f'(Z^(l)).",
      "hint": "Two-line step."
    },
    {
      "id": "bp2_faq_2_wt_why",
      "question": "Why does Error Propagation multiply by `W.T` (`transpose`) instead of `W`?",
      "answer": "Because Forward mapped `(B, n_l) @ (n_l, n_{l+1})`; backward reverses input-output axes mapping `(B, n_{l+1}) @ (n_{l+1}, n_l)` cleanly!",
      "hint": "Axis reversal."
    },
    {
      "id": "bp2_faq_3_w0_err",
      "question": "If neuron weight `W[i, j] == 0.0`, how much backward error passes from output `j` back to input `i` through that edge?",
      "answer": "Exact zero (`0.0`) — connections without forward causal influence absorb zero reverse credit.",
      "hint": "Zero weight -> 0."
    },
    {
      "id": "bp2_faq_4_relu_stop",
      "question": "What happens inside Error Propagation when cached ReLU pre-activation `Z^(l)_k <= 0`?",
      "answer": "Derivative mask `(Z > 0)` multiplies incoming upstream blame `dA^(l)_k` by `0.0`, blocking error completely at that gate!",
      "hint": "ReLU stop."
    },
    {
      "id": "bp2_faq_5_explode",
      "question": "What causes Exploding Gradients across 15+ layers during Error Propagation?",
      "answer": "Repeated layer Jacobian multipliers averaging `> 1.0` grow geometrically (`1.85^14 -> thousands`) straight toward Overflow / NaN!",
      "hint": "Exponential >1."
    },
    {
      "id": "bp2_faq_6_clip_fix",
      "question": "How does **Global Norm Gradient Clipping** rescue Exploding Gradients immediately during training?",
      "answer": "Caps total gradient vector norm `<= C` cleanly without changing direction whenever a steep cliff causes an occasional giant backward spike.",
      "hint": "Norm ceiling."
    },
    {
      "id": "bp2_faq_7_vanish_why",
      "question": "Why did **Vanishing Gradients** paralyze Layer 1 in early deep Sigmoid nets before 2012?",
      "answer": "Product of `<= 0.25` slopes across layers shrank Layer-1 gradients toward `10^-9`, freezing early feature detectors while top layers trained alone!",
      "hint": "Frozen bottom."
    },
    {
      "id": "bp2_faq_8_skip_math",
      "question": "How do Residual Connections (`A_next = A + F(A)`) prevent Vanishing Error Propagation mathematically?",
      "answer": "Backward derivative adds exact unattenuated identity pass: `dL/dA = dL/dA_next * (1 + dF/dA)` so signal rides straight back!",
      "hint": "Additive 1."
    },
    {
      "id": "bp2_faq_9_drop_sync",
      "question": "During Training with Dropout (`p = 0.3`), how MUST Error Propagation handle dropped units?",
      "answer": "Multiply backward gradient cleanly by the EXACT same forward-cached survival mask `/ (1 - p)` so silent units get zero update!",
      "hint": "Sync mask."
    },
    {
      "id": "bp2_faq_10_dim_chk",
      "question": "Check dimension match: `delta^(l+1)` shape `(64, 10)`, `W^(l+1)` shape `(32, 10)`. What shape is `dA^(l)`?",
      "answer": "`(64, 10) @ (10, 32) -> (64, 32)` matching hidden `A^(l)` identically!",
      "hint": "Shape 64x32."
    },
    {
      "id": "bp2_faq_11_freeze",
      "question": "Does Error Propagation modify weights `W^(l)` while traversing from Layer `L` back to `1`?",
      "answer": "Never! Wait until Error Propagation finishes ALL layers `L..1` before updating ANY parameter, else backward steps see mixed stale+updated weights!",
      "hint": "Freeze during bp."
    },
    {
      "id": "bp2_faq_12_var_cliff",
      "question": "In `Topic 2 Lab`, compare `0.55x` vs `1.00x He` vs `1.85x` across 14 layers.",
      "answer": "Vanished cleanly (`< 1e-3`), Balanced He (`~0.05..1.0`), Exploded (`> 500`) — showing tight sensitivity to variance scaling across depth!",
      "hint": "Variance cliff."
    },
    {
      "id": "bp2_faq_13_norm_bp",
      "question": "Does `LayerNorm / BatchNorm` also help stabilize backward Error Propagation?",
      "answer": "Yes! Differentiating normalization rescales backward error variance proportionally (`1 / std`), curbing exploding AND vanishing layers automatically!",
      "hint": "Norm stability."
    },
    {
      "id": "bp2_faq_14_id_bp",
      "question": "How do Weightless Skip Identity Additions differ from Weight Matrices during Error Propagation?",
      "answer": "Identity additions pass gradient unchanged (`x1.0`) cleanly without multiplying potentially shrinking or exploding weight matrices!",
      "hint": "Pure highway."
    },
    {
      "id": "bp2_faq_15_inplace_err",
      "question": "What happens if someone accidentally modifies `A^(l)` in-place (`A += ...` or `ReLU_(inplace=True)`) wrongly inside custom graphs?",
      "answer": "Corrupts forward-saved values needed during Error Propagation (`RuntimeError: inplace operation modified version needed for gradient computation`!).",
      "hint": "Inplace error."
    },
    {
      "id": "bp2_faq_16_b_dim",
      "question": "If `Batch` size is `1` vs `64`, how does tensor shape of `delta^(l)` vary?",
      "answer": "`(1, n_l)` vs `(64, n_l)` — strictly leading dimension equals `B`.",
      "hint": "Batch dim."
    },
    {
      "id": "bp2_faq_17_maxpool",
      "question": "Can Error Propagation flow cleanly through `MaxPooling` in CNNs?",
      "answer": "Yes—routing 100% of reverse error strictly back to whichever single grid position held the winning forward maximum (`0` elsewhere)!",
      "hint": "MaxPool switch."
    },
    {
      "id": "bp2_faq_18_valve",
      "question": "Why is Sigmoid/Tanh slope symmetric vs ReLU step during backward flow?",
      "answer": "Sigmoid/Tanh shrink smoothly everywhere `(0..0.25)` or `(0..1)`; ReLU cleanly acts like a crisp binary valve (`either exact 1.0 pass or exact 0.0 block`!).",
      "hint": "Valve vs dim."
    },
    {
      "id": "bp2_faq_19_ratio_flag",
      "question": "When checking gradient norms across layers, what simple threshold flags trouble quickly?",
      "answer": "Ratio `||dW1|| / ||dW_L|| < 1e-4` (`vanishing!`) or `> 1e+4` (`exploding!`).",
      "hint": "1e+/-4 flag."
    },
    {
      "id": "bp2_faq_20_rnn_exp",
      "question": "Why can Gradient Exploding happen suddenly EVEN WITH He Init on Recurrent Loops (RNNs)?",
      "answer": "Because an RNN applies the exact SAME `W_hh` matrix cleanly 100+ times (`lambda_max(W_hh)^100` blows up whenever spectral radius > 1 unless gated via LSTM/GRU or clipped!).",
      "hint": "Spectral > 1."
    },
    {
      "id": "bp2_faq_21_l2_local",
      "question": "Does L2 weight decay factor `(lambda * W)` propagate backward inside Error Propagation `delta^(l)`?",
      "answer": "No! Each layer's L2 derivative (`+ lambda * W^(l)`) depends strictly on `W^(l)` directly (`never added to delta^(l)`!).",
      "hint": "Local L2."
    },
    {
      "id": "bp2_faq_22_leaky_bp",
      "question": "Verify backward gate on `LeakyReLU(0.05)` at `Z = [-2.0, +3.0]` for `dA = [10.0, 10.0]`.",
      "answer": "Generates `delta = [0.50, 10.0]` — keeps 5% trickle flowing back cleanly even through negative logits!",
      "hint": "Leaky flow."
    },
    {
      "id": "bp2_faq_23_branch_sum",
      "question": "In a multi-branch network (`y = headA(h) + headB(h)`), what total error arrives back at `h`?",
      "answer": "Exact sum of backward deltas returning from BOTH `headA` and `headB`!",
      "hint": "Branch merge."
    },
    {
      "id": "bp2_faq_24_grad_shape",
      "question": "Before calling optimizer updates, verify all layers hold gradients: what shape matches `dW^(l)`?",
      "answer": "Exact identical shape to parameter matrix `W^(l)` (`(n_{l-1}, n_l)`).",
      "hint": "Grad shape == W."
    },
    {
      "id": "bp2_faq_25_recap",
      "question": "Summarize Error Propagation cleanly.",
      "answer": "Transposed weight routing `(delta_next @ W.T) * f'(Z)` carrying blame backward while guarding against depth vanish/explode.",
      "hint": "Concise recap."
    }
  ]
};

export default function Topic2() {
  return (
    <BackpropTopicShell
      topicIndex={2}
      labCode={labCode}
      noteText={noteText}
      {...TOPIC_DATA}
    />
  );
}
