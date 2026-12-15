import React from "react";
import BackpropTopicShell from "../../backpropagation/BackpropTopicShell";
import labCode from "./topic4_files/gradient_calculation_shapes_l2_bias_bug_lab.py?raw";
import noteText from "./topic4_files/topic4_notes.txt?raw";

const TOPIC_DATA = {
  "title": "Gradient calculation",
  "badgeCategory": "Parameter Tensor Blueprint • dW = A_prev.T @ dZ, db = sum(dZ), L2 & Batch Shapes",
  "studioMode": "chain",
  "heroSummary": "**Gradient Calculation** turns incoming layer pre-activation blame **`delta^(l) = dL / dZ^(l)`** (`shape (B, n_l)`) cleanly into concrete update matrices **`dW^(l) = A^(l-1).T @ delta^(l) + lam * W^(l)`** and **`db^(l) = sum(delta^(l), axis=0)`**—verifying **exact dimensional match (`grad.shape == param.shape`)** and preserving scale across arbitrary batch sizes `B`!",
  "kpis": [
    {
      "label": "Weight Matrix Grad",
      "value": "dW = A_prev.T @ dZ",
      "sub": "(n_{l-1}, B) @ (B, n_l) -> exact (n_{l-1}, n_l)!"
    },
    {
      "label": "Bias Vector Grad",
      "value": "db = np.sum(dZ, 0)",
      "sub": "Sums across all B samples cleanly -> (n_l,)"
    },
    {
      "label": "With L2 Decay",
      "value": "+ lambda * W^(l)",
      "sub": "Added directly on weights; NEVER on biases!"
    },
    {
      "label": "Universal Assert",
      "value": "grad.shape == W.shape",
      "sub": "Automatic matrix & gradient accumulation guard"
    }
  ],
  "whatWhyHowWhen": [
    {
      "tag": "WHAT",
      "heading": "Three Canonical Equations Computing Every Parameter Gradient Inside Any Dense Layer",
      "body": "Once Error Propagation yields `dZ^(l)` (`shape (B, n_l)`, already holding `/ B` batch normalization cleanly from `delta^(L)`!), calculating ALL trainable parameter gradients inside Layer `l` takes **literally two vectorized matrix formulas**: **(1) Weight Gradient `dW^(l) = A^(l-1).T @ dZ^(l)`** (`summing outer products a_prev^(i) * delta^(i) across all B batch samples concurrently in ONE BLAS call!`), plus optional **`+ lambda * W^(l)`**; **(2) Bias Gradient `db^(l) = np.sum(dZ^(l), axis=0)`**!",
      "bulletPoints": [
        "Check shape alignment automatically: **`(n_{l-1}, B) @ (B, n_l) == (n_{l-1}, n_l) == W^(l).shape`**!",
        "Notice **`dW^(l)` averages across samples cleanly inside the `@` inner dot product (`along axis B!`)**—that's why `dZ^(L)` carried `/ B` once!"
      ]
    },
    {
      "tag": "WHY",
      "heading": "Seeing Explicitly How `A_prev.T @ dZ` Computes Every Individual `dL / dW_{ij}` Simultaneously",
      "body": "Expand element `(i, j)` inside matrix product **`(A_prev.T @ dZ)[i, j]`**: it equals **`sum_{b=1}^B A_prev[b, i] * dZ[b, j]`**! Look at what forward calculation `Z[b, j] = sum_i A_prev[b, i] * W[i, j] + b[j]` tells us: `dZ[b, j] / dW[i, j] == A_prev[b, i]`! Summing over all `B` batch samples cleanly via Chain Rule recovers exact **`sum_{b=1}^B dZ[b, j] * A_prev[b, i]`** in one hardware matrix multiply!",
      "bulletPoints": [
        "Notice **Inactive Zero Input (`A_prev[b, i] == 0`)** kills sample `b`'s contribution cleanly to weight `W[i, j]` (`yet still contributes dZ[b, j] to Bias b[j]!`).",
        "Notice **Gradient Accumulation Over K Micro-Batches**: summing `dW_k` over `K` chunks and dividing total by `K` works identically!"
      ]
    },
    {
      "tag": "HOW",
      "heading": "Step-by-Step Reverse Pass Algorithm Computing All Layers `L..1` in Clean Code",
      "body": "Loop strictly backward **`for l in range(L - 1, -1, -1)`**: **(1) Calculate `dW[l] = A_cache[l].T @ dZ + wd * W[l]`**, **(2) Calculate `db[l] = np.sum(dZ, axis=0)`**, **(3) If `l > 0`**: transport error cleanly down `dA_prev = dZ @ W[l].T`, then mask by local activation slope **`dZ = dA_prev * act_deriv(Z_cache[l - 1])`**! Every matrix multiply enforces `assert dW[l].shape == W[l].shape`!",
      "bulletPoints": [
        "Order flexibility inside layer `l`: `dW[l]` and `db[l]` depend ONLY on `(A_cache[l], dZ)`, independent of computing `dZ_prev` (`can run concurrently!` ).",
        "Never forget **`if l > 0`** guard so Input Layer doesn't look for missing `Z_cache[-1]`!"
      ]
    },
    {
      "tag": "WHEN",
      "heading": "Gradient Clipping, NaN Traps & Per-Parameter Optimizer Inspection",
      "body": "Right after Gradient Calculation completes (`grad` dictionary full across all layers) and BEFORE executing Parameter Updates: **(1) Check `np.isfinite`** cleanly on tiny smoke tests, **(2) Apply Global L2 Norm Gradient Clipping (`if total_norm > C: scale ALL dW, db identically by C / total_norm`!)**, and **(3) Pass `(params, grads)` synchronously to SGD/Momentum/AdamW**!",
      "bulletPoints": [
        "Global Norm sums squares across ALL layers `sqrt(sum ||dW_l||^2 + sum ||db_l||^2)` (`preserving exact cross-layer update direction!` ).",
        "Frozen layers (`transfer learning backbone`) skip `dW` update cleanly without needing to compute parameter grads (`yet MUST still pass dZ backward if earlier layers train!`)."
      ]
    }
  ],
  "metaphors": [
    {
      "title": "Ledger Multiplying Input Strength x Output Blame Across Every Connection (`A_prev.T @ dZ`)",
      "text": "For every synaptic wire bridging Unit `i` (`activity A_i`) to Unit `j` (`error delta_j`), its accountability bill equals **how active input `i` was (`A_i`) times how wrong output `j` was (`delta_j`)**, totaled cleanly across every customer in the batch (`sum_b`)!"
    }
  ],
  "comparisonTable": {
    "title": "Dense Layer Gradient Calculation Shapes & Rules (`Batch B, In D_in, Out D_out`)",
    "headers": [
      "Quantity",
      "Exact Formula",
      "Tensor Shape",
      "Key Verification Check"
    ],
    "rows": [
      [
        "**Weight Grad `dW`**",
        "`A_prev.T @ dZ + lam * W`",
        "`(D_in, D_out)` (`== W.shape`)",
        "Matches Finite Diff `< 1e-8`; skips bias decay"
      ],
      [
        "**Bias Grad `db`**",
        "`np.sum(dZ, axis=0)`",
        "`(D_out,)` (`== b.shape`)",
        "Sums batch rows (`NEVER np.mean if dZ already has /B!` )"
      ],
      [
        "**Upstream `dA_prev`**",
        "`dZ @ W.T`",
        "`(B, D_in)` (`== A_prev.shape`)",
        "Computed strictly using current frozen `W` before step!"
      ],
      [
        "**Global Clip Norm**",
        "`sqrt(sum ||dW||^2 + ||db||^2)`",
        "Scalar `||G||_2`",
        "Rescale ALL grads jointly if `||G||_2 > C`"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Outer-Product Batch Sum (A_prev.T @ dZ)",
      "definition": "Matrix product summing individual sample weight derivatives a_i * delta_j across all B batch samples concurrently.",
      "relevance": "Core BLAS GEMM formula turning batch backprop into high-speed hardware execution."
    },
    {
      "term": "Mean-vs-Sum Double-Division Bug",
      "definition": "Taking np.mean(dZ, axis=0) when dZ was ALREADY divided by B at loss output, silently shrinking bias gradients by extra 1/B!",
      "relevance": "Extremely common bug breaking bias adaptation cleanly on large batches."
    },
    {
      "term": "Global Gradient L2 Norm",
      "definition": "Single Euclidean vector norm combining all weight and bias gradient tensors across every layer.",
      "relevance": "Used by clip_grad_norm_ to curb gradient spikes safely without altering direction."
    },
    {
      "term": "Frozen Layer Pass-Through",
      "definition": "Omitting dW/db calculation on frozen pretrained layers while still propagating dZ = dA * f'(Z) backward if needed.",
      "relevance": "Saves compute during partial fine-tuning."
    }
  ],
  "formulas": [
    {
      "name": "Complete Reverse Gradient Loop (`L` Layers, L2 Regularized, Mean-Normalized `dZ^(L)`)",
      "equation": "dW^(l) = A^(l-1).T @ dZ^(l) + lam * W^(l)   |   db^(l) = sum(dZ^(l), axis=0)   |   dZ^(l-1) = (dZ^(l) @ W^(l).T) * f'(Z^(l-1))",
      "note": "Notice **Critical Warning**: because `dZ^(L)` already includes `/ B`, `db^(l)` uses **`np.sum(axis=0)`** (`NEVER np.mean(axis=0)` which divides by `B` twice!!)."
    }
  ],
  "caseStudies": [
    {
      "domain": "Catching the Notorious `np.mean(dZ)` vs `np.sum(dZ)` Bias Double-Division Bug (`B = 64`)",
      "title": "Proving `np.sum(dZ, axis=0)` Matches Exact Finite Differences While `np.mean(dZ)` Fails by `64x`!",
      "detail": "Take any `2`-layer MLP over `B = 64` batch rows with Mean Cross-Entropy (`dZ2 = (P - Y_oh) / 64`): checking **`db2 = np.sum(dZ2, axis=0)`** matches Centered Finite Differences cleanly to **`< 1e-10`**, whereas erroneously writing **`np.mean(dZ2, axis=0)`** underestimates bias gradients **`64x` too tiny** (`rel_err = 0.969 -> 97% broken!` )!",
      "outcome": "Cures one of the most frequent hand-coded NumPy MLP bugs forever."
    }
  ],
  "pitfalls": [
    "Writing **`db = np.mean(dZ, axis=0)` when `dZ` ALREADY divided by `B`** (`divides bias gradient by B^2 -> 64x smaller bias learning!` ).",
    "Adding **`+ lambda * W` onto `dZ`** instead of directly onto **`dW`** (`corrupts backward error propagation across earlier layers!` ).",
    "Forgetting **`keepdims`** checks when `B = 1` or `(D, 1)` vectors transpose cleanly."
  ],
  "bestPractices": [
    "Put explicit `assert dW.shape == W.shape and db.shape == b.shape` right after computing each layer's gradients.",
    "Normalize Loss strictly by `/ B` ONCE inside `delta^(L)`, then strictly use `@` (`sums over B`) and `np.sum(..., axis=0)` (`sums over B`) upstream!",
    "Clip Global Norm across ALL `(dW, db)` tensors together whenever `||G|| > max_norm`."
  ],
  "hintPrompt": "You write an MLP with `B = 64` samples using **`dZ_out = (y_hat - y) / 64.0`** cleanly at the Output Layer. To compute Hidden Layer Bias Gradient `db1`, do you write **`np.sum(dZ1, axis=0)`** OR **`np.mean(dZ1, axis=0)`**—and by what factor does the wrong one deviate from true Finite Differences?",
  "diagnosticQuestions": [
    {
      "id": "bp4_q1",
      "scenario": "If batch loss divides by B = 32 cleanly (`dZ_out = (P - Y)/32`), how MUST bias gradient db^(l) compute from dZ^(l) (`shape (32, H)`)?",
      "options": [
        {
          "label": "A",
          "text": "np.mean(dZ^(l), axis=0)"
        },
        {
          "label": "B",
          "text": "np.sum(dZ^(l), axis=0) — because `1/32` is already inside dZ^(l), calling mean() divides by 32 TWICE (32x too small!)!"
        },
        {
          "label": "C",
          "text": "np.sum(dZ^(l), axis=1)"
        },
        {
          "label": "D",
          "text": "dZ^(l).T @ dZ^(l)"
        }
      ],
      "correct": "B",
      "explanation": "Matrix multiply A_prev.T @ dZ sums across axis B automatically; bias must use matching np.sum(dZ, axis=0)."
    },
    {
      "id": "bp4_q2",
      "scenario": "Given incoming activation A_prev shape `(64, 20)` and downstream error dZ shape `(64, 50)`, what exact matrix product gives weight gradient dW (`shape (20, 50)`)?",
      "options": [
        {
          "label": "A",
          "text": "dZ @ A_prev"
        },
        {
          "label": "B",
          "text": "A_prev.T @ dZ (shape (20, 64) @ (64, 50) -> (20, 50)!)"
        },
        {
          "label": "C",
          "text": "A_prev @ dZ.T"
        },
        {
          "label": "D",
          "text": "dZ.T @ A_prev.T"
        }
      ],
      "correct": "B",
      "explanation": "Transpose incoming activation A_prev to align batch dimension 64 in the middle, yielding exact W shape."
    }
  ],
  "teacherNote": "Prove ALL Gradient Calculation rules in `Topic 4 Lab`: **(1) Exact Shape & Value Verification of `(dW1, db1, dW2, db2)` + L2 Weight Decay Against Finite Diff (`< 1e-9`)**, **(2) Exposing `np.mean(dZ)` Bias Double-Division `64x` Bug**, AND **(3) Global Norm Gradient Clipping Scaling!**",
  "faqs": [
    {
      "id": "bp4_faq_1_dw_eq",
      "question": "Write the exact vectorized Weight Gradient formula for dense layer l over batch B.",
      "answer": "dW^(l) = A^(l-1).T @ dZ^(l) (+ lam * W^(l) if L2 regularized).",
      "hint": "A^T @ dZ."
    },
    {
      "id": "bp4_faq_2_db_eq",
      "question": "Write the exact vectorized Bias Gradient formula for dense layer l (`when dZ already carries / B`).",
      "answer": "db^(l) = np.sum(dZ^(l), axis=0) — strictly SUM over batch axis 0!",
      "hint": "Sum axis 0."
    },
    {
      "id": "bp4_faq_3_mean_bug",
      "question": "Why is calling `np.mean(dZ, axis=0)` wrong when `dZ^(L)` was already normalized by `/ B`?",
      "answer": "It divides bias gradients by batch size `B` a SECOND time, making bias steps `B` times (`e.g. 64x`) too tiny!",
      "hint": "64x bug."
    },
    {
      "id": "bp4_faq_4_shape_128",
      "question": "Verify tensor shapes: `A_prev (128, 32)`, `dZ (128, 64)`. Check `dW` shape and inner contraction axis.",
      "answer": "(32, 128) @ (128, 64) -> (32, 64) matching W^(l), summing cleanly over 128 batch rows!",
      "hint": "Shape 32x64."
    },
    {
      "id": "bp4_faq_5_l2_local",
      "question": "Does L2 Regularization gradient `+ lam * W^(l)` propagate backward inside `dZ` toward previous layers?",
      "answer": "No! Each matrix penalty `0.5*lam*||W^(l)||_F^2` differentiates strictly locally wrt `W^(l)` only.",
      "hint": "Local L2."
    },
    {
      "id": "bp4_faq_6_no_b_l2",
      "question": "Should Bias Gradient `db^(l)` ever receive `+ lam * b^(l)` penalty?",
      "answer": "Standard practice excludes biases cleanly (`0.0` decay) to keep baseline offsets unbiased.",
      "hint": "Skip bias L2."
    },
    {
      "id": "bp4_faq_7_outer_b1",
      "question": "How does `A^(l-1).T @ dZ^(l)` interpret geometrically for 1 single sample (`B = 1`)?",
      "answer": "A pure rank-1 outer product `a_prev[:, None] @ dZ[None, :]` where row `i`, col `j` equals `a_prev_i * delta_j`!",
      "hint": "Outer product."
    },
    {
      "id": "bp4_faq_8_dead_in",
      "question": "When `A_prev[b, i] == 0.0` (`e.g. dead ReLU or zero pixel`), what happens to sample b's contribution to `dW[i, j]`?",
      "answer": "Zero (`0.0 * delta_j = 0.0`) — inactive features cannot update their outgoing weight!",
      "hint": "Zero input->0 grad."
    },
    {
      "id": "bp4_faq_9_b_always",
      "question": "Even when `A_prev == 0.0`, does sample `b` STILL update Bias `b[j]`?",
      "answer": "YES! Because `dz_j / db_j == 1.0`, `db[j]` receives full `delta_j` cleanly regardless of zero inputs!",
      "hint": "Bias always updates."
    },
    {
      "id": "bp4_faq_10_glob_norm",
      "question": "How is Global Gradient L2 Norm computed cleanly across an entire L-layer MLP?",
      "answer": "`sqrt(sum_{l} (np.sum(dW^(l)**2) + np.sum(db^(l)**2)))` — combining all parameters into one joint vector norm!",
      "hint": "Global norm."
    },
    {
      "id": "bp4_faq_11_clip_dir",
      "question": "Why rescale ALL tensors by identical scalar `C / total_norm` during Global Norm Clipping?",
      "answer": "Preserves exact relative gradient direction across all weights & layers while capping step radius <= `eta * C`.",
      "hint": "Keep direction."
    },
    {
      "id": "bp4_faq_12_accum",
      "question": "In Gradient Accumulation across `K = 4` micro-batches, how do parameter gradients update?",
      "answer": "Add micro-batch `dW_k, db_k` into accumulators (`divided by 4`), calling optimizer step & resetting to 0 cleanly every 4th pass!",
      "hint": "Micro accum."
    },
    {
      "id": "bp4_faq_13_assert_shp",
      "question": "Why assert `grad.shape == param.shape` inside manual Backprop tests?",
      "answer": "Catches accidental 1D/2D axis transposition or rank-drop shape bugs immediately.",
      "hint": "Shape invariant."
    },
    {
      "id": "bp4_faq_14_grad_none",
      "question": "What causes `grad` of a layer parameter inside PyTorch to stay `None` after `.backward()`?",
      "answer": "Either `requires_grad=False`, the layer wasn't used in `forward()`, or output was detached via `.detach()`!",
      "hint": "None grad."
    },
    {
      "id": "bp4_faq_15_tied_grad",
      "question": "How does Weight Tying (`W_dec = W_enc.T`) combine gradients during Gradient Calculation?",
      "answer": "Sums BOTH backward contributions cleanly: `dW_enc_total = dW_enc + dW_dec.T`!",
      "hint": "Tied grad sum."
    },
    {
      "id": "bp4_faq_16_lab_chk",
      "question": "In `Topic 4 Lab`, why did `db1` match Centered Finite Differences (`< 1e-8`) across all `8` hidden biases?",
      "answer": "Because exact Chain Rule `dZ1 = (dZ2 @ W2.T) * (1 - A1^2)` paired cleanly with `np.sum(dZ1, axis=0)` matches analytical calculus identically!",
      "hint": "Exact match."
    },
    {
      "id": "bp4_faq_17_freeze_save",
      "question": "When freezing a pretrained backbone in Transfer Learning (`requires_grad=False`), why skip storing `dW` yet still allow input flow if needed?",
      "answer": "Setting `requires_grad=False` avoids allocating gradient buffers & computing `A_prev.T @ dZ` on frozen matrices, saving RAM & compute!",
      "hint": "Save RAM frozen."
    },
    {
      "id": "bp4_faq_18_dw_const",
      "question": "Does increasing Batch Size `B = 32 -> 512` linearly double Gradient Calculation memory (`dW`)?",
      "answer": "No! `dW` holds shape `(D_in, D_out)` invariant to `B`—only the Forward Cache (`A, Z`) and `dZ` scale linearly with `B`!",
      "hint": "dW constant."
    },
    {
      "id": "bp4_faq_19_sq_t",
      "question": "What if a developer swaps `@` order wrongly into `dZ.T @ A_prev`?",
      "answer": "Produces transposed `(D_out, D_in)` shape crashing immediately against `W (D_in, D_out)` (`unless D_in == D_out` square matrix -> caught instantly by Finite Diff Check!` ).",
      "hint": "Square transpose trap!"
    },
    {
      "id": "bp4_faq_20_sq_fd",
      "question": "Notice that square-layer warning (`when D_in == D_out` e.g. `64 -> 64`): why can `dZ.T @ A_prev` sneak silently past shape assertions?",
      "answer": "Because BOTH `(64, 64)` and transposed `(64, 64)` share equal shape! Only **Finite-Difference Gradcheck** catches a transpose flip on square layers!",
      "hint": "FiniteDiff rescues!"
    },
    {
      "id": "bp4_faq_21_matmul_dom",
      "question": "Compare Gradient Calculation cost for `W` vs `b`: which takes virtually 99.9% of arithmetic FLOPs?",
      "answer": "`A_prev.T @ dZ` (`O(B * D_in * D_out)` matrix multiply) dwarfs `np.sum(dZ, axis=0)` (`O(B * D_out)`).",
      "hint": "Matmul dominates."
    },
    {
      "id": "bp4_faq_22_param_grp",
      "question": "Can you mix per-parameter Weight Decay (`wd = 0.01` on `W`, `0.0` on `b` and `LayerNorm`) cleanly in AdamW?",
      "answer": "Yes—construct two optimizer `param_groups`: weights with decay vs 1D biases/norm params with `weight_decay=0.0`.",
      "hint": "Param groups."
    },
    {
      "id": "bp4_faq_23_upd_rat",
      "question": "What simple metric (`Update Ratio`) divides parameter gradient scale by weight scale cleanly?",
      "answer": "`eta * ||dW|| / ||W||` (`target ~1e-3`).",
      "hint": "Ratio ~1e-3."
    },
    {
      "id": "bp4_faq_24_drop_test",
      "question": "Before writing a complex backprop formula by hand, what fast check ensures signs aren't inverted?",
      "answer": "Step `w -= 1e-4 * dW` on 1 single dummy batch and assert total scalar loss drops cleanly `L_new < L_old`!",
      "hint": "Loss drops!"
    },
    {
      "id": "bp4_faq_25_summary",
      "question": "Summarize Gradient Calculation in two equations.",
      "answer": "`dW^(l) = A^(l-1).T @ dZ^(l) + lam*W^(l)` and `db^(l) = np.sum(dZ^(l), axis=0)`.",
      "hint": "Two equations."
    }
  ]
};

export default function Topic4() {
  return (
    <BackpropTopicShell
      topicIndex={4}
      labCode={labCode}
      noteText={noteText}
      {...TOPIC_DATA}
    />
  );
}
