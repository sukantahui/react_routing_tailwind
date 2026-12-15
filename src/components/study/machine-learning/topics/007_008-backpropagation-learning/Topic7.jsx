import React from "react";
import BackpropTopicShell from "../../backpropagation/BackpropTopicShell";
import labCode from "./topic7_files/training_cycle_lab.py?raw";
import noteText from "./topic7_files/topic7_notes.txt?raw";

const TOPIC_DATA = {
  "title": "Backpropagation training cycle",
  "badgeCategory": "End-to-End Iteration Engine • 6-Stage Loop: Zero -> Forward -> Loss -> Backward -> Clip -> Step",
  "studioMode": "cycle",
  "heroSummary": "The **Backpropagation Training Cycle** connects forward inference, scalar loss evaluation, reverse-mode chain rule (`backward`), gradient norm clipping, and synchronized optimizer updates (`step`) inside one **deterministic 6-stage loop**—requiring strict ordering (`especially zero_grad before backward and Frozen Snapshot updates!`) to guarantee stable convergence!",
  "kpis": [
    {
      "label": "Cycle Order",
      "value": "6 Strict Stages",
      "sub": "Zero -> Fwd -> Loss -> Bwd -> Clip -> Step"
    },
    {
      "label": "Cardinal Sin #1",
      "value": "Forgot zero_grad()",
      "sub": "Old grads pollute new mini-batch steps!"
    },
    {
      "label": "Cardinal Sin #2",
      "value": "Non-Atomic Update",
      "sub": "Mixing new W2 inside same-step delta1 calc!"
    },
    {
      "label": "Stability Gate",
      "value": "Clip Norm ||g|| <= tau",
      "sub": "Prevents depth spikes wrecking weights!"
    }
  ],
  "whatWhyHowWhen": [
    {
      "tag": "WHAT",
      "heading": "The Complete 6-Stage Anatomy of One Neural Network Training Step",
      "body": "Every deep learning framework (`PyTorch, JAX, TensorFlow, NumPy`) executes the exact same conceptual state machine on every mini-batch `B`: **(1) Clear Gradient Buffers (`zero_grad`), (2) Forward Sweep & Cache `(A, Z)`, (3) Scalar Loss Evaluation (`L`), (4) Reverse Backpropagation (`backward`), (5) Optional Global Gradient Clipping (`||g||_2 <= tau`), (6) Synchronized Optimizer Step (`theta <- theta - eta * m_hat`)**!",
      "bulletPoints": [
        "Stages `1–4` compute **exact gradient direction `grad L`**; Stage `5–6` safely **transform and apply parameter updates**.",
        "Notice: **Validation / Test Evaluation** disables cache saving & Stages `4–6` completely (`model.eval() + no_grad()`)."
      ]
    },
    {
      "tag": "WHY",
      "heading": "Why Strict Stage Ordering Matters (`Zero -> Forward -> Loss -> Backward -> Step`)",
      "body": "Changing the sequence breaks optimization subtly or catastrophically: forgetting **`zero_grad()`** accumulates gradients infinitely (`effective LR explodes across steps!`); running **`backward()` BEFORE caching new Forward tensors** uses stale activations (`or fails autograd version checks!` ); running **Layer-2 updates BEFORE computing Layer-1 deltas** corrupts chain-rule consistency cleanly (`non-atomic step!`). Strict ordering guarantees every step follows true negative gradient `-grad L(theta_t)`!",
      "bulletPoints": [
        "Only **Gradient Accumulation (`Micro-Batching`)** intentionally skips `zero_grad` for `K` mini-batches, dividing loss by `K` so `K * B` matches large-batch gradient cleanly!",
        "**GradScaler (Mixed Precision FP16)** wraps Stages `3–6` (`scales loss up to preserve tiny FP16 gradients, unscales before clipping & stepping!`)."
      ]
    },
    {
      "tag": "HOW",
      "heading": "Implementing an Audited Training Loop (`XOR + Non-Linear Spiral Verification`)",
      "body": "Beyond raw `loss` logging, mature engineers audit **3 live telemetry metrics** each cycle: **(1) Loss Ratio (`L_after < L_before` on sanity micro-batch)**, **(2) Global Gradient L2 Norm (`||g||_2` catching spikes/vanishing early)**, and **(3) Dead-Neuron Fraction (`mean(A == 0)` catching collapsed ReLU capacity)**. Combining these signals verifies Stage 1–6 wiring cleanly within seconds!",
      "bulletPoints": [
        "Always run the **Single-Batch Overfit Test (`10 steps on 4 samples -> Loss -> ~0.0001`)** first before scaling to 1M rows!",
        "Always compute **Gradient Norm Clipping AFTER unscaling / averaging** and **BEFORE optimizer `.step()`**."
      ]
    },
    {
      "tag": "WHEN",
      "heading": "Transitioning Cycles Across Epochs, Eval Mode & Learning Rate Schedulers",
      "body": "Use the **6-Stage Cycle** identically per mini-batch inside `Epoch Loop`; call **Learning Rate Schedulers** (`CosineDecay`, `OneCycle`) once per step or epoch **AFTER `optimizer.step()`**; switch cleanly to **Eval Mode** (`freezing Dropout & BatchNorm running stats`) between epochs to measure real generalization error without running `backward()`!",
      "bulletPoints": [
        "Shuffling dataset indices at the start of every Epoch prevents cyclic batch-order bias.",
        "Save **Best Validation Checkpoint** whenever `val_loss` drops cleanly—never wait blindly until final epoch."
      ]
    }
  ],
  "metaphors": [
    {
      "title": "Pit-Stop Checklist For Formula 1",
      "text": "Reset tools (`zero_grad`), run the lap & log telemetry (`forward + cache`), measure gap to record (`loss`), diagnose aero/tire splits backward (`backward`), cap wrench torque (`clip`), and adjust ALL four corners simultaneously (`step`) before the next lap!"
    },
    {
      "title": "Resetting Chalkboard Between Meetings",
      "text": "Skipping `zero_grad()` is like solving Tuesday's budget math directly on top of Monday's un-erased numbers—both totals mash together into nonsense!"
    }
  ],
  "comparisonTable": {
    "title": "Stage-by-Stage Audit of One Backprop Training Iteration",
    "headers": [
      "Stage",
      "Operation",
      "Reads",
      "Writes / Mutates",
      "Bug if Skipped / Misordered"
    ],
    "rows": [
      [
        "1. Reset",
        "`zero_grad()`",
        "Existing `.grad`",
        "`param.grad = 0`",
        "Old step grads contaminate current step!"
      ],
      [
        "2. Forward",
        "`Y_hat, cache = fwd(X)`",
        "`X, W, b`",
        "Tape `(A, Z)`",
        "Cannot compute local derivatives backward"
      ],
      [
        "3. Loss",
        "`L = loss(Y_hat, Y)`",
        "`Y_hat, Y`",
        "Scalar `L`",
        "No scalar root for `backward()`"
      ],
      [
        "4. Backward",
        "`grads = bwd(L, cache)`",
        "Tape `(A, Z), W`",
        "`param.grad`",
        "Parameters never receive credit!"
      ],
      [
        "5. Clip",
        "`clip_norm(grads, tau)`",
        "`param.grad`",
        "Scaled `param.grad`",
        "Spikes cause `NaN` weights in deep nets!"
      ],
      [
        "6. Step",
        "`theta -= eta * grads`",
        "`theta, param.grad`",
        "New `theta_{t+1}`",
        "Weights remain frozen at init!"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Epoch vs Iteration (Step)",
      "definition": "One Iteration runs the 6-stage training cycle on ONE mini-batch `B`; one Epoch completes `N / B` iterations covering the whole dataset once.",
      "relevance": "Distinguishes step-level LR schedules vs epoch logging."
    },
    {
      "term": "Gradient Accumulation (`K` Micro-Batches)",
      "definition": "Delaying Stages `1` & `6` (`zero_grad` & `step`) across `K` micro-batches (`scaling loss / K`) to mimic `K * B` effective batch size inside limited VRAM.",
      "relevance": "Enables large-batch LLM training on 1 GPU."
    },
    {
      "term": "Single-Batch Overfit Sanity Check",
      "definition": "Running 50 training cycles on a tiny 8-sample slice expecting Loss to plunge smoothly to `< 1e-4`, verifying zero forward/backward/step wiring errors.",
      "relevance": "Highest-ROI debugging step in ML (`Karpathy`)."
    },
    {
      "term": "Global Norm Clipping (`clip_grad_norm_`) ",
      "definition": "Rescaling the concatenated network gradient vector uniformly by `tau / ||g||` whenever `||g|| > tau` (`preserving direction while bounding magnitude`).",
      "relevance": "Inserted strictly between Stages 4 and 6."
    }
  ],
  "formulas": [
    {
      "name": "Gradient Accumulation Equivalence",
      "equation": "grad_full = (1/K) * sum_{k=1..K} grad_{micro,k}  ==  d(sum L_k/K)/dtheta",
      "note": "Wait `K` steps before `optimizer.step()` + `zero_grad()`!"
    },
    {
      "name": "Global Norm Clipping Equation",
      "equation": "if ||g||_2 > tau:  g <- g * (tau / ||g||_2)   where ||g||_2 = sqrt(sum ||g_i||^2)",
      "note": "Preserves exact descent direction!"
    },
    {
      "name": "PyTorch Canonical Training Loop",
      "equation": "opt.zero_grad(); L = loss_fn(model(X), Y); L.backward(); clip(params, 1.0); opt.step()",
      "note": "Exact 5-line implementation of Stages 1–6!"
    }
  ],
  "caseStudies": [
    {
      "domain": "Parity / Non-Linear XOR Benchmark (`2-8-1` MLP)",
      "title": "Watching All 6 Stages Solve Non-Linear XOR From Scratch in NumPy",
      "detail": "A single linear layer stalls permanently at `50%` accuracy (`loss = 0.693`) on XOR. Running `400` pure-NumPy 6-stage cycles (`zero -> fwd -> BCE -> bwd -> clip -> SGD+momentum`) drops loss cleanly to `< 0.01` with `100%` accuracy!",
      "outcome": "Complete end-to-end validation of forward, backward, clip, and step wiring."
    },
    {
      "domain": "Micro-Batch LLM Training (`VRAM Constraint`)",
      "title": "Simulating Batch 256 With Batch 32 x `K = 8` Accumulation Steps",
      "detail": "Single GPU OOMs at Batch `256`. Running `L / 8` backward for `8` steps BEFORE calling `clip + step + zero_grad` achieves bit-for-bit identical batch gradients cleanly within `1/8` VRAM!",
      "outcome": "Trained smoothly with identical convergence curve."
    }
  ],
  "pitfalls": [
    {
      "title": "Calling `model.eval()` & Forgetting `model.train()` Next Epoch",
      "detail": "Leaves Dropout disabled and BatchNorm stats frozen for the rest of training!"
    },
    {
      "title": "Evaluating Validation Accuracy With Gradients Enabled",
      "detail": "Wastes massive VRAM holding autograd activation graphs across the entire validation pass (`always wrap eval in no_grad()`!)."
    },
    {
      "title": "Forgetting `.zero_grad()` Between Standard Mini-Batches",
      "detail": "Early iterations seem fast, then noisy gradient accumulation triggers oscillation and divergence (`NaN`)."
    }
  ],
  "bestPractices": [
    {
      "title": "Log Both Loss AND Global Grad Norm `||g||_2` Every `N` Steps",
      "detail": "When loss plateaus, grad norm tells immediately whether gradients vanished (`1e-7`) or exploded (`1e4`)."
    },
    {
      "title": "Always Assert Overfit on `1` Tiny Batch First",
      "detail": "If `4` samples can't overfit in `100` cycles, never waste `6` hours training on `1,000,000` samples!"
    },
    {
      "title": "Separate `forward_with_cache` Cleanly From `backward_from_cache`",
      "detail": "Modularizing Stages `2` and `4` makes unit finite-difference gradient checking trivial."
    }
  ],
  "hintPrompt": "Trace Stages 1 through 6 on our XOR MLP lab (`checking zero_grad + micro-batch equivalence + 100% XOR convergence`)!",
  "diagnosticQuestions": [
    {
      "id": "bp7_dq1",
      "scenario": "You are training with `K = 4` gradient accumulation steps (`micro-batch = 8`, effective batch `= 32`). Where in the micro-batch loop should `optimizer.step()`, `clip_grad_norm_()`, and `optimizer.zero_grad()` happen?",
      "options": [
        {
          "label": "A",
          "text": "Every micro-batch (`before accumulating 4 steps`)"
        },
        {
          "label": "B",
          "text": "Inside `loss.backward()` before computing loss"
        },
        {
          "label": "C",
          "text": "Scale `loss / 4` each micro-batch, accumulate `4` backward calls, then run `clip -> step -> zero_grad` ONCE every `4th` micro-batch"
        },
        {
          "label": "D",
          "text": "Run `zero_grad()` after Step 1 only and never again"
        }
      ],
      "correct": "C",
      "explanation": "Dividing each micro-loss by `K = 4` and summing `.grad` over 4 backward calls yields the exact mean gradient over `32` samples before clipping, stepping, and clearing!"
    },
    {
      "id": "bp7_dq2",
      "scenario": "Why MUST `torch.nn.utils.clip_grad_norm_` run AFTER `loss.backward()` and BEFORE `optimizer.step()`?",
      "options": [
        {
          "label": "A",
          "text": "Because gradients do not exist yet before `.backward()`, and after `.step()` huge unclipped steps have already corrupted weights!"
        },
        {
          "label": "B",
          "text": "Because clipping runs forward pass automatically"
        },
        {
          "label": "C",
          "text": "Because optimizer step erases learning rate"
        },
        {
          "label": "D",
          "text": "Clipping only adjusts bias vectors"
        }
      ],
      "correct": "A",
      "explanation": "Backward fills `.grad`, Clip caps spike magnitudes cleanly, and Step reads `.grad` to update parameters safely."
    }
  ],
  "teacherNote": "Show the 6-stage loop as a closed ring diagram! Highlight TWO subtle traps right on the ring: forgetting Stage 1 (`zero_grad`) and reversing Stage 4/6 (`updating W2 mid-backprop`). Then watch XOR converge live to `100%`.",
  "faqs": [
    {
      "id": "bp7_faq_1_six_stages",
      "question": "List the 6 exact ordered stages of one Backpropagation Training Cycle.",
      "answer": "1. Zero gradients (`zero_grad`), 2. Forward Sweep & cache `(A, Z)`, 3. Evaluate Scalar Loss `L`, 4. Reverse `backward()`, 5. Global Gradient Clip `<= tau`, 6. Optimizer `.step()`.",
      "hint": "6-stage loop."
    },
    {
      "id": "bp7_faq_2_zero_bug",
      "question": "What happens immediately if Stage 1 (`zero_grad()`) is forgotten inside a standard loop?",
      "answer": "Gradients from Step `t-1` remain added inside `param.grad`, summing old directions into Step `t` causing erratic drift or `NaN` spikes.",
      "hint": "Old grad leak."
    },
    {
      "id": "bp7_faq_3_eval_nograd",
      "question": "Why does Validation (`model.eval()`) skip Stages `4, 5, 6` and run under `no_grad()`?",
      "answer": "Evaluation never updates parameters (`no backward gradients needed`), so skipping activation graph caching slashes VRAM use and speeds evaluation up cleanly.",
      "hint": "Eval savings."
    },
    {
      "id": "bp7_faq_4_step_target",
      "question": "Does `optimizer.step()` modify the network's activations directly, or its weights?",
      "answer": "Parameters (`W, b`) only! Updated weights take effect on activations during the NEXT Step's Forward pass (`Stage 2`).",
      "hint": "Modifies params."
    },
    {
      "id": "bp7_faq_5_grad_accum",
      "question": "How does `Gradient Accumulation` simulate a large batch `4 * B` on a GPU holding only batch `B`?",
      "answer": "Runs Forward + Loss/4 + Backward `4` times WITHOUT calling `zero_grad` or `step`, then clips & steps ONCE every 4th micro-batch!",
      "hint": "Micro-batching."
    },
    {
      "id": "bp7_faq_6_micro_proof",
      "question": "Why did our `Topic 7 Lab` verify `0.5 * (m1_g + m2_g) == full_g` to `1e-14`?",
      "answer": "Because Mean Loss derivatives are strictly linear across samples—averaging 2 half-batch gradients gives the exact full-batch gradient!",
      "hint": "Exact linearity."
    },
    {
      "id": "bp7_faq_7_sched_order",
      "question": "Should Learning Rate Schedulers (`scheduler.step()`) run BEFORE or AFTER `optimizer.step()`?",
      "answer": "AFTER `optimizer.step()` (`PyTorch warns explicitly if scheduler.step() runs before step()`, skipping the initial epoch LR cleanly!).",
      "hint": "After opt step."
    },
    {
      "id": "bp7_faq_8_one_batch",
      "question": "What is the fastest empirical sanity check verifying a brand-new Backprop training loop has zero bugs?",
      "answer": "Overfit ONE single tiny batch (`4–8 samples`) cleanly down to `loss < 1e-4` within 100 cycles (`Karpathy's 1-batch rule`).",
      "hint": "Overfit 1 batch."
    },
    {
      "id": "bp7_faq_9_fp16_clip",
      "question": "Why must Gradient Norm Clipping happen AFTER gradient unscaling (`in Mixed Precision FP16`)?",
      "answer": "Unscaled gradients preserve real magnitudes—clipping while multiplied by `65536x` loss scale would falsely clamp valid tiny gradients!",
      "hint": "Clip unscaled."
    },
    {
      "id": "bp7_faq_10_scalar_loss",
      "question": "Can you run `loss.backward()` cleanly if `Loss` is a vector of per-sample losses `[0.2, 0.8]`?",
      "answer": "No—`backward()` starts from a SCALAR (`shape ()`) unless explicit weighting vector `v` is supplied (`always .mean() or .sum() first!`).",
      "hint": "Scalar required."
    },
    {
      "id": "bp7_faq_11_diag_norm",
      "question": "What telemetry tells you whether a plateaued loss suffers from Vanishing vs Exploding gradients?",
      "answer": "Global Gradient L2 Norm `||g||_2`: near `1e-7` means vanishing / dead neurons; oscillating `1e3+` means exploding steps / high LR.",
      "hint": "Grad norm audit."
    },
    {
      "id": "bp7_faq_12_iters_calc",
      "question": "In one Epoch of `N = 640` samples with batch `B = 32`, how many Backprop Training Cycles execute?",
      "answer": "`640 / 32 = 20` full iterations (`weight updates`) per epoch.",
      "hint": "Iterations/epoch."
    },
    {
      "id": "bp7_faq_13_shuffle",
      "question": "Why do frameworks shuffle dataset samples BEFORE slicing mini-batches each Epoch?",
      "answer": "Prevents the optimizer from memorizing cyclic class ordering or getting biased updates from correlated consecutive rows.",
      "hint": "Shuffle batches."
    },
    {
      "id": "bp7_faq_14_xor_why",
      "question": "If `L_fin` dropped to `0.004` and XOR accuracy hit `100%` in `Topic 7 Lab`, why did a linear perceptron fail XOR completely?",
      "answer": "Linear models draw 1 straight line; XOR requires folding space with hidden non-linear neurons trained jointly via Backprop!",
      "hint": "Hidden fold."
    },
    {
      "id": "bp7_faq_15_no_mid_step",
      "question": "Should Weight Updates modify `W2` DURING Stage 4 (`backward`) while Layer 1 deltas are still running?",
      "answer": "NEVER—Layer 1 requires original `W2` from Stage 2 (`Frozen Snapshot Rule`); all updates wait together inside Stage 6!",
      "hint": "Frozen snapshot."
    },
    {
      "id": "bp7_faq_16_train_mode",
      "question": "What happens if `model.train()` isn't restored right after running validation inside an Epoch loop?",
      "answer": "Dropout stays disabled (`testing behavior`) and BatchNorm stops updating running statistics (`skewed train loss!`).",
      "hint": "Restore train()."
    },
    {
      "id": "bp7_faq_17_multi_loss",
      "question": "How do multi-task networks (`e.g., Bounding Box Loss + Class Loss`) execute Backprop in 1 cycle?",
      "answer": "Combine into one scalar `L_total = w1*L_box + w2*L_cls` and call `L_total.backward()` ONCE (`reverse tape sums all branches cleanly`).",
      "hint": "Multi-task loss."
    },
    {
      "id": "bp7_faq_18_adam_step",
      "question": "What happens inside Momentum/Adam `.step()` compared to vanilla SGD `.step()`?",
      "answer": "They read `.grad` similarly, update internal moving buffers (`m_t, v_t`), and take adaptive momentum-smoothed steps.",
      "hint": "Adaptive step."
    },
    {
      "id": "bp7_faq_19_free_cache",
      "question": "Is `cache` `(A, Z)` kept forever after `loss.backward()` finishes?",
      "answer": "No—frameworks free forward activation caches right after `.backward()` exits Stage 4 so GPU VRAM clears cleanly for the next step.",
      "hint": "Frees memory."
    },
    {
      "id": "bp7_faq_20_mem_leak",
      "question": "If an exception crashes between Stage 2 and Stage 4, why might GPU memory stay leaked?",
      "answer": "Local tracebacks retain frame references holding forward activation graphs until cleared.",
      "hint": "Traceback ref."
    },
    {
      "id": "bp7_faq_21_global_vs_elem",
      "question": "Why clip using GLOBAL norm `sqrt(sum_all ||g_l||^2)` instead of per-layer hard clipping `[-1, 1]`?",
      "answer": "Element-wise clipping breaks the exact true gradient direction (`skewing toward 45 deg diagonals`), while global norm scales uniformly cleanly!",
      "hint": "Keeps direction."
    },
    {
      "id": "bp7_faq_22_step_eval",
      "question": "How often should you evaluate validation loss across very large epochs?",
      "answer": "Every N steps (`e.g., every 1,000 steps`) rather than waiting days for a massive epoch to finish.",
      "hint": "Step-based eval."
    },
    {
      "id": "bp7_faq_23_batch_invar",
      "question": "Does Batch Size change the mathematical role of Backprop inside a single cycle?",
      "answer": "No—only vector dimension `B` scales inside matrix ops (`(B, D)`), while Stage 1–6 ordering stays identical.",
      "hint": "Same cycle."
    },
    {
      "id": "bp7_faq_24_two_asserts",
      "question": "When checking a custom PyTorch/NumPy cycle, what 2 assertions catch 95% of subtle errors?",
      "answer": "1. Finite-Diff `rel_err < 1e-7`, 2. `L(theta_after) < L(theta_before)` on a small smooth test step.",
      "hint": "2 golden asserts."
    },
    {
      "id": "bp7_faq_25_summary",
      "question": "Summarize the Backprop Training Cycle cleanly.",
      "answer": "A strict 6-stage state loop—Zero -> Forward+Cache -> Scalar Loss -> Reverse Backward -> Norm Clip -> Synchronized Step—converging deep weights reliably.",
      "hint": "Concise summary."
    }
  ]
};

export default function Topic7() {
  return (
    <BackpropTopicShell
      topicIndex={7}
      labCode={labCode}
      noteText={noteText}
      {...TOPIC_DATA}
    />
  );
}
