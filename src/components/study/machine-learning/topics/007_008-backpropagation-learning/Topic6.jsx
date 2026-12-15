import React from "react";
import BackpropTopicShell from "../../backpropagation/BackpropTopicShell";
import labCode from "./topic6_files/bias_updates_lab.py?raw";
import noteText from "./topic6_files/topic6_notes.txt?raw";

const TOPIC_DATA = {
  "title": "Bias updates",
  "badgeCategory": "Shift Parameter Adaptation • Batch Sum Rule, No Weight Decay & Norm Cancellation",
  "studioMode": "update",
  "heroSummary": "**Bias Updates (`b^(l) <- b^(l) - eta * db^(l)`)** shift every neuron's activation threshold left or right—uniquely computed as the **batch sum across `N` samples (`db^(l) = sum_i delta_i^(l)`)**, **EXCLUDED from L2 Weight Decay (`keeping offset flexibility unpenalized!`)**, and becoming **redundant whenever `BatchNorm / LayerNorm` immediately follows (`use bias=False!`)**!",
  "kpis": [
    {
      "label": "Bias Gradient Rule",
      "value": "db = sum(delta, axis=0)",
      "sub": "Unit input Jacobian (dZ/db = 1.0) sums errors"
    },
    {
      "label": "L2 Regularization",
      "value": "SKIP Weight Decay!",
      "sub": "Zero variance shrink; keeps shift freedom"
    },
    {
      "label": "Norm Interaction",
      "value": "bias=False w/ BN/LN",
      "sub": "Mean-centering cancels additive bias!"
    },
    {
      "label": "Init Convention",
      "value": "Zeros (0.0) Default",
      "sub": "Weights break symmetry; biases stay zero"
    }
  ],
  "whatWhyHowWhen": [
    {
      "tag": "WHAT",
      "heading": "Mathematical Derivation of the Bias Update Vector `db^(l)`",
      "body": "Because pre-activation `Z^(l) = A^(l-1) W^(l) + 1 * b^(l)^T` adds bias `b^(l)` equally with coefficient **`1.0`** to every sample in the mini-batch (`dZ_{i,j} / db_j = 1.0`), the multivariate chain rule gives **`dL / db_j = sum_{i=1..B} (dL / dZ_{i,j}) * 1 = np.sum(delta, axis=0)`**! That bias vector then updates smoothly via **`b_new = b_old - eta * db`** (`no input scaling, purely threshold shifting!`).",
      "bulletPoints": [
        "Notice: if `delta = (P - Y) / B` already holds the `1/B` mean factor, `np.sum(delta, axis=0)` already emits the exact batch-averaged bias gradient!",
        "Output bias `b^(L)` directly tracks overall dataset baseline prior (`e.g., mean target y or log-odds class balance`)."
      ]
    },
    {
      "tag": "WHY",
      "heading": "Why Biases Skip L2 Weight Decay & Break Out From Pure Origin Hyperplanes",
      "body": "Without a learnable bias vector `b`, every hyperplane `w^T x = 0` is **pinned rigidly through the coordinate origin `(0, 0)`**, unable to shift left or right to fit offset data! Furthermore, standard optimizers (`AdamW`, `SGD weight_decay`) deliberately **exclude `b` (`alongside LayerNorm/BatchNorm scale/shift`) from L2 shrinkage (`lambda * W`)**: biases hold minuscule parameter count (`< 0.1%` of network!) and never amplify input-feature noise—shrinking `b` toward `0` would bias predictions toward zero mean unnecessarily!",
      "bulletPoints": [
        "Goodfellow et al. (*Deep Learning*): *Regularizing biases can introduce significant underfitting with almost zero variance reduction!*",
        "Initializing `b^(L)` directly to class log-odds (`log(p / (1-p))`) speeds up imbalanced-dataset convergence dramatically on Epoch 1 (`Karpathy Recipe`)."
      ]
    },
    {
      "tag": "HOW",
      "heading": "Implementing Optimizer Parameter Groups & `bias=False` Before Normalization Layers",
      "body": "Production training scripts split parameters cleanly into two optimizer groups: `decay_params` (`2D+ weight matrices -> weight_decay=0.01`) and **`no_decay_params` (`1D bias and norm vectors -> weight_decay=0.0`)**! And whenever a Linear or Conv layer precedes **`BatchNorm` or `LayerNorm`** (`e.g., Conv -> BN -> ReLU`), engineers set **`bias=False`** on the Linear/Conv op because subtracting the mean `z - mu(z)` cancels out any constant `+ b` instantaneously (`grad(b) == 0` anyway except floating noise)!",
      "bulletPoints": [
        "Check axis carefully in NumPy: `db = np.sum(delta, axis=0, keepdims=True)` preserves `(1, H)` broadcasting cleanly without `(H,) + (B, H)` bugs.",
        "With `ReLU`, setting a tiny positive bias (`b = +0.01`) slightly pushes initial pre-activations positive to avoid Day-1 dead neurons."
      ]
    },
    {
      "tag": "WHEN",
      "heading": "Special Care: Dead ReLU Bias Shifts, Imbalanced Output Init & Modern Transformers",
      "body": "Monitor bias updates carefully when hidden ReLU neurons stall (`a = 0` means `delta_j = 0`, so `db_j = 0` forever too!), and initialize final classification head biases cleanly on rare-event tasks (`e.g., fraud detection at 0.5% positive -> b = -5.29`) so Step 1 doesn't waste 100 steps learning the base rate! Notice modern LLMs (`LLaMA / PaLM` using `RMSNorm` + `SwiGLU`) often drop Linear biases completely (`bias=False`) for faster memory bandwidth while preserving `LayerNorm/RMSNorm` behavior!",
      "bulletPoints": [
        "Always verify `db` separately with finite differences alongside `dW`: forgetting `axis=0` collapses `db` into wrong scalar sums!",
        "Output bias `b^(L)` stays active even when ALL earlier hidden neurons go `0` (`bias alone can match dataset average!`)."
      ]
    }
  ],
  "metaphors": [
    {
      "title": "Thermostat Setpoint Offset vs Radiator Gain",
      "text": "Weights control how strongly inputs swing the temperature (`gain/slope`); **bias `b`** shifts the thermostat's baseline comfort threshold left or right (`offset`)—you shouldn't penalize a thermostat just for being centered at `22 C` instead of `0 C`!"
    },
    {
      "title": "Sliding Door On a Track",
      "text": "Without bias `b`, every neuron's decision boundary is a door nailed to the center of the room (`origin`). Updating **`b`** slides the boundary smoothly across feature space to isolate any cluster anywhere!"
    }
  ],
  "comparisonTable": {
    "title": "Weight Matrix W Updates vs Bias Vector b Updates",
    "headers": [
      "Property",
      "Weights W^(l)",
      "Biases b^(l)",
      "Practical Consequence"
    ],
    "rows": [
      [
        "Forward Role",
        "Scales & rotates inputs (`A^(l-1) W`)",
        "Translates threshold offset (`+ b`)",
        "Both needed for arbitrary hyperplanes"
      ],
      [
        "Backward Gradient",
        "`A^(l-1).T @ delta^(l)` (`depends on A`)",
        "`sum_i delta_i^(l)` (`input-independent!`)",
        "Bias updates even if input `x = 0`!"
      ],
      [
        "L2 Weight Decay",
        "Applied (`W <- W - eta*(dW + lam*W)`)",
        "EXCLUDED (`weight_decay = 0.0`)",
        "Separate optimizer `param_groups`"
      ],
      [
        "Symmetry Breaking Init",
        "MUST be random (`Xavier / He`)",
        "Safe as `0.0` (`or log-odds prior`)",
        "Different random `W` columns break ties"
      ],
      [
        "With BatchNorm",
        "Kept (`learns direction`)",
        "Set `bias=False` (`BN subtracts mean`)",
        "Saves memory + zero redundant grad"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Batch Sum Reduction (`sum(delta, axis=0)`)",
      "definition": "Summing per-sample output deltas across the batch dimension `B` because every sample shares the exact same constant `+1 * b_j` path.",
      "relevance": "Emits exact shape `(H,)` matching bias vector `b`."
    },
    {
      "term": "No-Decay Parameter Group",
      "definition": "Optimizer subset setting `weight_decay = 0.0` explicitly for `1D` bias tensors and normalization gains/offsets.",
      "relevance": "Standard practice in GPT, ViT, and ResNet recipes."
    },
    {
      "term": "Bias Redundancy in BatchNorm",
      "definition": "Because `BN(Z) = gamma * (Z - mean(Z)) / std + beta`, adding a pre-BN constant `b` adds identically to `Z` and `mean(Z)`, cancelling out to `0`.",
      "relevance": "Eliminate pre-BN biases cleanly."
    },
    {
      "term": "Base-Rate Bias Initialization",
      "definition": "Setting output layer bias `b^(L) = log(pos / neg)` so Step 0 initial probabilities match dataset imbalance immediately.",
      "relevance": "Eliminates massive Step 1 focal/CE spike."
    }
  ],
  "formulas": [
    {
      "name": "Exact Bias Gradient Rule",
      "equation": "db^(l) = dL/db^(l) = sum_{i=1..B} delta_i^(l) = delta^(l).sum(axis=0)",
      "note": "Notice `dZ/db = 1` means zero dependence on `A^(l-1)`!"
    },
    {
      "name": "SGD Bias Update (No L2 Decay)",
      "equation": "b^(l) <- b^(l) - eta * db^(l)   (NO - eta * lambda * b!)",
      "note": "Preserves free offset without origin shrinkage."
    },
    {
      "name": "BatchNorm Cancellation Proof",
      "equation": "(W x + b) - E[W x + b] = (W x - E[W x]) + (b - b) = W x - E[W x]",
      "note": "Proves `dL/db == 0` right before BatchNorm!"
    }
  ],
  "caseStudies": [
    {
      "domain": "Rare-Event Fraud Detection (`0.2% Positive`)",
      "title": "Eliminating Epoch-1 Loss Spike With Output Bias Init + No-Decay",
      "detail": "Initializing `b^(L) = 0` predicts `p = 0.50` on `99.8%` negative cases, producing huge `loss = 0.69` vs natural entropy `0.014` (`~50x waste!`). Initializing `b^(L) = ln(0.002 / 0.998) = -6.21` AND keeping `weight_decay=0.0` on `b` lets weights focus immediately on fraud patterns!",
      "outcome": "Training loss starts converged cleanly at `0.014` with zero initial weight shock!"
    },
    {
      "domain": "ConvNet Optimization (`ResNet-50`)",
      "title": "Removing 26,000 Redundant Conv Biases Preceding BatchNorm",
      "detail": "Every `Conv2d` before `BatchNorm2d` had `b` mathematically erased by mean subtraction (`dL/db == 0`). Setting `bias=False` simplified optimizer groups cleanly.",
      "outcome": "Zero accuracy loss alongside cleaner gradient audits."
    }
  ],
  "pitfalls": [
    {
      "title": "Applying L2 Weight Decay to Biases (`b`)",
      "detail": "On shifted targets (`e.g., prices centered around +500`), shrinking `b` toward `0` forces huge compensating weight growth or permanent bias underfitting!"
    },
    {
      "title": "Broadcasting Bug (`(B, H)` -> `(H,)` vs Scalar)",
      "detail": "Accidentally writing `db = np.sum(delta)` (`all axes!`) instead of `axis=0` collapses every neuron's distinct bias update into one shared wrong number."
    },
    {
      "title": "Thinking `W = 0, b = random` Breaks Symmetry",
      "detail": "Zero weights transmit identical inputs (`0`) to every hidden unit, and random biases alone still leave weights tied poorly—always randomize `W` (`keep b = 0`)."
    }
  ],
  "bestPractices": [
    {
      "title": "Split `param.ndim < 2` into `weight_decay=0.0`",
      "detail": "Modern PyTorch `AdamW` training loops filter `1D` biases and norm weights cleanly into a zero-decay param group."
    },
    {
      "title": "Audit `db` Shapes Explicitly (`keepdims=True` or exact 1D)",
      "detail": "Assert `db.shape == b.shape` right inside custom layer backward routines (`shape mismatch broadcasting causes silent bugs!`)."
    },
    {
      "title": "Use `bias=False` Before Any Mean-Subtracting Norm",
      "detail": "Zero redundant parameters, zero zero-gradient warnings before `BatchNorm` / `LayerNorm`."
    }
  ],
  "hintPrompt": "Watch how output bias `b2` updates even when `a1 = 0`, why BatchNorm cancels `b`, and why `weight_decay=0.0` applies cleanly to `b` in our lab!",
  "diagnosticQuestions": [
    {
      "id": "bp6_dq1",
      "scenario": "You are training an MLP with L2 weight decay (`lambda = 0.01`) to predict house prices un-normalized (`around $450,000`), and you accidentally apply weight decay to the output bias `b^(L)` as well.",
      "options": [
        {
          "label": "A",
          "text": "Nothing happens because bias gradients ignore regularization terms"
        },
        {
          "label": "B",
          "text": "L2 decay pulls `b^(L)` aggressively toward `0`, forcing systematic under-prediction or distorted large weights to compensate"
        },
        {
          "label": "C",
          "text": "Validation accuracy always doubles when biases shrink to zero"
        },
        {
          "label": "D",
          "text": "ReLU weights become orthogonal automatically"
        }
      ],
      "correct": "B",
      "explanation": "Penalizing large offset biases forces the model away from natural baseline offsets; standard deep learning omits biases (`and norm parameters`) from weight decay!"
    },
    {
      "id": "bp6_dq2",
      "scenario": "Why do `torch.nn.Linear(64, 128, bias=False)` + `nn.BatchNorm1d(128)` layers give ZERO difference in representational power compared to `bias=True`?",
      "options": [
        {
          "label": "A",
          "text": "BatchNorm multiplies weights by `bias` inside backprop"
        },
        {
          "label": "B",
          "text": "Adding a constant `+ b` shifts BOTH `Z` and batch `mean(Z)` identically, so `(Z + b) - mean(Z + b) = Z - mean(Z)` cancels `b` completely (`dL/db = 0`!)"
        },
        {
          "label": "C",
          "text": "Biases only work with Sigmoid layers"
        },
        {
          "label": "D",
          "text": "BatchNorm freezes Layer 1 weights"
        }
      ],
      "correct": "B",
      "explanation": "BatchNorm's mean centering eliminates any constant pre-norm shift; BN's own `beta` parameter handles the learned post-norm shift!"
    }
  ],
  "teacherNote": "Have students trace `db = delta.sum(axis=0)` by hand on `B = 3` rows: once they see `+1` multiplying `b` for EVERY sample, summing deltas across rows becomes crystal clear—and explains instantly why BatchNorm's `- mean(Z)` makes `b` vanish!",
  "faqs": [
    {
      "id": "bp6_faq_1_sum_rule",
      "question": "Why does the bias gradient equal `np.sum(delta, axis=0)` without multiplying by `A^(l-1)`?",
      "answer": "Because `Z = A W + 1 * b^T` multiplies bias `b` by constant `1.0`, so `dZ_{i,j}/db_j = 1` across every sample `i` in the batch!",
      "hint": "dZ/db = 1."
    },
    {
      "id": "bp6_faq_2_no_x_dep",
      "question": "Does output bias `b^(L)` depend on input features `X` at all?",
      "answer": "No directly—it only receives `sum_i delta_i^(L)` (`making it learn overall target offset or class prior independently`).",
      "hint": "Offset learner."
    },
    {
      "id": "bp6_faq_3_no_decay",
      "question": "Why do modern optimizers (`AdamW`, `SGD`) use `weight_decay = 0.0` specifically on bias vectors?",
      "answer": "Biases represent tiny parameter count (`<0.1%`) and shift hyperplanes freely without amplifying noisy features—decaying `b` hurts fit without curbing overfitting.",
      "hint": "Skip bias decay."
    },
    {
      "id": "bp6_faq_4_bn_cancel",
      "question": "When is `bias=False` strictly mathematically optimal on a Linear or Conv layer?",
      "answer": "Right before `BatchNorm` or `LayerNorm` mean subtraction, because `(Z + b) - mean(Z + b)` deletes `+ b` identically to zero!",
      "hint": "BN cancels b."
    },
    {
      "id": "bp6_faq_5_zero_init",
      "question": "Why is `b = 0.0` initialization safe while `W = 0.0` destroys multi-neuron learning?",
      "answer": "Random `W` weights immediately emit distinct hidden projections even starting from `b = 0`; zero `W` passes zero signal everywhere.",
      "hint": "Safe zero init."
    },
    {
      "id": "bp6_faq_6_log_odds",
      "question": "What rare case makes initializing output bias `b^(L) != 0` hugely helpful?",
      "answer": "Heavily imbalanced classification (`e.g., 1% positive`): setting `b = log(p / (1-p)) = -4.595` prevents massive Epoch-1 prior calibration loss spikes!",
      "hint": "Imbalanced prior."
    },
    {
      "id": "bp6_faq_7_dead_bias",
      "question": "What happens if a hidden ReLU unit dies (`a_j = 0` for all batch items)?",
      "answer": "`delta_j = 0` everywhere too, so BOTH `dW[:, j]` AND `db[j]` equal `0.0` (`the bias cannot shift it back alive!` ).",
      "hint": "Dead b froze."
    },
    {
      "id": "bp6_faq_8_relu_nudge",
      "question": "Why did practitioners historically initialize ReLU biases to small positive `+0.01`?",
      "answer": "Nudges pre-activations lightly into the positive ReLU active zone at Step 0 so fewer neurons die early.",
      "hint": "+0.01 init."
    },
    {
      "id": "bp6_faq_9_keepdims",
      "question": "In NumPy, why is `np.sum(delta, axis=0, keepdims=True)` safer than `np.sum(delta, axis=0)`?",
      "answer": "Keeping shape `(1, H)` prevents unexpected outer-broadcasting bugs if someone accidentally mixes `(H,)` and `(B, 1)`.",
      "hint": "Keepdims safety."
    },
    {
      "id": "bp6_faq_10_lab_shift",
      "question": "In our `Topic 6 Lab`, why was `loss_nodecay` dramatically smaller than `loss_decayed` on targets centered around `+50.0`?",
      "answer": "Decaying `b2` pulled predictions forcibly back toward `0.0`, while `weight_decay=0.0` allowed `b2` to center effortlessly near `+50.0`!",
      "hint": "Lab result."
    },
    {
      "id": "bp6_faq_11_only_b2",
      "question": "If EVERY hidden layer activation in Layer 1 equals `0.0`, can Layer 2 STILL emit non-zero predictions?",
      "answer": "Yes—via `b^(2)` alone (`y_hat = 0 * W2 + b2 = b2`), which adapts toward mean target `y` cleanly via `db2`!",
      "hint": "Output bias live."
    },
    {
      "id": "bp6_faq_12_batch_scale",
      "question": "Does changing batch size `B` require adjusting the scaling of `db`?",
      "answer": "Yes! Just like `dW`, average over `B` (`if delta already includes /B, np.sum(delta, axis=0) naturally yields mean gradient`!).",
      "hint": "Mean invariant."
    },
    {
      "id": "bp6_faq_13_bn_vs_ln",
      "question": "How does LayerNorm differ from BatchNorm regarding preceding linear biases?",
      "answer": "Because `b` is a per-channel vector and LayerNorm normalizes across channels (`NOT subtracting a per-channel mean across the batch like BatchNorm`), LayerNorm does NOT completely cancel a preceding bias vector `b`! Still, many modern LLMs (`RMSNorm / SwiGLU`) omit biases anyway for cleaner speed.",
      "hint": "BN vs LN bias!"
    },
    {
      "id": "bp6_faq_14_param_groups",
      "question": "In PyTorch, how do you verify you excluded biases cleanly from weight decay?",
      "answer": "Check parameter groups (`[{'params': decay, 'weight_decay': 0.01}, {'params': no_decay, 'weight_decay': 0.0}]` matching `ndim < 2`).",
      "hint": "Param groups."
    },
    {
      "id": "bp6_faq_15_plus_1000",
      "question": "Suppose a regression target adds `+1000` everywhere. Which single parameter absorbs `+1000` cleanly if unpenalized?",
      "answer": "Final output bias `b^(L)` absorbs `+1000` instantly with zero weight inflation.",
      "hint": "Shift invariance."
    },
    {
      "id": "bp6_faq_16_sum_ex",
      "question": "If `delta^(L) = [[+2.0], [-0.5], [+1.5]]` (`already 1/B scaled`), what is `db^(L)`?",
      "answer": "`+2.0 - 0.5 + 1.5 = +3.0` (`sum down column`).",
      "hint": "Exact sum."
    },
    {
      "id": "bp6_faq_17_no_explode",
      "question": "Can biases cause vanishing or exploding gradients by themselves?",
      "answer": "Almost never—biases don't multiply upstream deltas (`dZ_next / dZ_prev = W^T`, NOT `b`!). Only `W` norms govern Jacobians.",
      "hint": "No Jacobian effect."
    },
    {
      "id": "bp6_faq_18_dead_fwd",
      "question": "What happens if you accidentally forget to include `+ b` in Forward Pass while still computing `db` in Backward?",
      "answer": "Dead waste + finite-diff check on `b` immediately prints `g_num = 0.0 != db`!",
      "hint": "Gradcheck catches."
    },
    {
      "id": "bp6_faq_19_softmax_sum",
      "question": "In a 2-output Softmax classifier (`[p0, p1]`), if `db` updates by `[-0.2, +0.2]`, what is `db0 + db1`?",
      "answer": "Always `0.0`! Because Softmax residuals `p - y_onehot` sum to `0` across classes on every sample.",
      "hint": "Zero-sum delta."
    },
    {
      "id": "bp6_faq_20_llm_nobias",
      "question": "Why do LLaMA / Gemma / PaLM often use `bias=False` on Attention & MLP Linear layers?",
      "answer": "Reduces parameter traffic on GPUs, slightly lowers overfitting variance, and works cleanly alongside `RMSNorm` + residual connections.",
      "hint": "Modern LLM choice."
    },
    {
      "id": "bp6_faq_21_bitfit",
      "question": "Can you turn off bias updates during fine-tuning while keeping weights trainable (`or vice versa`)?",
      "answer": "Yes—`BitFit` (`Bias-only Fine-Tuning`) freezes all weights `W` and updates ONLY biases `b` (`~0.1% params`) competitively on downstream NLP tasks!",
      "hint": "BitFit trick!"
    },
    {
      "id": "bp6_faq_22_kink_move",
      "question": "If `b^(1)` increases by `+eta * 0.5`, which way does a `ReLU(w*x + b)` kink point `x = -b/w` move when `w > 0`?",
      "answer": "It moves LEFT (`more negative x threshold`), letting MORE inputs stay active (`a > 0`)!",
      "hint": "Threshold shift."
    },
    {
      "id": "bp6_faq_23_shape_db",
      "question": "What shape must `db^(l)` ALWAYS match exactly?",
      "answer": "Identical shape to `b^(l)` (`(1, H_l)` or `(H_l,)`).",
      "hint": "Shape match."
    },
    {
      "id": "bp6_faq_24_affine",
      "question": "Why is `b` called an `affine translation` parameter?",
      "answer": "`W x` is pure linear (`maps 0 -> 0`); adding `+ b` promotes it to an affine transformation (`maps 0 -> b`).",
      "hint": "Affine math."
    },
    {
      "id": "bp6_faq_25_summary",
      "question": "Summarize Topic 6 Bias Updates in one crisp sentence.",
      "answer": "Bias gradients sum sample deltas (`db = sum delta`) to freely shift thresholds, stay excluded from L2 decay, and vanish cleanly before BatchNorm.",
      "hint": "Concise summary."
    }
  ]
};

export default function Topic6() {
  return (
    <BackpropTopicShell
      topicIndex={6}
      labCode={labCode}
      noteText={noteText}
      {...TOPIC_DATA}
    />
  );
}
