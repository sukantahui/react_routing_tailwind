import React from "react";
import BackpropTopicShell from "../../backpropagation/BackpropTopicShell";
import labCode from "./topic5_files/weight_updates_sync_vs_stale_adamw_lab.py?raw";
import noteText from "./topic5_files/topic5_notes.txt?raw";

const TOPIC_DATA = {
  "title": "Weight updates",
  "badgeCategory": "Synaptic Step Mechanics • Sync Snapshots, Momentum vs AdamW & Weight Decay",
  "studioMode": "update",
  "heroSummary": "**Weight Updates (`W^(t+1) = W^(t) - eta * Step(dW^(t))`)** conclude each backward cycle by shifting synaptic weight matrices downhill—requiring **strict synchronous snapshot safety (`finish ALL backward dW/dZ BEFORE mutating ANY W`!)**, **Weight Decay (`(1 - eta*lam) W` decoupled from Adam)**, and **Momentum / Adaptive scaling**!",
  "kpis": [
    {
      "label": "Synchronous Rule",
      "value": "Backprop First, Step Last",
      "sub": "Never mutate W_next mid-backward pass!"
    },
    {
      "label": "Vanilla SGD + L2",
      "value": "(1 - eta*lam)W - eta*g",
      "sub": "Shrinks large weights smoothly every update"
    },
    {
      "label": "Momentum Step",
      "value": "v <- b*v + g; W <- W - eta*v",
      "sub": "Smooths mini-batch jitter + beats ravines"
    },
    {
      "label": "AdamW Step",
      "value": "Adam(m/sqrt(v)) - eta*wd*W",
      "sub": "Decoupled uniform shrinkage across adaptive scales"
    }
  ],
  "whatWhyHowWhen": [
    {
      "tag": "WHAT",
      "heading": "Executing Safe Simultaneous Synaptic Steps Across Every MLP Layer",
      "body": "After Forward Propagation and Reverse Backpropagation produce full gradient list `[dW^(1)..dW^(L)]` and `[db^(1)..db^(L)]`, the Optimizer executes **one simultaneous parameter step** across every trainable matrix `W^(l)`: Vanilla GD/SGD runs **`W^(l) -= eta * dW^(l)`**; **Momentum** accumulates velocity `v^(l) <- beta * v^(l) + dW^(l)` before `W^(l) -= eta * v^(l)`; **AdamW** normalizes first/second moment estimates `(m_hat / (sqrt(v_hat) + eps))` plus decoupled weight decay `- eta * wd * W^(l)`!",
      "bulletPoints": [
        "Weight Updates modify parameters **strictly AFTER ALL `dZ` and `dW` across Layers `L..1` finish calculating**!",
        "Keep **`W`** matrices in weight decay groups (`wd > 0`), leaving biases & Norm parameters cleanly unpenalized (`wd = 0`)."
      ]
    },
    {
      "tag": "WHY",
      "heading": "Why Updating Layer 2 Weights Mid-Backward Corrupts Layer 1 (`Broken Reverse Pass Trap`)",
      "body": "Beginner Trap (`when writing manual backprop loops`!): writing **`W2 -= eta * dW2`** directly inside the Layer 2 block *before* running **`dZ1 = (dZ2 @ W2.T) * f'(Z1)`**! Look what breaks: **`W2.T` now holds ALREADY-MUTATED future weights (`W2^(t+1)` instead of frozen `W2^(t)`)**, poisoning `dZ1`, `dW1`, and `db1` off true gradient flow!",
      "bulletPoints": [
        "True Backprop ALWAYS computes **every `[dW, db]` into gradient buffers first**, THEN runs a dedicated update loop!",
        "Explains why PyTorch cleanly separates `loss.backward()` (`gradient computation`) from `optimizer.step()` (`parameter updates`)!"
      ]
    },
    {
      "tag": "HOW",
      "heading": "Comparing AdamW Decoupled Weight Decay vs. Classical L2 Inside Adaptive Optimizers",
      "body": "Notice why **AdamW (`Loshchilov & Hutter 2019`)** displaced original `Adam + L2 loss penalty`: in naive `Adam + L2`, adding `+ lam*W` inside `g` causes Adam's denominator **`sqrt(v_t)`** (`huge on steep layers!`) to divide away regularization unevenly (`shrinking high-gradient weights LESS than flat-gradient weights!` ). **AdamW decouples `- eta * wd * W` cleanly outside `sqrt(v_t)`**, applying uniform proportional decay everywhere just like SGD+L2!",
      "bulletPoints": [
        "Notice **AdamW step scaling**: `m <- b1*m + (1-b1)*g`; `v <- b2*v + (1-b2)*g^2`; bias-correct `m_hat, v_hat`; `W <- (1 - eta*wd)*W - eta * m_hat / (sqrt(v_hat) + eps)`.",
        "Common sweet spots: **AdamW `lr = 3e-4..1e-3, wd = 0.01`** vs **SGD+Momentum `lr = 0.01..0.1, wd = 1e-4`**."
      ]
    },
    {
      "tag": "WHEN",
      "heading": "Choosing SGD + Momentum vs. AdamW & Monitoring Healthy Update Ratios",
      "body": "Use **AdamW (`+ Warmup + Cosine`)** as your fast, forgiving first default on deep/wide MLPs, Transformers, and sparse embedding layers (`automatically handles mismatched feature curvature scales!` ). Switch cleanly to tuned **SGD + Nesterov Momentum (`0.9`)** on standard well-normalized ConvNets or small convex sweeps targeting peak test margins. Monitor **`||W_new - W_old|| / ||W|| ~ 1e-3`** across layers!",
      "bulletPoints": [
        "Never forget **`optimizer.zero_grad()`** cleanly before every next batch (`prevents infinite gradient accumulation`!).",
        "When training in **FP16/BF16**, update master `FP32` weights so small updates don't round away to zero!"
      ]
    }
  ],
  "metaphors": [
    {
      "title": "Separate Accounting (`backward()`) vs. Payroll Transfer (`step()`)",
      "text": "Never change employee salary contracts (`W2 -= ...`) while the auditor is STILL calculating upper-floor commissions (`dZ1 = dZ2 @ W2.T`)! Finish the complete audit (`backward()`) first, THEN execute synchronous payroll (`step()`)."
    }
  ],
  "comparisonTable": {
    "title": "Neural Network Weight Update Rules Compared (`Applied to W Matrices`)",
    "headers": [
      "Optimizer Rule",
      "Update Equation",
      "Bias-Corrected / Adaptive?",
      "Default LR & Best Niche"
    ],
    "rows": [
      [
        "**Vanilla SGD + L2**",
        "`W <- (1 - eta*lam)W - eta*g`",
        "No (uniform `eta` everywhere)",
        "`0.01..0.1`; simple smooth scaled tasks"
      ],
      [
        "**SGD + Momentum (`0.9`)**",
        "`v <- 0.9v + g; W <- (1-eta*wd)W - eta*v`",
        "Velocity EMA smooths noise & canyons",
        "`0.01..0.1`; Vision CNNs, tight generalization"
      ],
      [
        "**Adam (`Legacy L2`)**",
        "L2 folded inside `g` before `/ sqrt(v)`",
        "Per-coord `m_hat / sqrt(v_hat)`",
        "`3e-4..1e-3` (L2 diluted on large grads!)"
      ],
      [
        "**AdamW (`Decoupled`!)**",
        "**`(1-eta*wd)W - eta * m_hat/(sqrt(v_hat)+eps)`**",
        "**Uniform decay + adaptive step scale!**",
        "**`3e-4..1e-3`; Modern Default for MLPs/Transformers!**"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Synchronous Update Barrier",
      "definition": "Finishing all reverse gradient calculations across layers L..1 BEFORE applying any weight mutations.",
      "relevance": "Prevents W^(t+1) from corrupting W^(t).T in earlier backward steps."
    },
    {
      "term": "AdamW (Decoupled Weight Decay)",
      "definition": "Multiplying W by (1 - eta*wd) directly outside Adam's adaptive gradient normalization denominator.",
      "relevance": "Preserves consistent weight regularization across layers with imbalanced gradients."
    },
    {
      "term": "Bias Correction (m_hat, v_hat)",
      "definition": "Dividing Adam moving averages by (1 - beta^t) during early steps t=1..20 so zero-init moments don't pull early updates toward zero.",
      "relevance": "Crucial for crisp unbiased initial optimization in Adam/AdamW."
    },
    {
      "term": "FP32 Master Weights",
      "definition": "Keeping full-precision 32-bit copy of parameters during FP16 mixed precision updates so small increments eta*g don't underflow.",
      "relevance": "Avoids training stall in large accelerated runs."
    }
  ],
  "formulas": [
    {
      "name": "AdamW Complete Per-Step Parameter Update Equations (`t = 1, 2, ...`)",
      "equation": "m_t = b1*m_{t-1} + (1-b1)*g_t   |   v_t = b2*v_{t-1} + (1-b2)*g_t^2   |   W_t = (1 - eta*wd)*W_{t-1} - eta * (m_t/(1-b1^t)) / (sqrt(v_t/(1-b2^t)) + eps)",
      "note": "Standard defaults: **`b1 = 0.9, b2 = 0.999, eps = 1e-8`** (`AdamW` updates weights & biases safely when `wd=0` on biases!)."
    }
  ],
  "caseStudies": [
    {
      "domain": "Mid-Backward Stale-Weight Bug vs Synchronous `backward() -> step()` + Pure-NumPy AdamW Ravine Win",
      "title": "Proving Premature In-Place `W2` Update Corrupts `dW1`, While AdamW Slashes `kappa = 100` Error Cleanly!",
      "detail": "Executing `Topic 5 Lab` demonstrates both core weight-update laws: **(1)** mutating `W2` prematurely inside Layer-2 backprop diverges immediately from true Finite-Diff `dW1` (`corrupted gradient!` ), while synchronous `[grad_all] -> [step_all]` matches exact calculus; **(2)** running pure-NumPy **AdamW** on an ill-conditioned **`kappa = 100` 2-layer ravine** (`where SGD stalls zig-zagging`) crushes loss down cleanly **`> 50x` lower!**",
      "outcome": "Crystallizes both update timing safety AND adaptive AdamW advantage."
    }
  ],
  "pitfalls": [
    "Mutating **`W2` inside backward propagation BEFORE computing `dZ1 = dZ2 @ W2.T`** (`corrupts Layer 1 weights!` ).",
    "Calling **`optimizer.step()` before `optimizer.zero_grad()`**—wait-free fix: ALWAYS enforce strict order `zero_grad -> forward -> loss -> backward -> step` (never call `zero_grad` right before `step`!).",
    "Using **`SGD lr = 0.1` blindly on `AdamW`** (`instant explosion!` ) or `AdamW lr = 3e-4` on raw `SGD` (`crawls 100x too slowly!` )."
  ],
  "bestPractices": [
    "Follow strict order every iteration: **`zero_grad()` -> `forward()` -> `loss()` -> `backward()` -> `clip_norm()` -> `step()`**.",
    "Prefer **AdamW (`lr=1e-3` or `3e-4`)** cleanly with decoupled Weight Decay (`0` on biases/norms).",
    "Inspect Update Ratio (`||eta * step|| / ||W|| ~ 1e-3`) per layer during debugging."
  ],
  "hintPrompt": "Why does **Adam (`without W decoupled`)** shrink a weight sitting in a **high-gradient steep coordinate (`v_t = 10,000`)** LESS via L2 penalty than a flat-gradient weight (`v_t = 0.01`), whereas **AdamW** shrinks BOTH uniformly by **`(1 - eta * wd)`**?",
  "diagnosticQuestions": [
    {
      "id": "bp5_q1",
      "scenario": "If a hand-written MLP backprop loop executes `W2 -= lr * dW2` immediately BEFORE computing `dZ1 = (dZ2 @ W2.T) * f'(Z1)`, what fails?",
      "options": [
        {
          "label": "A",
          "text": "Runs 2x faster accurately"
        },
        {
          "label": "B",
          "text": "Layer 1 error propagates backward through ALREADY-UPDATED future matrix W2^(t+1) instead of frozen W2^(t), corrupting Layer 1 gradients!"
        },
        {
          "label": "C",
          "text": "Biases update negatively"
        },
        {
          "label": "D",
          "text": "ReLU turns into Sigmoid"
        }
      ],
      "correct": "B",
      "explanation": "Always finish the entire backward sweep using frozen W^(t) BEFORE mutating any layer parameter."
    },
    {
      "id": "bp5_q2",
      "scenario": "How does `AdamW` improve upon classical `Adam + L2 penalty inside Loss`?",
      "options": [
        {
          "label": "A",
          "text": "AdamW disables momentum"
        },
        {
          "label": "B",
          "text": "AdamW decouples weight decay `- eta*wd*W` outside the `sqrt(v_hat)` adaptive denominator so shrinkage stays uniform and uncorrupted by gradient scale!"
        },
        {
          "label": "C",
          "text": "AdamW uses 0 memory states"
        },
        {
          "label": "D",
          "text": "AdamW decays biases twice"
        }
      ],
      "correct": "B",
      "explanation": "Decoupling prevents large adaptive second moments `v_t` from unintentionally weakening L2 weight decay."
    }
  ],
  "teacherNote": "Demonstrate BOTH weight-update rules numerically in `Topic 5 Lab`: **(1) Mid-Backward Premature `W2` Mutation Corruption (`diff >> 1e-2` vs Sync Exact)**, AND **(2) Pure-NumPy AdamW with Bias-Correction Beating Plain SGD Dramatically on `kappa = 100` Valley!**",
  "faqs": [
    {
      "id": "bp5_faq_1_sync",
      "question": "Why must Weight Updates wait until the ENTIRE Backpropagation loop (`L..1`) finishes?",
      "answer": "Updating W^(l+1) prematurely corrupts reverse error transport dZ^(l) = (dZ^(l+1) @ W^(l+1).T) * f'(Z^(l))!",
      "hint": "Sync barrier."
    },
    {
      "id": "bp5_faq_2_order5",
      "question": "Write the strict 5-call execution sequence of one training iteration in PyTorch / custom loops.",
      "answer": "1. `zero_grad()`, 2. `forward()`, 3. `loss()`, 4. `backward()`, 5. `optimizer.step()` (`+ clip_norm` between 4 & 5!).",
      "hint": "5-step order."
    },
    {
      "id": "bp5_faq_3_wipe_bug",
      "question": "What disaster occurs if someone accidentally calls `optimizer.zero_grad()` RIGHT BEFORE `optimizer.step()`?",
      "answer": "Calling `zero_grad()` right before `step()` wipes ALL freshly computed gradients to 0 so the network never updates at all!",
      "hint": "Wipe bug!"
    },
    {
      "id": "bp5_faq_4_omit_zero",
      "question": "What happens if someone omits `zero_grad()` completely?",
      "answer": "Gradients pile cumulatively across iterations (`g_1 + g_2 + ...`), jumping wildly out of control (`unless doing intentional K-step accumulation`!).",
      "hint": "Piling bug."
    },
    {
      "id": "bp5_faq_5_mom",
      "question": "How does **Momentum** refine vanilla weight updates `W -= eta * g`?",
      "answer": "Tracks velocity `v <- beta*v + g` (`cancelling perpendicular +/- wall bounces while compounding valley slope 1/(1-beta)`!) before `W -= eta*v`.",
      "hint": "Velocity EMA."
    },
    {
      "id": "bp5_faq_6_adamw",
      "question": "Why did **AdamW** replace original `Adam + L2` inside modern deep learning?",
      "answer": "AdamW decouples `- eta*wd*W` directly onto weights outside Adam's `/ sqrt(v_hat)` scaling so decay stays uniform everywhere!",
      "hint": "Decoupled AdamW."
    },
    {
      "id": "bp5_faq_7_bias_corr",
      "question": "What purpose does `(1 - beta^t)` Bias Correction serve in Adam / AdamW?",
      "answer": "Counteracts zero-initialized moment buffers (`m_0 = 0, v_0 = 0`) pulling first 10 steps artificially tiny toward zero!",
      "hint": "Early correction."
    },
    {
      "id": "bp5_faq_8_wd_split",
      "question": "Should Weight Matrices `W` and 1D Biases `b` use the same `weight_decay` value?",
      "answer": "No! Put 2D+ weight tensors into `weight_decay = 0.01`, and keep biases + LayerNorm/BatchNorm scalars at `weight_decay = 0.0`.",
      "hint": "Zero bias wd."
    },
    {
      "id": "bp5_faq_9_lr_diff",
      "question": "Compare natural LR defaults: `AdamW` vs `SGD + Momentum`.",
      "answer": "AdamW thrives near `1e-4..3e-3`; SGD+Momentum typically runs `10–100x` larger (`0.01..0.1`)!",
      "hint": "10-100x LR gap."
    },
    {
      "id": "bp5_faq_10_lab_adamw",
      "question": "Why did AdamW beat Plain SGD easily on `Topic 5 Lab`'s `kappa = 100` ravine?",
      "answer": "SGD is speed-capped at `eta < 0.02` by steep direction `100` (`crawling along axis 1`!), whereas AdamW scales each coordinate independently by `1 / sqrt(v_hat)`!",
      "hint": "Coordinate adapt."
    },
    {
      "id": "bp5_faq_11_fp32_master",
      "question": "In FP16 mixed-precision training, how does weight update prevent precision underflow?",
      "answer": "Maintains full `FP32` master parameter copies where small updates `eta * g` (`1e-4`) accumulate safely without rounding to zero!",
      "hint": "FP32 master."
    },
    {
      "id": "bp5_faq_12_ratio",
      "question": "What diagnostic ratio checks if your current Weight Update step size is balanced (`target ~ 1e-3`)?",
      "answer": "`||W_new - W_old|| / ||W_old||` (`~0.1%` weight movement per step).",
      "hint": "Update ratio."
    },
    {
      "id": "bp5_faq_13_ddp",
      "question": "What happens during Distributed Data Parallel (`DDP`) multi-GPU weight updates?",
      "answer": "All GPU workers run `backward()`, synchronize averaged `all_reduce` gradients cleanly across devices, THEN run identical synchronized `step()`!",
      "hint": "All-reduce."
    },
    {
      "id": "bp5_faq_14_max_norm",
      "question": "Can you clamp individual weights after update (`Weight Constraint / Max-Norm ||W_col|| <= c`)?",
      "answer": "Yes (`Projected Gradient Step`), forcing each neuron's incoming weight norm never to exceed ceiling `c` cleanly.",
      "hint": "Max-norm."
    },
    {
      "id": "bp5_faq_15_ema_wt",
      "question": "What is **Exponential Moving Average (`EMA`) of Weights** (`Polyak / SWA` at evaluation)?",
      "answer": "Maintaining a shadow smoothed weight copy `W_ema <- 0.999*W_ema + 0.001*W` (`without changing training updates`) for cleaner test accuracy (`very popular in Diffusion / ViTs!` ).",
      "hint": "Shadow EMA."
    },
    {
      "id": "bp5_faq_16_resume",
      "question": "When restoring from training crash checkpoint, why save `optimizer.state_dict()` alongside `model weights`?",
      "answer": "Restoring AdamW without its saved `(m, v)` buffers resets momentum & second-moment history to 0, causing sudden transient loss spikes on resume!",
      "hint": "Save opt state."
    },
    {
      "id": "bp5_faq_17_nan_wt",
      "question": "What happens if a tiny floating-point `NaN` lands inside ONE weight matrix during update?",
      "answer": "All downstream forward passes & gradients corrupt irreversibly to `NaN` (`must reload prior clean checkpoint with lower LR!` ).",
      "hint": "NaN poison."
    },
    {
      "id": "bp5_faq_18_wd_bound",
      "question": "With L2 decay `W <- (1 - eta*wd)*W - eta*g`, if `eta*wd >= 1` (`absurdly huge!` ), what happens to `W`?",
      "answer": "Flips negative/explodes violently! Keep `eta * wd << 0.1` (`typically ~ 1e-5..1e-3`!).",
      "hint": "Small eta*wd."
    },
    {
      "id": "bp5_faq_19_nag",
      "question": "Why does **Nesterov Momentum** evaluate gradient at `W - eta*beta*v`?",
      "answer": "Looks slightly ahead along velocity trajectory before computing slope, braking early cleanly on sharp turns!",
      "hint": "Lookahead brake."
    },
    {
      "id": "bp5_faq_20_warmup",
      "question": "How does **Learning Rate Warmup** protect initial AdamW weight updates?",
      "answer": "Smoothly eases early steps `0 -> eta_max` while `v_hat` stabilizes across initial steep gradients (`critical in Transformers!` ).",
      "hint": "Warmup safety."
    },
    {
      "id": "bp5_faq_21_zero_dw1",
      "question": "If Layer 1 Weight Update norm `||dW1||` stays zero while Layer 3 updates normally, suspect what?",
      "answer": "Dead ReLUs (`Z1 <= 0`), disconnected computational graph (`detach()`), or `requires_grad=False`!",
      "hint": "Dead Layer 1."
    },
    {
      "id": "bp5_faq_22_frozen_no_step",
      "question": "During Transfer Learning fine-tuning (`backbone frozen`), does `optimizer.step()` mutate frozen weights?",
      "answer": "No—frozen parameters (`requires_grad=False`) or omitted param groups retain exact original pretrained weights.",
      "hint": "Frozen intact."
    },
    {
      "id": "bp5_faq_23_accum_step",
      "question": "How do you execute an `8`-step Gradient Accumulation weight update loop?",
      "answer": "Call `zero_grad()` once -> loop 8 micro-batches calling `(loss/8).backward()` -> call `optimizer.step()` ONCE on 8th step!",
      "hint": "Accum cycle."
    },
    {
      "id": "bp5_faq_24_eps_why",
      "question": "Notice how `adamW` denominator adds `eps = 1e-8` inside `sqrt(v_hat) + eps`. Why?",
      "answer": "Prevents dividing by zero whenever all early gradients equal 0 (`and note tuning eps = 1e-6 slightly smooths tiny noisy gradients!`).",
      "hint": "Safe denom."
    },
    {
      "id": "bp5_faq_25_summary",
      "question": "Summarize Weight Updates in Backpropagation cleanly.",
      "answer": "Run simultaneous parameter updates strictly AFTER completing all reverse gradient sweeps, decoupling L2 decay from AdamW and zeroing grads cleanly each cycle.",
      "hint": "Recap."
    }
  ]
};

export default function Topic5() {
  return (
    <BackpropTopicShell
      topicIndex={5}
      labCode={labCode}
      noteText={noteText}
      {...TOPIC_DATA}
    />
  );
}
