import React from "react";
import ActivationTopicShell from "../../activation-functions/ActivationTopicShell";
import labCode from "./topic4_files/relu_he_init_and_dying_lab.py?raw";
import noteText from "./topic4_files/topic4_note.txt?raw";
import questions from "./topic4_files/topic4_questions.js";

const topicData = {
  "topicIndex": 4,
  "title": "ReLU function",
  "badgeCategory": "Deep Workhorse • max(0, z), Non-Saturation > 0, Sparse Codes & Dying ReLU",
  "heroSummary": "**Rectified Linear Unit `ReLU(z) = max(0, z)`** ignited the **2012 Deep Learning Explosion (`AlexNet`!)** with two deceptively simple superpowers: **strictly constant derivative `1.0` across ALL positive `z > 0` (`curing upper vanishing gradients completely!`)** plus **hardware-speed `z > 0` sparse activation**—guarded closely against **Dying ReLU (`permanently stuck <= 0` neurons!)** via **He Init** and **Leaky/GELU** variants!",
  "kpis": [
    {
      "label": "Equation",
      "value": "max(0, z)",
      "sub": "Identity for z>0, clamped 0 for z<=0"
    },
    {
      "label": "Output Range",
      "value": "[0, +infinity)",
      "sub": "Unbounded upper ray, exact 0 floor"
    },
    {
      "label": "Active Slope",
      "value": "1.0 Exact (z > 0)",
      "sub": "Never vanishes on active paths!"
    },
    {
      "label": "Major Hazard",
      "value": "Dying ReLU (z<=0)",
      "sub": "Gradient=0 traps neurons dead forever"
    }
  ],
  "whatWhyHowWhen": [
    {
      "tag": "WHAT",
      "heading": "Piecewise-Linear Hinge Gate: Exact Identity Above Zero, Zero Below Zero",
      "body": "Unlike expensive curved Sigmoids, **`ReLU(z) = max(0, z)`** executes a single fast branch/compare: keep `z` untouched whenever `z > 0` (`identity ray`), clamp strictly to **`0.0`** whenever `z <= 0`. Notice it is **linear on each half-space separately yet genuinely non-linear globally** (`bending space cleanly across z = 0 crease hyperplanes!`).",
      "bulletPoints": [
        "**Derivative (`Subgradient`)**: `f'(z) = 1.0` for `z > 0`; `0.0` for `z < 0` (`conventionally 0.0 at z = 0`).",
        "**Sparsity**: on typical random weight initialization, **~50% of neurons output exact `0.000`** (`compact disentangled sparse codes!`).",
        "**Compute Speed**: `> 5–10x` faster elementwise than computing `exp(-z)` across billions of activations."
      ]
    },
    {
      "tag": "WHY",
      "heading": "How ReLU Cured Vanishing Gradients & Accelerated AlexNet 6x Over Tanh",
      "body": "Think back to Topic 3: on `z = +4.0`, `tanh'(4)` dropped to **`0.0013`**. Under **ReLU (`z = +4.0`, `+40.0`, `+400.0`)**, slope stays **`1.0000` identically!** Multiplying `1.0 * 1.0 * ... * 1.0` across active deep pathways lets `50+` hidden layers propagate gradients straight back without saturating upward—cutting AlexNet ImageNet training time **`6x` faster than Tanh**!",
      "bulletPoints": [
        "Eliminates exponential upper-tail derivative shrinkage across active feature detectors.",
        "**Piecewise Linear Polytopes**: `N` ReLU neurons compose up to `O((N/D)^D)` exponentially many linear fold cells!",
        "Wait: **Negative half `z <= 0` still has slope `0.0`!** Leading directly to ReLU's #1 pathology..."
      ]
    },
    {
      "tag": "HOW",
      "heading": "Diagnosing & Preventing the `Dying ReLU` Syndrome (`He Init`, `Leaky / ELU / GELU`)",
      "body": "If a giant SGD learning rate step shoves weight vector `w` negative so **EVERY training batch sample produces `w^T x + b < 0`**, that neuron outputs `0.0` forever (`grad = 0.0` cleanly locks weights dead!). Prevent **Dying ReLU** via: **(1) He / Kaiming Initialization (`std = sqrt(2 / n_in)`)** (`accounting for ReLU zeroing 50% of variance!` ), **(2) Moderate LR / Gradient Clipping**, or **(3) Smooth / Leaky Variants**: `Leaky ReLU` (`alpha = 0.01`), `PReLU`, `ELU`, or `GELU`!",
      "bulletPoints": [
        "**Why `2 / n_in` (`He Init`) instead of Xavier `1 / n_in`?** Because clamping `50%` negative activations to `0` halves forward variance—multiplying weight variance by **`2x`** preserves signal variance = `1.0` cleanly across 50 layers!",
        "**`Leaky ReLU`**: `max(alpha*z, z)` keeps tiny gradient `alpha` alive below zero cleanly (`no permanent death!`).",
        "**`GELU` (`z * Phi(z)`) / `SiLU` (`z * sigma(z)`)**: smooth negative dip powering GPT/BERT/LLaMA Transformers!"
      ]
    },
    {
      "tag": "WHEN",
      "heading": "Default Choice Across Deep Hidden Layers vs. Where ReLU Fails",
      "body": "Use **ReLU** (`with BatchNorm / He Init`) as your **immediate baseline default** inside ALL hidden **CNNs and Tabular MLPs**; consider **GELU / SwiGLU** in Transformers or **Leaky ReLU / PReLU** if auditing reveals `> 20%` permanently dead `0`-output units. NEVER deploy ReLU inside **unbounded regression heads** (`deletes negative predictions!`), **vanilla un-gated RNNs** (`exploding loops!`), or **Sigmoid/Softmax output heads**!",
      "bulletPoints": [
        "Audit hidden activations cleanly: if `np.mean(h == 0) > 0.90` on a layer, lower Learning Rate or swap to **Leaky ReLU**!",
        "Remember **ReLU is NOT upper-bounded**: monitor `W` norms / LayerNorm so forward values don't blow up to `1e5`.",
        "Prefer **He Normal/Uniform Init** whenever layers run `ReLU` / `LeakyReLU`."
      ]
    }
  ],
  "metaphors": [
    {
      "title": "One-Way Check Valve (`Silent When Negative, Exact Passthrough When Positive`)",
      "text": "Think of **`ReLU`** as a crisp mechanical spring door: pushing left (`z < 0`) meets a dead stop (`0` clutter!), whereas pushing right (`z > 0`) opens cleanly without damping (`slope = 1.0`, zero upper ceiling slowdown!). Just don't slam the latch too hard with huge Learning Rates or the door jams shut (`Dying ReLU`!)!"
    }
  ],
  "comparisonTable": {
    "title": "ReLU Family Evolution: Hard Threshold vs. Leaky vs. Modern Smooth Gates",
    "headers": [
      "Variant",
      "Mathematical Formula",
      "Negative Half Behavior (`z < 0`)",
      "Best Modern Niche"
    ],
    "rows": [
      [
        "**Standard `ReLU`**",
        "`max(0, z)`",
        "Strict **`0.0`** (`sparse, risks dead units!`)",
        "Fast baseline CNNs (`ResNet`) & MLPs"
      ],
      [
        "**`Leaky ReLU`**",
        "`max(alpha * z, z)` (`e.g. 0.01`)",
        "Gentle negative leak slope **`alpha`** (`never dies!`)",
        "GAN Discriminators & low-width deep MLPs"
      ],
      [
        "**`ELU` (`alpha=1`)**",
        "`z` (`z>=0`), `alpha(e^z - 1)` (`z<0`)",
        "Smooth saturation toward `-alpha` (`zero-mean push`)",
        "Noise-robust tabular networks (`slower exp`!)"
      ],
      [
        "**`GELU / SwiGLU`**",
        "`z * Phi(z)` / `z * sigma(z)`",
        "Tiny smooth non-monotonic curve near `0`",
        "**Modern LLMs (`GPT / BERT / LLaMA`) & ViTs!**"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Rectified Linear Unit (ReLU)",
      "definition": "Piecewise-linear ramp max(0, z) maintaining exact gradient 1.0 above 0 and 0 at/below 0.",
      "relevance": "Foundation of modern deep computer vision & MLPs."
    },
    {
      "term": "Dying ReLU Problem",
      "definition": "Failure mode where large negative gradient update pushes a neuron into z <= 0 for ALL samples, permanently freezing gradient = 0.",
      "relevance": "Diagnosed by monitoring % of exact-zero hidden units."
    },
    {
      "term": "He (Kaiming) Initialization",
      "definition": "Scaling layer weight variance cleanly as 2 / n_in to offset ReLU zeroing half the pre-activation distribution.",
      "relevance": "Prevents forward signal collapse in deep ReLU networks."
    },
    {
      "term": "Sparse Activation",
      "definition": "Having ~50% of neurons output exact 0.0 per input, creating compact factorized representations.",
      "relevance": "Reduces cross-feature interference and energy."
    },
    {
      "term": "Leaky ReLU",
      "definition": "Modification f(z) = z if z > 0 else alpha*z retaining tiny nonzero slope on negative values.",
      "relevance": "Guarantees zero dead-unit lockouts."
    },
    {
      "term": "GELU (Gaussian Error Linear Unit)",
      "definition": "Smooth probabilistic gating activation z * P(X <= z) blending linear identity with smooth noise dropout.",
      "relevance": "Standard hidden activation inside modern Transformer LLMs."
    }
  ],
  "studioMode": "curves",
  "formulas": [
    {
      "name": "ReLU & Leaky ReLU Subgradients (`Non-Saturating Active Ray`)",
      "equation": "ReLU(z) = max(0, z)   |   ReLU'(z) = { 1 if z > 0,  0 if z <= 0 }\nLeaky(z) = z if z > 0 else alpha*z   |   Leaky'(z) = { 1 if z > 0,  alpha if z < 0 }",
      "note": "Notice **`ReLU'(z) = 1.0`** holds equally at `z = +0.5`, `+5.0`, and `+500.0`—completely eliminating upper vanishing!"
    },
    {
      "name": "Kaiming He Variance Scaling (`Why Multiply by 2 / n_in!`)",
      "equation": "E[ (max(0, z))^2 ] = 0.5 * Var(z)   ==>   Pick Var(W) = 2 / n_in  so  Var(h_l) == Var(h_{l-1}) cleanly across L layers!",
      "note": "Without that **`2x`** factor (`using Xavier 1/n_in` instead), deep `20`-layer ReLU outputs collapse by `(0.5)^20 = 9.5e-7`!"
    }
  ],
  "caseStudies": [
    {
      "domain": "Dying ReLU Forensic Trigger (`Too Large Learning Rate = 100% Dead Layer`)",
      "title": "Watching All 16 Neurons Freeze Permanently vs. Instant Rescue via Leaky ReLU",
      "detail": "Take a 2-layer ReLU MLP trained cleanly on synthetic blobs, then intentionally hit epoch 1 with an aggressive learning-rate spike (`lr = 15.0` or huge negative bias `-25.0`). Instantly **100% of hidden activations collapse to `0.000` (`gradient norm = 0.0000` forever!)**. Switching strictly to **`Leaky ReLU (alpha = 0.05)`** keeps negative gradients alive, recovering accuracy cleanly!",
      "outcome": "Visually demonstrates Dying ReLU lockup AND exact fix via Leaky slope."
    },
    {
      "domain": "Deep `25`-Layer Signal Preservation (`Xavier vs He Init`)",
      "title": "Why `1/n` Shrinks Variance by `1e-7` While `2/n` Holds Variance Cleanly Near `1.0`",
      "detail": "Propagate Gaussian unit noise straight through `25` consecutive `128 -> 128` ReLU layers: **Xavier `sqrt(1/n)`** decays signal std toward `0.0001` (`dead silent signal!`); **Kaiming He `sqrt(2/n)`** preserves output standard deviation cleanly near **`~1.0` across all 25 layers**!",
      "outcome": "Verifies He Initialization algebra directly in pure NumPy."
    }
  ],
  "pitfalls": [
    "Using **ReLU with huge unclipped learning rates (`or large negative initial bias`)** triggering **Dying ReLU (`100%` exact zero outputs)**!",
    "Initializing deep `20`-layer ReLU networks with **Xavier `1/n_in`** instead of **He `2/n_in`** (`signal collapses by 0.5^20`!).",
    "Placing **ReLU as the final output layer** of a general regression task where targets can be **negative (`clips negatives cleanly to 0`!)**."
  ],
  "bestPractices": [
    "Always pair **`ReLU` hidden networks with Kaiming He Initialization (`sqrt(2 / n_in)`)** + optional **BatchNorm / LayerNorm**.",
    "Log exact fraction of **dead `0.0` activations** per layer (`if > 85% across full validation batch, cut LR or switch to Leaky/GELU`).",
    "Consider **GELU / SiLU** when upgrading Transformer blocks or smooth tabular architectures."
  ],
  "hintPrompt": "Why does **Kaiming He initialization** specifically set **`Var(W) = 2 / n_in` (`double` Xavier's `1 / n_in`)** exclusively for **ReLU** hidden layers?",
  "diagnosticQuestions": [
    {
      "id": "ac4_q1",
      "scenario": "Why did ReLU cure the upper-tail vanishing gradient failure of Sigmoid and Tanh in deep CNNs?",
      "options": [
        {
          "label": "A",
          "text": "Because ReLU bounds all outputs inside (-1, +1)"
        },
        {
          "label": "B",
          "text": "Because for all positive pre-activations z > 0, ReLU keeps exact unit derivative 1.0 regardless of how large z grows"
        },
        {
          "label": "C",
          "text": "Because ReLU computes natural logarithms faster"
        },
        {
          "label": "D",
          "text": "Because ReLU forces weights symmetric around zero"
        }
      ],
      "correct": "B",
      "explanation": "Active ReLU units propagate gradients cleanly unscaled (slope = 1.0) instead of collapsing toward 0.001 at large z."
    },
    {
      "id": "ac4_q2",
      "scenario": "What triggers the 'Dying ReLU' failure mode inside a hidden neuron?",
      "options": [
        {
          "label": "A",
          "text": "Negative weights push pre-activation z <= 0 for every sample, leaving output 0 and slope 0 forever so gradient descent can never revive it"
        },
        {
          "label": "B",
          "text": "Positive weights exceed +1.0"
        },
        {
          "label": "C",
          "text": "Too many non-zero gradients arrive from BCE"
        },
        {
          "label": "D",
          "text": "Using Leaky ReLU alpha = 0.01"
        }
      ],
      "correct": "A",
      "explanation": "Once z <= 0 for all batches, f'(z) = 0 cleanly zeroes all further updates on that neuron."
    }
  ],
  "teacherNote": "Run `Topic 4 Lab` to prove BOTH major ReLU facts empirically: **(1) Xavier `1/n` collapses a `20`-layer ReLU stack by `~1000x` while He `2/n` preserves exact variance `~1.0`**, AND **(2) `Dying ReLU` permanent freeze under huge LR spike vs instant recovery via `Leaky ReLU`**!"
};

export default function Topic4() {
  return (
    <ActivationTopicShell
      {...topicData}
      labCode={labCode}
      labFileName="relu_he_init_and_dying_lab.py"
      noteText={noteText}
      questions={questions}
    />
  );
}
